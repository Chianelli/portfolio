"""Builds the Module 4 training files (deliberately messy exports) from the Module 2 tables.
Deterministic: same input, same output. Usage: python gen_m4.py <src_dir> <out_dir>
src_dir must hold orders_src.csv, accounts_src.csv, products_src.csv (exported from the curso DB)."""
import csv, json, random, sqlite3, sys
from pathlib import Path
import pandas as pd

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
rng = random.Random(20260401)

orders = list(csv.DictReader(open(src / "orders_src.csv")))
accounts = list(csv.DictReader(open(src / "accounts_src.csv")))
products = list(csv.DictReader(open(src / "products_src.csv")))

# ---------- 1. ERP export: European CSV (; and decimal comma, dd/mm/yyyy), with typical problems ----------
def eu(n):  # 3.14 -> "3,14"
    return str(n).replace(".", ",")

channel_noise = {0: " online", 1: "ONLINE", 2: "Distributor ", 3: "direct"}
rows = []
for o in orders:
    lid = int(o["line_id"])
    ch = o["channel"]
    if lid % 23 == 0:                       # inconsistent spelling/case/spaces
        k = lid % 4
        ch = {"Online": [" online", "ONLINE"][k % 2], "Distributor": "Distributor ", "Direct": "direct"}[ch]
    qty = o["quantity"]
    if lid in (41, 158, 277):               # missing quantity
        qty = ""
    y, m, d = o["order_date"].split("-")
    rows.append({
        "Order No": o["order_id"], "Line": lid, "Order Date": f"{d}/{m}/{y}",
        "Account": o["account_id"], "SKU": f"SKU-{o['product_id']}", "Channel": ch,
        "Qty": qty, "Unit Price (€)": eu(o["unit_price"]),
    })
# exact duplicate lines (export glitch)
for lid in (12, 87, 88, 150, 233, 301):
    rows.insert(rows.index(next(r for r in rows if r["Line"] == lid)) + 1, dict(next(r for r in rows if r["Line"] == lid)))
# a line for an account that does not exist in the CRM (orphan key)
rows.append({"Order No": 5201, "Line": 336, "Order Date": "30/06/2026", "Account": 99, "SKU": "SKU-105",
             "Channel": "Online", "Qty": 40, "Unit Price (€)": eu("4.60")})
with open(out / "orders_erp.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()), delimiter=";")
    w.writeheader(); w.writerows(rows)

# ---------- 2. CRM accounts as Excel, with spaces, a missing segment and a duplicated key ----------
acc = pd.DataFrame(accounts)
acc = acc.rename(columns={"account_id": "Account ID", "account_name": "Account Name", "city": "City",
                          "country": "Country", "segment": "Segment", "created_at": "Created"})
acc["Account ID"] = acc["Account ID"].astype(int)
acc["Created"] = pd.to_datetime(acc["Created"])
acc.loc[acc["Account ID"].isin([3, 9, 17]), "City"] = acc["City"] + "  "      # trailing spaces
acc.loc[acc["Account ID"] == 7, "Segment"] = None                              # missing segment (Dodder Wellness)
dup = acc[acc["Account ID"] == 13].copy(); dup["Segment"] = "wholesaler"       # duplicated key, different spelling
acc = pd.concat([acc, dup], ignore_index=True)
with pd.ExcelWriter(out / "accounts_crm.xlsx") as xw:
    acc.to_excel(xw, sheet_name="Accounts", index=False)

# ---------- 3. Products: clean standard CSV ----------
pd.DataFrame(products).to_csv(out / "products.csv", index=False)

# ---------- 4. 2026 targets in wide format (one column per month), from the bi schema logic ----------
o = pd.read_csv(src / "orders_src.csv", parse_dates=["order_date"])
o["revenue"] = o["quantity"] * o["unit_price"]
m25 = (o[o["order_date"].dt.year == 2025]
       .groupby([o["channel"], o["order_date"].dt.month])["revenue"].sum())
t = (m25 * 1.15).round(-2).astype(int).unstack()
t.columns = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
t.index.name = "Channel"
t.reset_index().to_csv(out / "targets_2026_wide.csv", index=False)

# ---------- 5. SQLite copy of the clean tables, for read_sql practice ----------
db = out / "lee_valley.sqlite"
if db.exists(): db.unlink()
con = sqlite3.connect(db)
pd.read_csv(src / "orders_src.csv").to_sql("orders", con, index=False)
pd.read_csv(src / "accounts_src.csv").to_sql("accounts", con, index=False)
pd.read_csv(out / "products.csv").to_sql("products", con, index=False)
con.close()

# ---------- 6. Offline sample of an FX-rates API response (fictional rates, for the requests lesson) ----------
months = pd.date_range("2025-01-01", "2026-06-01", freq="MS")
rates = {d.strftime("%Y-%m-%d"): {"GBP": round(0.84 + 0.004 * ((i * 7) % 9) - 0.01, 4)} for i, d in enumerate(months)}
json.dump({"base": "EUR", "note": "Fictional sample for the course, shaped like a typical FX API response",
           "rates": rates}, open(out / "fx_eur_gbp_sample.json", "w"), indent=2)
print("ok", len(rows), "erp lines;", len(acc), "crm rows")
