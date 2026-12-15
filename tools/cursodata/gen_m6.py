"""Builds the Project 2 files (Module 6). Deterministic (fixed seed).
Usage: python gen_m6.py <out_dir>
Simulates three months (Apr-Jun 2026) of card transactions of a fictional Dublin payments company:
p2_customers.csv (home country, signup) and p2_transactions.csv (raw export, with data quality issues).
Fraud patterns: account takeover (new device, often abroad/night, high amounts), card testing
(bursts of tiny online payments followed by a big one) and, only from June, gift-card fraud from
known devices at home (drift that rules tuned on Apr-May miss). legacy_score = vendor score (baseline)."""
import sys
from pathlib import Path
import numpy as np
import pandas as pd

out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(20260415)
START, DAYS = pd.Timestamp("2026-04-01"), 91
CATS = ["Grocery", "Pharmacy", "Fashion", "Electronics", "Travel", "Gaming", "Restaurants"]
CAT_P = [0.30, 0.10, 0.14, 0.08, 0.06, 0.07, 0.25]
CAT_MU = {"Grocery": 3.4, "Pharmacy": 3.1, "Fashion": 3.9, "Electronics": 4.8, "Travel": 5.2,
          "Gaming": 3.0, "Restaurants": 3.3, "Gift Cards": 4.4}
HW = np.array([0.5, 0.3, 0.2, 0.2, 0.3, 0.7, 1.6, 3.4, 5.0, 5.5, 6.0, 6.6,
               7.2, 6.8, 6.1, 5.9, 6.2, 6.8, 7.1, 6.6, 5.6, 4.3, 3.0, 1.5]); HW = HW / HW.sum()
FOREIGN = ["GB", "FR", "ES", "DE", "NL", "US", "PL", "PT"]

# ---------------------------------------------------------------- customers
nc = 4000
home = rng.choice(["IE", "GB"], size=nc, p=[0.9, 0.1])          # country of residence
signup = START - pd.to_timedelta(rng.integers(20, 1500, nc), unit="D")
cust = pd.DataFrame({"customer_id": np.arange(1001, 1001 + nc), "home_country": home,
                     "signup_date": signup.date})
spend_shift = rng.normal(0, 0.35, nc)           # each customer spends a bit more or less than average
rate = rng.gamma(2.0, 0.055, nc)               # transactions per day
devices = {cid: [f"D{cid}{k}" for k in range(2)] for cid in cust["customer_id"]}

rows = []
def add(cid, ts, amount, cat, mcountry, card_present, device, fraud, pattern):
    rows.append((cid, ts, amount, cat, mcountry, card_present, device, fraud, pattern))

# ---------------------------------------------------------------- legit
for i, cid in enumerate(cust["customer_id"]):
    n = rng.poisson(rate[i] * DAYS)
    days = rng.integers(0, DAYS, n)
    hours = rng.choice(24, size=n, p=HW)
    cats = rng.choice(CATS, size=n, p=CAT_P)
    travelling = rng.random(n) < 0.05
    for d, h, c, trav in zip(days, hours, cats, travelling):
        ts = START + pd.Timedelta(days=int(d), hours=int(h), seconds=int(rng.integers(0, 3600)))
        amt = round(float(rng.lognormal(CAT_MU[c] + spend_shift[i], 0.7)), 2)
        mc = rng.choice(FOREIGN) if trav else home[i]
        dev = devices[cid][0] if rng.random() < 0.85 else devices[cid][1]
        if rng.random() < 0.012:                                   # legit new phone
            dev = f"D{cid}N{rng.integers(100, 999)}"
        cp = int(rng.random() < (0.62 if c in ("Grocery", "Pharmacy", "Restaurants") else 0.25))
        add(cid, ts, amt, c, mc, cp, dev, 0, "legit")

# ---------------------------------------------------------------- fraud: account takeover
victims = rng.choice(cust["customer_id"], size=150, replace=False)
for cid in victims:
    i = cid - 1001
    t0 = START + pd.Timedelta(days=int(rng.integers(0, DAYS)),
                              hours=int(rng.integers(0, 6) if rng.random() < 0.45 else rng.choice(24, p=HW)))
    dev = f"DX{rng.integers(10000, 99999)}"
    mc = rng.choice(FOREIGN) if rng.random() < 0.6 else home[i]
    for k in range(int(rng.integers(1, 4))):
        c = rng.choice(["Electronics", "Travel", "Fashion", "Gaming"], p=[0.45, 0.2, 0.2, 0.15])
        amt = round(float(rng.lognormal(CAT_MU[c] + 0.9, 0.6)), 2)
        add(cid, t0 + pd.Timedelta(minutes=int(rng.integers(2, 50)) * k), amt, c, mc, 0, dev, 1, "account_takeover")

# ---------------------------------------------------------------- fraud: card testing
testers = rng.choice(np.setdiff1d(cust["customer_id"], victims), size=45, replace=False)
for cid in testers:
    t0 = START + pd.Timedelta(days=int(rng.integers(0, DAYS)), hours=int(rng.integers(0, 24)))
    dev = f"DX{rng.integers(10000, 99999)}"
    k_small = int(rng.integers(3, 8))
    for k in range(k_small):
        add(cid, t0 + pd.Timedelta(seconds=int(40 * k + rng.integers(0, 30))), round(float(rng.uniform(0.5, 4.0)), 2),
            "Gaming", rng.choice(["IE", "GB", "US"]), 0, dev, 1, "card_testing")
    c = rng.choice(["Electronics", "Travel"])
    add(cid, t0 + pd.Timedelta(minutes=int(rng.integers(10, 40))), round(float(rng.lognormal(CAT_MU[c] + 0.8, 0.5)), 2),
        c, rng.choice(FOREIGN), 0, dev, 1, "card_testing")

# ---------------------------------------------------------------- fraud: gift cards (June only, drift)
gc = rng.choice(np.setdiff1d(cust["customer_id"], np.concatenate([victims, testers])), size=70, replace=False)
for cid in gc:
    i = cid - 1001
    t0 = pd.Timestamp("2026-06-01") + pd.Timedelta(days=int(rng.integers(0, 30)), hours=int(rng.choice(24, p=HW)))
    for k in range(int(rng.integers(1, 3))):
        add(cid, t0 + pd.Timedelta(hours=int(rng.integers(0, 30)) * k), round(float(rng.choice([50, 100, 150, 200, 250])), 2),
            "Gift Cards", home[i], 0, devices[cid][0], 1, "gift_cards")
# legit gift card purchases appear in June too (the category is new in the merchant base)
for cid in rng.choice(cust["customer_id"], size=160, replace=False):
    i = cid - 1001
    ts = pd.Timestamp("2026-06-01") + pd.Timedelta(days=int(rng.integers(0, 30)), hours=int(rng.choice(24, p=HW)))
    add(cid, ts, round(float(rng.choice([20, 25, 50, 50, 100])), 2), "Gift Cards",
        home[i], 0, devices[cid][0], 0, "legit")

tx = pd.DataFrame(rows, columns=["customer_id", "timestamp", "amount", "merchant_category", "merchant_country",
                                 "card_present", "device_id", "is_fraud", "pattern"])
tx = tx.sort_values("timestamp").reset_index(drop=True)
tx["txn_id"] = [f"P{700000 + i}" for i in range(len(tx))]

# ---------------------------------------------------------------- legacy vendor score (baseline)
hc = tx["customer_id"].map(cust.set_index("customer_id")["home_country"])
foreign = (tx["merchant_country"] != hc).astype(int)
z = (0.8 * (np.log(tx["amount"]) - tx["merchant_category"].map(CAT_MU))
     + 1.4 * foreign + 0.9 * (tx["timestamp"].dt.hour < 6) - 1.0 * tx["card_present"]
     + 0.8 * tx["merchant_category"].isin(["Electronics", "Travel"]) + rng.normal(0, 1.0, len(tx)))
tx["legacy_score"] = np.clip(np.round(100 / (1 + np.exp(-(z - 1.2)))), 0, 100).astype(int)

# ---------------------------------------------------------------- currency + raw export quirks
gbp = tx["merchant_country"] == "GB"
tx["currency"] = np.where(gbp, "GBP", "EUR")
tx["amount"] = np.where(gbp, (tx["amount"] * 0.85).round(2), tx["amount"])          # GB merchants settle in GBP
tx["txn_type"] = "PURCHASE"
ref = tx[(tx["is_fraud"] == 0) & (rng.random(len(tx)) < 0.01)].copy()               # refunds of legit purchases
ref["timestamp"] = ref["timestamp"] + pd.to_timedelta(rng.integers(1, 10, len(ref)), unit="D")
ref = ref[ref["timestamp"] < START + pd.Timedelta(days=DAYS)]
ref["amount"] = -ref["amount"]; ref["txn_type"] = "REFUND"; ref["legacy_score"] = 0
ref["txn_id"] = [f"R{900000 + i}" for i in range(len(ref))]
tx = pd.concat([tx, ref], ignore_index=True)
dups = tx.sample(140, random_state=7)                                                 # re-sent batch lines
tx = pd.concat([tx, dups], ignore_index=True)
miss = tx.sample(25, random_state=11).index
tx.loc[miss, "amount"] = np.nan
tx = tx.sort_values(["timestamp", "txn_id"]).reset_index(drop=True)
# simulated clock is Irish local time (IST = UTC+1 for the whole period); the export is in UTC
tx["timestamp"] = (tx["timestamp"].dt.tz_localize("Europe/Dublin").dt.tz_convert("UTC")
                   .dt.strftime("%Y-%m-%dT%H:%M:%SZ"))
cols = ["txn_id", "timestamp", "customer_id", "txn_type", "amount", "currency", "merchant_category",
        "merchant_country", "card_present", "device_id", "legacy_score", "is_fraud"]
tx[cols].to_csv(out / "p2_transactions.csv", index=False)
cust.to_csv(out / "p2_customers.csv", index=False)
print(len(tx), tx["is_fraud"].sum(), tx.groupby(tx["timestamp"].str[:7])["is_fraud"].agg(["size", "sum"]).to_dict())
