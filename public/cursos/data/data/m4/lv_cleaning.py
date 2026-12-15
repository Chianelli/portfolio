"""Funções de limpeza da Lee Valley (aula 4.5). Usadas nas aulas 4.6 a 4.11.
Coloque este arquivo na mesma pasta do notebook e importe: from lv_cleaning import load_clean_data"""
import pandas as pd

ERP_COLUMNS = {
    "Order No": "order_id", "Line": "line_id", "Order Date": "order_date", "Account": "account_id",
    "SKU": "sku", "Channel": "channel", "Qty": "quantity", "Unit Price (€)": "unit_price",
}


def clean_erp_orders(path="orders_erp.csv"):
    """Lê o export do ERP (; e vírgula decimal) e devolve (orders_limpo, log)."""
    log = {}
    df = pd.read_csv(path, sep=";", decimal=",")
    log["linhas_lidas"] = len(df)
    df = df.rename(columns=ERP_COLUMNS)
    df["order_date"] = pd.to_datetime(df["order_date"], format="%d/%m/%Y")
    df["channel"] = df["channel"].str.strip().str.capitalize()
    df["product_id"] = df["sku"].str.replace("SKU-", "", regex=False).astype(int)
    log["duplicadas_removidas"] = int(df.duplicated().sum())
    df = df.drop_duplicates()
    missing = df["quantity"].isna()
    log["sem_quantidade_removidas"] = int(missing.sum())
    df = df.loc[~missing].copy()
    df["quantity"] = df["quantity"].astype(int)
    df["revenue"] = df["quantity"] * df["unit_price"]
    log["linhas_finais"] = len(df)
    cols = ["line_id", "order_id", "order_date", "account_id", "product_id", "channel",
            "quantity", "unit_price", "revenue"]
    return df[cols].reset_index(drop=True), log


def clean_crm_accounts(path_or_df="accounts_crm.xlsx"):
    """Limpa o CRM. Aceita caminho do Excel ou um DataFrame. Falha se a chave não for única."""
    df = pd.read_excel(path_or_df, sheet_name="Accounts") if isinstance(path_or_df, str) else path_or_df.copy()
    df.columns = df.columns.str.lower().str.replace(" ", "_")
    df["city"] = df["city"].str.strip()
    df["segment"] = df["segment"].str.strip().str.title().fillna("Unclassified")
    df = df.drop_duplicates()
    dup_ids = df.loc[df["account_id"].duplicated(), "account_id"].unique().tolist()
    if dup_ids:
        raise ValueError(f"account_id não é único depois da limpeza: {dup_ids}")
    return df.reset_index(drop=True)


def load_clean_data(folder="."):
    """Atalho das aulas 4.6+: devolve (orders, accounts, products) já limpos."""
    folder = folder.rstrip("/")
    orders, _ = clean_erp_orders(f"{folder}/orders_erp.csv")
    accounts = clean_crm_accounts(f"{folder}/accounts_crm.xlsx")
    products = pd.read_csv(f"{folder}/products.csv")
    return orders, accounts, products
