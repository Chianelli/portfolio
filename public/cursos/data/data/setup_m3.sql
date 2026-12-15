-- Base de treino do Módulo 3: o modelo estrela (star schema) do Power BI
-- Rode DEPOIS do setup.sql e do setup_m2.sql. Cria o schema "bi" com fatos e dimensões.
-- Os mesmos dados estão nos CSVs da Base de treino, para importar no Power BI.
DROP SCHEMA IF EXISTS bi CASCADE;
CREATE SCHEMA bi;

-- Dimensão de datas: um dia por linha, de 2025-01-01 a 2026-12-31
CREATE TABLE bi.dim_date AS
SELECT d::date                                         AS date,
       EXTRACT(YEAR FROM d)::int                       AS year,
       'Q' || EXTRACT(QUARTER FROM d)                  AS quarter,
       TO_CHAR(d, 'YYYY-"Q"Q')                         AS year_quarter,
       EXTRACT(MONTH FROM d)::int                      AS month_number,
       TO_CHAR(d, 'Mon')                               AS month_name,
       TO_CHAR(d, 'YYYY-MM')                           AS year_month,
       DATE_TRUNC('month', d)::date                    AS month_start,
       TO_CHAR(d, 'Dy')                                AS weekday_name,
       EXTRACT(ISODOW FROM d) IN (6, 7)                AS is_weekend
FROM generate_series(DATE '2025-01-01', DATE '2026-12-31', INTERVAL '1 day') AS d;

CREATE TABLE bi.dim_product AS
SELECT product_id AS product_key, product_name, category, unit_cost, list_price
FROM public.products;

CREATE TABLE bi.dim_account AS
SELECT account_id AS account_key,
       account_name,
       city,
       country,
       COALESCE(segment, 'Unclassified') AS segment,
       CASE
         WHEN city IN ('Cork', 'Mallow', 'Tralee', 'Waterford', 'Limerick') THEN 'Munster'
         WHEN city IN ('Dublin', 'Drogheda', 'Kilkenny')                    THEN 'Leinster'
         WHEN city IN ('Galway')                                            THEN 'Connacht'
         ELSE 'UK'
       END AS region
FROM public.accounts;

CREATE TABLE bi.dim_channel AS
SELECT DISTINCT channel FROM public.orders;

-- Fato de vendas: uma linha por produto num pedido. Sem coluna de receita: ela é calculada por medida.
CREATE TABLE bi.fact_sales AS
SELECT line_id,
       order_id,
       order_date,
       order_date + (2 + (line_id * 7) % 8) AS ship_date,     -- entrega 2 a 9 dias depois
       account_id AS account_key,
       product_id AS product_key,
       channel,
       quantity,
       unit_price
FROM public.orders;

-- Fato de metas: grão MÊS x CANAL (diferente do fato de vendas)
CREATE TABLE bi.fact_targets AS
WITH actual AS (
    SELECT DATE_TRUNC('month', order_date)::date AS month_start, channel,
           SUM(quantity * unit_price) AS revenue
    FROM public.orders
    GROUP BY 1, 2
)
SELECT a.month_start,
       a.channel,
       CASE
         WHEN EXTRACT(YEAR FROM a.month_start) = 2025
           THEN ROUND(a.revenue * (0.92 + (EXTRACT(MONTH FROM a.month_start)::int % 4) * 0.04), -2)
         ELSE ROUND(ly.revenue * 1.15, -2)                                    -- 2026: ano anterior + 15%
       END AS target_revenue
FROM actual AS a
LEFT JOIN actual AS ly
       ON ly.channel = a.channel
      AND ly.month_start = (a.month_start - INTERVAL '1 year')::date
UNION ALL
-- 2º semestre de 2026: só metas (ainda não há vendas)
SELECT (ly.month_start + INTERVAL '1 year')::date, ly.channel, ROUND(ly.revenue * 1.15, -2)
FROM actual AS ly
WHERE ly.month_start >= '2025-07-01' AND ly.month_start < '2026-01-01';

-- Fato de estoque: foto no último dia de cada mês de 2026 (semiaditivo)
CREATE TABLE bi.fact_inventory AS
SELECT (DATE_TRUNC('month', m) + INTERVAL '1 month - 1 day')::date AS snapshot_date,
       p.product_id AS product_key,
       w.warehouse,
       (200 + (p.product_id * 37 + EXTRACT(MONTH FROM m)::int * 53 + LENGTH(w.warehouse) * 11) % 900)::int AS on_hand_units
FROM generate_series(DATE '2026-01-01', DATE '2026-06-01', INTERVAL '1 month') AS m
CROSS JOIN public.products AS p
CROSS JOIN (VALUES ('Cork'), ('Dublin')) AS w(warehouse);
