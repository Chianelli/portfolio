// Online Retail II (UCI) — cleaning + analysis for the portfolio case study.
// Run: npm install && npm run analyse
// Reads data/online_retail_II.xlsx (download it first, see README.md), writes summary.json
// here and copies it to src/data/online-retail.json, which the website charts read.
import ExcelJS from "exceljs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "data/online_retail_II.xlsx");

// Stock codes that are fees/adjustments, not products
const NON_PRODUCT = new Set(["POST", "DOT", "M", "D", "C2", "CRUK", "BANK CHARGES", "AMAZONFEE", "S", "PADS", "B", "ADJUST", "ADJUST2", "TEST001", "TEST002", "GIFT"]);

const stats = { rawRows: 0, cancelledRows: 0, badQtyPrice: 0, nonProduct: 0, duplicates: 0, kept: 0 };
let grossSales = 0, cancelledValue = 0;
const seen = new Set();
const lines = []; // [invoice, dateMs, value, customerId|null, country, stockCode, qty]

const wb = new ExcelJS.stream.xlsx.WorkbookReader(src, { sharedStrings: "cache", worksheets: "emit", styles: "ignore", hyperlinks: "ignore" });
for await (const ws of wb) {
  let header = true;
  for await (const row of ws) {
    if (header) { header = false; continue; }
    const v = row.values; // 1-based
    const invoice = String(v[1] ?? "");
    const stock = String(v[2] ?? "").toUpperCase().trim();
    const qty = Number(v[4]);
    const date = v[5] instanceof Date ? v[5] : typeof v[5] === "number" ? new Date(Math.round((v[5] - 25569) * 86400) * 1000) : new Date(v[5]);
    const price = Number(v[6]);
    const cust = v[7] == null || v[7] === "" ? null : String(Math.round(Number(v[7])));
    const country = String(v[8] ?? "").trim();
    stats.rawRows++;
    const key = `${invoice}|${stock}|${qty}|${+date}|${price}|${cust}`;
    if (seen.has(key)) { stats.duplicates++; continue; }
    seen.add(key);
    if (invoice.startsWith("C")) { stats.cancelledRows++; if (!NON_PRODUCT.has(stock)) cancelledValue += Math.abs(qty * price); continue; }
    if (!(qty > 0) || !(price > 0)) { stats.badQtyPrice++; continue; }
    if (NON_PRODUCT.has(stock) || /^TEST/.test(stock)) { stats.nonProduct++; continue; }
    const value = qty * price;
    grossSales += value;
    lines.push([invoice, +date, value, cust, country, stock, qty]);
  }
}
stats.kept = lines.length;

const ym = (ms) => { const d = new Date(ms); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`; };
const maxDate = lines.reduce((a, l) => Math.max(a, l[1]), 0);
const lastMonth = ym(maxDate); // partial month, excluded from monthly series

// Monthly
const months = new Map();
for (const [inv, d, val, cust] of lines) {
  const k = ym(d);
  if (!months.has(k)) months.set(k, { revenue: 0, orders: new Set(), customers: new Set() });
  const m = months.get(k);
  m.revenue += val; m.orders.add(inv); if (cust) m.customers.add(cust);
}
const monthly = [...months.entries()].filter(([k]) => k !== lastMonth).sort(([a], [b]) => a.localeCompare(b))
  .map(([month, m]) => ({ month, revenue: Math.round(m.revenue), orders: m.orders.size, customers: m.customers.size, aov: Math.round(m.revenue / m.orders.size) }));

// Two comparable 12-month windows: Dec-09..Nov-10 vs Dec-10..Nov-11
const sum = (arr, f) => arr.reduce((s, x) => s + f(x), 0);
const y1 = monthly.filter((m) => m.month >= "2009-12" && m.month <= "2010-11");
const y2 = monthly.filter((m) => m.month >= "2010-12" && m.month <= "2011-11");
const yRevenue = [sum(y1, (m) => m.revenue), sum(y2, (m) => m.revenue)];
const q4share = (arr) => sum(arr.filter((m) => /-(09|10|11)$/.test(m.month)), (m) => m.revenue) / sum(arr, (m) => m.revenue);

// Countries (whole period)
const byCountry = new Map();
for (const l of lines) byCountry.set(l[4], (byCountry.get(l[4]) ?? 0) + l[2]);
const totalRevenue = sum(lines, (l) => l[2]);
const countriesSorted = [...byCountry.entries()].sort((a, b) => b[1] - a[1]);
const countries = countriesSorted.slice(0, 8).map(([country, rev]) => ({ country, revenue: Math.round(rev), share: +(rev / totalRevenue).toFixed(4) }));
const otherIntl = countriesSorted.slice(8).reduce((s, [, r]) => s + r, 0);

// International growth (ex-UK) between windows
const inWin = (d, a, b) => { const k = ym(d); return k >= a && k <= b; };
const intl = [0, 0], uk = [0, 0];
for (const l of lines) {
  const w = inWin(l[1], "2009-12", "2010-11") ? 0 : inWin(l[1], "2010-12", "2011-11") ? 1 : -1;
  if (w < 0) continue;
  (l[4] === "United Kingdom" ? uk : intl)[w] += l[2];
}

// Customers: guest share, concentration, RFM on the last 12 months
const guestRevenue = sum(lines.filter((l) => !l[3]), (l) => l[2]);
const snapshot = maxDate + 86400000;
const windowStart = maxDate - 365 * 86400000;
const cust = new Map();
for (const [inv, d, val, c] of lines) {
  if (!c || d < windowStart) continue;
  if (!cust.has(c)) cust.set(c, { last: 0, orders: new Set(), value: 0 });
  const x = cust.get(c); x.last = Math.max(x.last, d); x.orders.add(inv); x.value += val;
}
const custArr = [...cust.values()].map((x) => ({ r: (snapshot - x.last) / 86400000, f: x.orders.size, m: x.value }));
const quintile = (arr, key, invert) => {
  const sorted = [...arr].sort((a, b) => a[key] - b[key]);
  const n = sorted.length;
  sorted.forEach((x, i) => { const q = Math.floor((i / n) * 5) + 1; x[key + "s"] = invert ? 6 - q : q; });
};
quintile(custArr, "r", true); quintile(custArr, "f", false); quintile(custArr, "m", false);
const segOf = ({ rs, fs }) => {
  if (rs >= 4 && fs >= 4) return "Champions";
  if (rs >= 3 && fs >= 3) return "Loyal";
  if (rs >= 4 && fs <= 2) return "New / promising";
  if (rs <= 2 && fs >= 3) return "At risk";
  if (rs === 3 && fs <= 2) return "Needs attention";
  return "Hibernating";
};
const segs = new Map();
for (const c of custArr) {
  const s = segOf(c);
  if (!segs.has(s)) segs.set(s, { customers: 0, revenue: 0, recency: 0 });
  const g = segs.get(s); g.customers++; g.revenue += c.m; g.recency += c.r;
}
const custRevenue = sum(custArr, (c) => c.m);
const order = ["Champions", "Loyal", "New / promising", "Needs attention", "At risk", "Hibernating"];
const segments = order.filter((s) => segs.has(s)).map((s) => {
  const g = segs.get(s);
  return { segment: s, customers: g.customers, customerShare: +(g.customers / custArr.length).toFixed(4), revenue: Math.round(g.revenue), revenueShare: +(g.revenue / custRevenue).toFixed(4), avgRecencyDays: Math.round(g.recency / g.customers) };
});
const byValue = [...custArr].sort((a, b) => b.m - a.m);
const top10 = sum(byValue.slice(0, Math.ceil(byValue.length * 0.1)), (c) => c.m) / custRevenue;

// Weekday x hour (whole period)
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const heat = {};
for (const l of lines) {
  const d = new Date(l[1]);
  const day = days[(d.getUTCDay() + 6) % 7];
  const h = d.getUTCHours();
  heat[day] ??= {}; heat[day][h] = (heat[day][h] ?? 0) + l[2];
}
const weekday = days.filter((d) => heat[d]).map((d) => ({ day: d, revenue: Math.round(Object.values(heat[d]).reduce((a, b) => a + b, 0)) }));
const hourly = {};
for (const d of Object.keys(heat)) for (const [h, v] of Object.entries(heat[d])) hourly[h] = (hourly[h] ?? 0) + v;
const peakHour = Object.entries(hourly).sort((a, b) => b[1] - a[1])[0][0];

const out = {
  source: "Online Retail II — UCI Machine Learning Repository (Chen, 2019). UK-based online giftware retailer, many customers are wholesalers.",
  period: { from: new Date(lines.reduce((a, l) => Math.min(a, l[1]), Infinity)).toISOString().slice(0, 10), to: new Date(maxDate).toISOString().slice(0, 10), partialMonthExcluded: lastMonth },
  cleaning: { ...stats, removedShare: +((stats.rawRows - stats.kept) / stats.rawRows).toFixed(4) },
  kpis: {
    revenue: Math.round(totalRevenue),
    orders: new Set(lines.map((l) => l[0])).size,
    customers: new Set(lines.filter((l) => l[3]).map((l) => l[3])).size,
    countries: byCountry.size,
    products: new Set(lines.map((l) => l[5])).size,
    cancellationRate: +(cancelledValue / (grossSales + cancelledValue)).toFixed(4),
    guestRevenueShare: +(guestRevenue / totalRevenue).toFixed(4),
    yoyGrowth: +((yRevenue[1] - yRevenue[0]) / yRevenue[0]).toFixed(4),
    windowRevenue: yRevenue.map(Math.round),
    q4Share: [+q4share(y1).toFixed(4), +q4share(y2).toFixed(4)],
    ukShare: +((byCountry.get("United Kingdom") ?? 0) / totalRevenue).toFixed(4),
    intlGrowth: +((intl[1] - intl[0]) / intl[0]).toFixed(4),
    ukGrowth: +((uk[1] - uk[0]) / uk[0]).toFixed(4),
    top10CustomerShare: +top10.toFixed(4),
    rfmCustomers: custArr.length,
    peakHour: Number(peakHour),
  },
  monthly, countries, otherCountriesRevenue: Math.round(otherIntl), segments, weekday,
};
fs.writeFileSync(path.join(here, "summary.json"), JSON.stringify(out, null, 2));
const dest = path.join(here, "../../src/data/online-retail.json");
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ ...out, monthly: out.monthly.length + " months" }, null, 2));
