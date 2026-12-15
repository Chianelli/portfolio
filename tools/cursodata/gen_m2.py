# Deterministic generator for the Module 2 dataset (accounts + orders, Jan 2025 - Jun 2026)
import datetime as dt
seed = 20260101
def rnd():
    global seed
    seed = (seed * 1103515245 + 12345) % 2**31
    return seed / 2**31

accounts = [
 (1,'PharmaPlus Cork','Cork','Ireland','Retail Pharmacy','2023-02-10'),
 (2,'Liffey Health Group','Dublin','Ireland','Hospital','2022-11-05'),
 (3,'Corrib Care','Galway','Ireland','Retail Pharmacy','2024-01-20'),
 (4,'Shannon MedSupply','Limerick','Ireland','Wholesaler','2023-06-15'),
 (5,'Lagan Pharmacy Ltd','Belfast','United Kingdom','Retail Pharmacy','2024-03-02'),
 (6,'St. Fin Barre Clinic','Cork','Ireland','Hospital','2024-05-18'),
 (7,'Dodder Wellness','Dublin','Ireland',None,'2024-09-01'),
 (8,'Thames Health Supplies','London','United Kingdom','Wholesaler','2023-09-12'),
 (9,'Kinsale Chemists','Cork','Ireland','Retail Pharmacy','2025-01-28'),
 (10,'Boyne Valley Pharmacy','Drogheda','Ireland','Retail Pharmacy','2025-02-14'),
 (11,'Mercy Wards Ltd','Cork','Ireland','Hospital','2025-03-03'),
 (12,'Suir Health Stores','Waterford','Ireland','Retail Pharmacy','2025-03-21'),
 (13,'Mersey MedSupplies','Liverpool','United Kingdom','Wholesaler','2025-04-09'),
 (14,'Galway Bay Clinic','Galway','Ireland','Hospital','2025-05-12'),
 (15,'Kilkenny Care Pharmacy','Kilkenny','Ireland','Retail Pharmacy','2025-06-02'),
 (16,'Clyde Health Wholesale','Glasgow','United Kingdom','Wholesaler','2025-08-19'),
 (17,'Blackwater Pharmacy','Mallow','Ireland','Retail Pharmacy','2025-09-08'),
 (18,'Tralee Medical Centre','Tralee','Ireland','Hospital','2025-10-27'),
 (19,'Lee Road Pharmacy','Cork','Ireland','Retail Pharmacy','2026-01-13'),
 (20,'Docklands Health','Dublin','Ireland','Retail Pharmacy','2026-02-23'),
]
prices = {101:2.50,102:3.20,103:8.90,104:11.50,105:4.75,106:6.40,107:24.00,108:12.99}
# first active month index (0 = 2025-01) and last active month (inclusive) per account
first = {1:0,2:0,3:0,4:0,5:0,6:0,8:0,9:1,10:1,11:2,12:3,13:3,14:4,15:5,16:7,17:8,18:10,19:12,20:14}
last  = {5:9, 10:6, 12:11, 15:13, 13:16}   # churned accounts stop ordering after this month
skip_p = {'Retail Pharmacy':0.25,'Hospital':0.2,'Wholesaler':0.15}
seg = {a[0]:a[4] for a in accounts}
chan = {'Retail Pharmacy':'Online','Hospital':'Direct','Wholesaler':'Distributor'}
basket = {'Retail Pharmacy':[101,102,103,104,105,108],'Hospital':[107,106,105,104,101],'Wholesaler':[101,102,105,106,103]}
qty_base = {'Retail Pharmacy':60,'Hospital':40,'Wholesaler':350}
season = [1.25,1.15,1.0,0.9,0.85,0.8,0.75,0.8,0.95,1.1,1.2,1.3]
rows=[]; oid=5000; lid=0
for m in range(18):
    y = 2025 + m//12; mo = m%12+1
    for a in sorted(first):
        if m < first[a] or m > last.get(a, 99): continue
        s = seg[a]
        if m != first[a] and rnd() < skip_p[s]: continue
        oid += 1
        day = 1 + int(rnd()*27)
        d = dt.date(y,mo,day)
        nlines = 1 + (1 if rnd() < 0.55 else 0) + (1 if rnd() < 0.2 else 0)
        prods = []
        b = basket[s][:]
        for _ in range(nlines):
            p = b.pop(int(rnd()*len(b))); prods.append(p)
        for p in sorted(prods):
            lid += 1
            growth = 1.08 if y == 2026 else 1.0
            q = qty_base[s] * season[mo-1] * growth * (0.6 + rnd()*0.8)
            if p == 107: q = q/4 if s!='Wholesaler' else q/10
            if p in (103,104,108): q = q*0.6
            q = max(5, int(round(q/5.0))*5)
            disc = {'Retail Pharmacy':0.0,'Hospital':0.04,'Wholesaler':0.12}[s] + int(rnd()*3)*0.02
            pr = round(prices[p]*(1-disc)*(1.03 if y==2026 else 1.0), 2)
            rows.append((lid, oid, d.isoformat(), a, p, q, pr, chan[s]))
def q(v):
    return 'NULL' if v is None else ("'" + str(v).replace("'","''") + "'" if isinstance(v,str) else str(v))
out = ["-- Base de treino do Módulo 2: 18 meses de histórico (jan/2025 a jun/2026)",
"-- Rode DEPOIS do setup.sql do Módulo 1 (usa a tabela products). Apaga e recria accounts e orders.",
"DROP TABLE IF EXISTS orders, accounts CASCADE;","",
"-- Cadastro completo do CRM: 20 contas (as 8 primeiras são os clientes do Módulo 1)",
"CREATE TABLE accounts (\n  account_id   INTEGER PRIMARY KEY,\n  account_name VARCHAR(60) NOT NULL,\n  city         VARCHAR(40) NOT NULL,\n  country      VARCHAR(40) NOT NULL,\n  segment      VARCHAR(30),\n  created_at   DATE NOT NULL\n);",
"INSERT INTO accounts VALUES"]
out.append(",\n".join("(" + ", ".join(q(v) for v in a) + ")" for a in accounts) + ";")
out += ["", "-- Uma linha por produto em cada pedido. Um pedido (order_id) pode ter várias linhas.",
"CREATE TABLE orders (\n  line_id     INTEGER PRIMARY KEY,\n  order_id    INTEGER NOT NULL,\n  order_date  DATE NOT NULL,\n  account_id  INTEGER NOT NULL REFERENCES accounts(account_id),\n  product_id  INTEGER NOT NULL REFERENCES products(product_id),\n  quantity    INTEGER NOT NULL,\n  unit_price  NUMERIC(10,2) NOT NULL,\n  channel     VARCHAR(20) NOT NULL\n);",
"INSERT INTO orders VALUES"]
out.append(",\n".join("(" + ", ".join(q(v) for v in r) + ")" for r in rows) + ";")
open('/home/user/work/m2/setup_m2.sql','w').write("\n".join(out)+"\n")
print(len(rows), oid-5000)
