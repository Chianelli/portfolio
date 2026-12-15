"""Builds the Module 5 training files. Deterministic (fixed seeds).
Usage: python gen_m5.py <m4_data_dir> <out_dir>
Reads the Module 4 files (orders_erp.csv + lv_cleaning.py) to derive forecast and finance files,
and simulates three independent datasets: an online checkout A/B test, an online D2C customer base
(cohorts, LTV, CAC) and a card payments sample with fraud labels (preview of Project 2)."""
import shutil, sys
from pathlib import Path
import numpy as np
import pandas as pd

m4, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
for f in ["orders_erp.csv", "accounts_crm.xlsx", "products.csv", "lee_valley.sqlite", "lv_cleaning.py"]:
    shutil.copy(m4 / f, out / f)
sys.path.insert(0, str(out))
from lv_cleaning import load_clean_data  # noqa: E402

orders, accounts, products = load_clean_data(str(out))

# ---------------------------------------------------------------- 1. forecast_2026.csv
# Demand plan made in Dec/2025 for Jan-Jun 2026, units by product x month.
rng = np.random.default_rng(20260501)
act = (orders[orders["order_date"] >= "2026-01-01"]
       .assign(month=lambda d: d["order_date"].dt.to_period("M").dt.to_timestamp())
       .groupby(["product_id", "month"])["quantity"].sum())
grid = pd.MultiIndex.from_product([sorted(products["product_id"]), pd.date_range("2026-01-01", periods=6, freq="MS")],
                                  names=["product_id", "month"])
act = act.reindex(grid, fill_value=0)
ly = (orders[(orders["order_date"] >= "2025-01-01") & (orders["order_date"] < "2025-07-01")]
      .assign(month=lambda d: (d["order_date"] + pd.DateOffset(years=1)).dt.to_period("M").dt.to_timestamp())
      .groupby(["product_id", "month"])["quantity"].sum().reindex(grid, fill_value=0))
bias = {101: 1.20, 102: 1.10, 103: 0.95, 104: 1.0, 105: 0.75, 106: 1.05, 107: 1.30, 108: 0.90}
rows = []
for (p, m), a in act.items():
    base = 0.5 * a + 0.5 * ly[(p, m)] + 0.15 * act.xs(p).mean()       # planner anchors on LY + run-rate
    f = base * bias[p] * rng.normal(1, 0.12)
    rows.append((m.strftime("%Y-%m-%d"), p, int(max(0, round(f / 5) * 5))))
pd.DataFrame(rows, columns=["month", "product_id", "forecast_units"]).to_csv(out / "forecast_2026.csv", index=False)

# ---------------------------------------------------------------- 2. finance_revenue_monthly.csv
# Finance ledger: net revenue by month = ERP gross revenue - credit notes, with one cut-off difference.
rev = orders.set_index("order_date")["revenue"].resample("MS").sum().round(2)
fin = rev.copy()
credit = {"2025-03-01": -412.50, "2025-09-01": -1180.00, "2026-02-01": -265.40, "2026-05-01": -730.20}
for k, v in credit.items():
    fin[k] += v
# an order of 2025-06-30 booked by Finance in July (cut-off)
late = orders[(orders["order_date"] >= "2025-06-25") & (orders["order_date"] <= "2025-06-30")]
late_val = round(late.loc[late["order_date"] == late["order_date"].max(), "revenue"].sum(), 2)
fin["2025-06-01"] -= late_val
fin["2025-07-01"] += late_val
pd.DataFrame({"month": fin.index.strftime("%Y-%m"), "net_revenue": fin.round(2).values}).to_csv(
    out / "finance_revenue_monthly.csv", index=False)

# ---------------------------------------------------------------- 3. checkout_ab_test.csv
# Online shop: new one-page checkout (B) vs current (A), 4 weeks in May 2026, 50/50 split by user.
rng = np.random.default_rng(20260504)
n = 15000
days = pd.date_range("2026-05-04", "2026-05-31", freq="D")
variant = rng.choice(["A", "B"], size=n)
device = rng.choice(["mobile", "desktop"], size=n, p=[0.64, 0.36])
new_cust = rng.random(n) < 0.58
p = np.where(device == "mobile", 0.026, 0.047)
p = np.where(new_cust, p * 0.85, p * 1.2)
lift = np.where(device == "mobile", 1.32, 1.04)                       # the new checkout helps mostly on mobile
p = np.where(variant == "B", p * lift, p)
conv = (rng.random(n) < p).astype(int)
aov = np.where(device == "mobile", 52, 68) * np.where(variant == "B", 0.97, 1.0)
value = np.where(conv == 1, np.round(rng.gamma(4.0, aov / 4.0), 2), np.nan)
ab = pd.DataFrame({
    "session_id": np.arange(1, n + 1),
    "date": rng.choice(days, size=n).astype("datetime64[D]").astype(str),
    "variant": variant, "device": device, "new_customer": new_cust.astype(int),
    "converted": conv, "order_value": value,
}).sort_values(["date", "session_id"]).reset_index(drop=True)
ab["session_id"] = np.arange(100001, 100001 + n)
ab.to_csv(out / "checkout_ab_test.csv", index=False)

# ---------------------------------------------------------------- 4. online customers, orders, marketing spend
rng = np.random.default_rng(20250101)
months = pd.date_range("2025-01-01", "2026-06-01", freq="MS")
chan_cfg = {  # signups/month, CAC target (€), monthly repeat prob at month 1, decay
    "Paid Search": (48, 41.0, 0.30, 0.82),
    "Paid Social": (36, 33.0, 0.24, 0.78),
    "Referral":    (14, 15.0, 0.42, 0.90),
    "Organic":     (28, 0.0, 0.36, 0.88),
}
season = {1: 1.2, 2: 1.1, 3: 1.0, 4: 0.9, 5: 0.9, 6: 0.85, 7: 0.8, 8: 0.85, 9: 1.0, 10: 1.1, 11: 1.25, 12: 1.3}
cust, ords, spend = [], [], []
cid, oid = 10000, 900000
end = pd.Timestamp("2026-06-30")
for m in months:
    for ch, (n0, cac, p1, decay) in chan_cfg.items():
        k = rng.poisson(n0 * season[m.month])
        spend.append((m.strftime("%Y-%m"), ch, round(k * cac * rng.normal(1, 0.08), 2) if cac else 0.0))
        for _ in range(k):
            cid += 1
            d0 = m + pd.Timedelta(days=int(rng.integers(0, m.days_in_month)))
            country = "Ireland" if rng.random() < 0.78 else "United Kingdom"
            cust.append((cid, d0.date().isoformat(), ch, country))
            basket = rng.gamma(5, 9.0)                                   # personal basket size ~ €45
            oid += 1
            ords.append((oid, cid, d0.date().isoformat(), round(basket * rng.normal(1, 0.15), 2)))
            for j in range(1, 24):
                mj = m + pd.DateOffset(months=j)
                if mj > end:
                    break
                if rng.random() < p1 * decay ** (j - 1):
                    dj = mj + pd.Timedelta(days=int(rng.integers(0, mj.days_in_month)))
                    if dj > end:
                        continue
                    oid += 1
                    ords.append((oid, cid, dj.date().isoformat(), round(basket * rng.normal(1.05, 0.2), 2)))
pd.DataFrame(cust, columns=["customer_id", "signup_date", "acquisition_channel", "country"]).to_csv(
    out / "online_customers.csv", index=False)
oo = pd.DataFrame(ords, columns=["order_id", "customer_id", "order_date", "revenue"])
oo["revenue"] = oo["revenue"].clip(lower=6.0)
oo.sort_values(["order_date", "order_id"]).to_csv(out / "online_orders.csv", index=False)
pd.DataFrame(spend, columns=["month", "channel", "spend"]).to_csv(out / "marketing_spend.csv", index=False)

# ---------------------------------------------------------------- 5. payments_sample.csv (fraud)
rng = np.random.default_rng(20260601)
n = 12000
fraud = rng.random(n) < 0.011
mcc = rng.choice(["Pharmacy", "Grocery", "Electronics", "Travel", "Gaming", "Fashion"], size=n,
                 p=[0.22, 0.30, 0.12, 0.10, 0.08, 0.18])
mcc = np.where(fraud & (rng.random(n) < 0.55), rng.choice(["Electronics", "Gaming", "Travel"], size=n), mcc)
cat_mu = pd.Series(mcc).map({"Grocery": 3.3, "Pharmacy": 3.2, "Fashion": 3.9, "Electronics": 4.7,
                             "Travel": 5.1, "Gaming": 3.0}).to_numpy()
amount = np.where(fraud, rng.lognormal(cat_mu + 1.0, 0.8), rng.lognormal(cat_mu, 0.75)).round(2)
hw = np.array([0.6, 0.4, 0.3, 0.3, 0.4, 0.8, 1.8, 3.5, 5.0, 5.5, 6.0, 6.5,
               7.0, 6.8, 6.2, 6.0, 6.3, 6.8, 7.0, 6.5, 5.5, 4.2, 3.0, 1.6])
hour = np.where(fraud & (rng.random(n) < 0.4), rng.integers(0, 6, n), rng.choice(24, size=n, p=hw / hw.sum()))
foreign = np.where(fraud, rng.random(n) < 0.45, rng.random(n) < 0.07)
new_device = np.where(fraud, rng.random(n) < 0.60, rng.random(n) < 0.05)
card_present = np.where(fraud, rng.random(n) < 0.10, rng.random(n) < 0.55)
# rules engine score 0-100: informative but noisy
z = (0.9 * (np.log(amount) - cat_mu) + 1.3 * foreign + 1.6 * new_device + 0.8 * (hour < 6)
     - 0.9 * card_present + 0.7 * np.isin(mcc, ["Electronics", "Gaming"]) + rng.normal(0, 0.9, n))
score = np.clip(np.round(100 / (1 + np.exp(-(z - 1.5)))), 0, 100).astype(int)
ts = pd.Timestamp("2026-06-01") + pd.to_timedelta(rng.integers(0, 30, n), unit="D") + pd.to_timedelta(hour, unit="h") \
     + pd.to_timedelta(rng.integers(0, 3600, n), unit="s")
pay = pd.DataFrame({
    "txn_id": [f"T{100000 + i}" for i in range(n)], "timestamp": ts.astype(str),
    "customer_id": rng.integers(1, 3500, n), "amount_eur": amount, "merchant_category": mcc,
    "foreign_card": foreign.astype(int), "new_device": new_device.astype(int), "card_present": card_present.astype(int),
    "rule_score": score, "is_fraud": fraud.astype(int),
}).sort_values("timestamp").reset_index(drop=True)
pay["txn_id"] = [f"T{100000 + i}" for i in range(n)]
pay.to_csv(out / "payments_sample.csv", index=False)

print("ok", {f.name: f.stat().st_size for f in sorted(out.iterdir()) if f.is_file()})
