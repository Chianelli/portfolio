"use client";

import { useEffect, useRef, useState } from "react";
import type dataset from "../data/online-retail.json";

type Data = typeof dataset;
type Metric = "revenue" | "orders" | "customers" | "aov";

const METRICS: { key: Metric; label: string }[] = [
  { key: "revenue", label: "Revenue" },
  { key: "orders", label: "Orders" },
  { key: "customers", label: "Customers" },
  { key: "aov", label: "AOV" },
];

const nf = new Intl.NumberFormat("en-IE");
const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;
const money = (x: number) => (x >= 1e6 ? `£${Number((x / 1e6).toFixed(2))}M` : x >= 1e3 ? `£${Math.round(x / 1e3)}k` : `£${x}`);
const fmt = (m: Metric, v: number) => (m === "revenue" ? money(v) : m === "aov" ? `£${nf.format(v)}` : nf.format(v));
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(2, 4)}`;

function TrendChart({ data }: { data: Data }) {
  const [metric, setMetric] = useState<Metric>("revenue");
  const [hover, setHover] = useState<number | null>(null);
  const rows = data.monthly;
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(760);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const narrow = W < 520;
  const H = narrow ? 240 : 300, P = { l: narrow ? 50 : 60, r: 10, t: 16, b: 30 };
  const vals = rows.map((r) => r[metric]);
  const peak = Math.max(...vals);
  const raw = peak / 5;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const tickStep = ([1, 2, 2.5, 5, 10].find((n) => n * mag >= raw) ?? 10) * mag;
  const nTicks = Math.ceil((peak * 1.05) / tickStep);
  const max = tickStep * nTicks;
  const x = (i: number) => P.l + (i / (rows.length - 1)) * (W - P.l - P.r);
  const y = (v: number) => P.t + (1 - v / max) * (H - P.t - P.b);
  const line = vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(rows.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
  const ticks = Array.from({ length: nTicks + 1 }, (_, t) => tickStep * t);
  const step = (W - P.l - P.r) / (rows.length - 1);
  const h = hover ?? rows.length - 1;

  return (
    <div className="panel panel-chart">
      <div className="panel-head">
        <div>
          <span className="mono-label">Monthly trend · Dec 2009 – Nov 2011</span>
          <p className="panel-value">
            {fmt(metric, vals[h])} <small>{monthLabel(rows[h].month)}</small>
          </p>
        </div>
        <div className="seg" role="tablist" aria-label="Choose metric">
          {METRICS.map((m) => (
            <button key={m.key} role="tab" aria-selected={metric === m.key} onClick={() => setMetric(m.key)}>
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={box}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Monthly ${metric}, peaking every November`} onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--teal)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--teal)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Sep–Nov peak-season bands */}
        {rows.map((r, i) => /-(09|10|11)$/.test(r.month) ? (
          <rect key={`b${i}`} x={x(i) - step / 2} y={P.t} width={step} height={H - P.t - P.b} className="season" />
        ) : null)}
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} className="grid" />
            <text x={P.l - 10} y={y(t) + 4} textAnchor="end" className="axis">{fmt(metric, Math.round(t))}</text>
          </g>
        ))}
        {rows.map((r, i) => (i % (narrow ? 6 : 3) === 0 ? <text key={r.month} x={x(i)} y={H - 10} textAnchor="middle" className="axis">{monthLabel(r.month)}</text> : null))}
        <path d={area} fill="url(#areaFill)" />
        <path d={line} className="line" />
        <line x1={x(h)} x2={x(h)} y1={P.t} y2={H - P.b} className="cursor" />
        <circle cx={x(h)} cy={y(vals[h])} r="5" className="dot" />
        {rows.map((r, i) => (
          <rect key={`h${i}`} x={x(i) - step / 2} y={0} width={step} height={H} fill="transparent" onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)} />
        ))}
      </svg>
      </div>
      <p className="chart-note"><span className="swatch season-swatch" /> Sep–Nov peak season · {pct(data.kpis.q4Share[1])} of the last 12 months&apos; revenue</p>
    </div>
  );
}

function Countries({ data }: { data: Data }) {
  const intl = data.countries.filter((c) => c.country !== "United Kingdom").slice(0, 6);
  const max = intl[0].revenue;
  const name = (c: string) => (c === "EIRE" ? "Ireland" : c);
  return (
    <div className="panel">
      <span className="mono-label">Top export markets · revenue</span>
      <p className="panel-sub">UK is {pct(data.kpis.ukShare, 0)} of sales. Outside the UK, Ireland leads.</p>
      <ul className="bars">
        {intl.map((c) => (
          <li key={c.country} className={c.country === "EIRE" ? "hl" : ""}>
            <span className="bar-label">{name(c.country)}</span>
            <span className="bar-track"><span className="bar-fill" style={{ width: `${(c.revenue / max) * 100}%` }} /></span>
            <span className="bar-val">{money(c.revenue)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Segments({ data }: { data: Data }) {
  const [active, setActive] = useState("Champions");
  const seg = data.segments.find((s) => s.segment === active)!;
  return (
    <div className="panel">
      <span className="mono-label">RFM segments · last 12 months · {nf.format(data.kpis.rfmCustomers)} customers</span>
      <div className="stack" aria-hidden="true">
        <div className="stack-row"><small>Customers</small>
          <div className="stack-bar">{data.segments.map((s, i) => <span key={s.segment} className={`s${i} ${s.segment === active ? "on" : ""}`} style={{ width: pct(s.customerShare, 2) }} onMouseEnter={() => setActive(s.segment)} />)}</div>
        </div>
        <div className="stack-row"><small>Revenue</small>
          <div className="stack-bar">{data.segments.map((s, i) => <span key={s.segment} className={`s${i} ${s.segment === active ? "on" : ""}`} style={{ width: pct(s.revenueShare, 2) }} onMouseEnter={() => setActive(s.segment)} />)}</div>
        </div>
      </div>
      <div className="seg-legend">
        {data.segments.map((s, i) => (
          <button key={s.segment} className={s.segment === active ? "on" : ""} onClick={() => setActive(s.segment)}>
            <span className={`swatch s${i}`} />{s.segment}
          </button>
        ))}
      </div>
      <p className="seg-detail" aria-live="polite">
        <strong>{seg.segment}:</strong> {pct(seg.customerShare, 0)} of customers, {pct(seg.revenueShare, 0)} of revenue
        ({money(seg.revenue)}), last order on average {seg.avgRecencyDays} days ago.
      </p>
    </div>
  );
}

export default function RetailCase({ data }: { data: Data }) {
  const k = data.kpis;
  const c = data.cleaning;
  const atRisk = data.segments.find((s) => s.segment === "At risk")!;
  const champs = data.segments.find((s) => s.segment === "Champions")!;
  const removed = [
    ["Exact duplicates", c.duplicates],
    ["Cancellation lines", c.cancelledRows],
    ["Zero / negative qty or price", c.badQtyPrice],
    ["Postage, fees, adjustments", c.nonProduct],
  ] as const;

  return (
    <article className="case" aria-labelledby="case-title">
      <header className="case-head">
        <div>
          <span className="tag tag-live">Case study 01 · Retail analytics</span>
          <h3 id="case-title">Where does a UK online retailer&apos;s growth really come from?</h3>
          <p>
            Two years of transactions from a UK giftware e-commerce business (many customers are wholesalers). The brief:
            explain the flat top-line, find who drives revenue, and suggest where the commercial team should focus next.
          </p>
        </div>
        <dl className="case-meta">
          <div><dt>Data</dt><dd>{nf.format(c.rawRows)} invoice lines</dd></div>
          <div><dt>Period</dt><dd>Dec 2009 – Dec 2011</dd></div>
          <div><dt>Methods</dt><dd>Cleaning, KPI trends, RFM</dd></div>
          <div><dt>Built with</dt><dd>Node.js, custom SVG charts</dd></div>
        </dl>
      </header>

      <div className="kpis">
        <div><span>Net revenue</span><strong>{money(k.revenue)}</strong></div>
        <div><span>Orders</span><strong>{nf.format(k.orders)}</strong></div>
        <div><span>Customers</span><strong>{nf.format(k.customers)}</strong></div>
        <div><span>Countries</span><strong>{k.countries}</strong></div>
        <div><span>Year-on-year</span><strong className="up">+{pct(k.yoyGrowth)}</strong></div>
      </div>

      <TrendChart data={data} />

      <div className="case-grid">
        <Countries data={data} />
        <Segments data={data} />
      </div>

      <div className="case-grid case-grid-text">
        <div className="panel panel-quiet">
          <span className="mono-label">Data preparation</span>
          <p className="panel-sub">{pct(c.removedShare)} of rows removed before analysis — each rule documented.</p>
          <ul className="funnel">
            <li><span>Raw lines</span><b>{nf.format(c.rawRows)}</b></li>
            {removed.map(([l, v]) => <li key={l} className="minus"><span>{l}</span><b>−{nf.format(v)}</b></li>)}
            <li className="total"><span>Clean sales lines</span><b>{nf.format(c.kept)}</b></li>
          </ul>
          <p className="fine">Guest checkouts ({pct(k.guestRevenueShare, 0)} of revenue) kept for totals, excluded from customer analysis. Dec 2011 is partial and left out of monthly trends.</p>
        </div>

        <div className="panel panel-quiet findings">
          <span className="mono-label">Findings → recommendations</span>
          <ol>
            <li>
              <strong>Growth is international.</strong> UK revenue grew only +{pct(k.ukGrowth)} year-on-year, while markets outside
              the UK grew +{pct(k.intlGrowth)}. <em>Prioritise Ireland, the Netherlands and Germany in trade marketing.</em>
            </li>
            <li>
              <strong>Revenue is concentrated.</strong> The top 10% of customers bring {pct(k.top10CustomerShare, 0)} of revenue;
              Champions are {pct(champs.customerShare, 0)} of buyers but {pct(champs.revenueShare, 0)} of sales.{" "}
              <em>Give them account management, not newsletters.</em>
            </li>
            <li>
              <strong>{nf.format(atRisk.customers)} valuable customers are drifting.</strong> &ldquo;At risk&rdquo; buyers spent{" "}
              {money(atRisk.revenue)} but haven&apos;t ordered for ~{atRisk.avgRecencyDays} days.{" "}
              <em>A win-back campaign before September is the cheapest growth available.</em>
            </li>
            <li>
              <strong>Plan for the peak.</strong> Sep–Nov is {pct(k.q4Share[1], 0)} of annual revenue.{" "}
              <em>Stock, staffing and cash planning should be set by July.</em>
            </li>
          </ol>
        </div>
      </div>

      <p className="case-source">
        Source: Online Retail II, UCI Machine Learning Repository (Chen, 2019), public dataset. Currency GBP. Year-on-year compares
        Dec 2009–Nov 2010 with Dec 2010–Nov 2011.
      </p>
    </article>
  );
}
