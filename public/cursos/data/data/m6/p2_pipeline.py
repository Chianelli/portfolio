"""Projeto 2 (aula 6.6): pipeline de transações da Liffey Pay. Usado na aula 6.7.
Coloque na mesma pasta dos CSVs e importe: from p2_pipeline import load_transactions, add_features, RULES"""
import numpy as np
import pandas as pd

GBP_PER_EUR = 0.85          # taxa fixa do período (simplificação documentada no README)


def load_transactions(path="p2_transactions.csv", customers_path="p2_customers.csv"):
    """Lê o export bruto, aplica o contrato de dados e devolve (compras_limpas, log)."""
    raw = pd.read_csv(path)
    log = {"raw_rows": len(raw)}
    df = raw.drop_duplicates()
    log["exact_duplicates"] = len(raw) - len(df)
    assert df["txn_id"].is_unique, "txn_id repetido com conteúdo diferente"
    log["missing_amount"] = int(df["amount"].isna().sum())
    df = df[df["amount"].notna()]
    log["refunds"] = int((df["txn_type"] == "REFUND").sum())
    df = df[df["txn_type"] == "PURCHASE"].copy()
    assert (df["amount"] > 0).all(), "compra com valor não positivo"
    assert df["currency"].isin(["EUR", "GBP"]).all(), "moeda inesperada"
    df["amount_eur"] = np.where(df["currency"] == "GBP", df["amount"] / GBP_PER_EUR, df["amount"]).round(2)
    df["timestamp"] = pd.to_datetime(df["timestamp"], utc=True).dt.tz_convert("Europe/Dublin")
    customers = pd.read_csv(customers_path)
    df = df.merge(customers, on="customer_id", how="left", validate="m:1")
    assert df["home_country"].notna().all(), "transação de cliente fora do cadastro"
    log["clean_rows"] = len(df)
    return df.sort_values(["timestamp", "txn_id"]).reset_index(drop=True), log


def add_features(df):
    """Features comportamentais usando só o passado de cada cliente (sem vazamento)."""
    df = df.sort_values(["customer_id", "timestamp", "txn_id"]).copy()
    by_cust = df.groupby("customer_id")
    # transações do mesmo cliente na última hora, sem contar a atual
    df["txn_1h"] = by_cust.rolling("1h", on="timestamp")["amount_eur"].count().to_numpy() - 1
    df["is_foreign"] = (df["merchant_country"] != df["home_country"]).astype(int)
    df["is_night"] = (df["timestamp"].dt.hour < 6).astype(int)
    # dispositivo visto pela primeira vez há menos de 24h (e não é o primeiro do cliente)
    device_first = df.groupby(["customer_id", "device_id"])["timestamp"].transform("min")
    customer_first = by_cust["timestamp"].transform("min")
    df["new_device_24h"] = (((df["timestamp"] - device_first) < pd.Timedelta("1D"))
                            & (device_first > customer_first)).astype(int)
    # valor contra a mediana das compras ANTERIORES do próprio cliente
    past_median = by_cust["amount_eur"].transform(lambda s: s.shift().expanding().median())
    df["amount_ratio"] = df["amount_eur"] / past_median
    return df.sort_values(["timestamp", "txn_id"]).reset_index(drop=True)


RULES = {
    "R1_velocity":         lambda d: d["txn_1h"] >= 2,
    "R2_micro_burst":      lambda d: (d["amount_eur"] < 5) & (d["txn_1h"] >= 1),
    "R3_newdev_foreign":   lambda d: (d["new_device_24h"] == 1) & (d["is_foreign"] == 1),
    "R4_newdev_night":     lambda d: (d["new_device_24h"] == 1) & (d["is_night"] == 1),
    "R5_big_cnp_risky":    lambda d: (d["amount_ratio"] >= 5) & (d["card_present"] == 0)
                                     & ((d["is_foreign"] == 1) | (d["new_device_24h"] == 1)),
    "R6_newdev_highvalue": lambda d: (d["new_device_24h"] == 1) & (d["amount_eur"] >= 150) & (d["card_present"] == 0),
}


def rule_scorecard(df, rules=RULES, label="is_fraud"):
    """Uma linha por regra: alertas, fraudes pegas, precision, recall e lift."""
    base_rate = df[label].mean()
    rows = []
    for name, rule in rules.items():
        hit = rule(df).fillna(False).to_numpy(dtype=bool)
        tp = int(df.loc[hit, label].sum())
        rows.append({"rule": name, "alerts": int(hit.sum()), "fraud_caught": tp,
                     "precision": tp / hit.sum() if hit.sum() else np.nan,
                     "recall": tp / df[label].sum(),
                     "lift": (tp / hit.sum()) / base_rate if hit.sum() else np.nan})
    return pd.DataFrame(rows).set_index("rule")
