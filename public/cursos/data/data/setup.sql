-- Base de treino do /cursodata (Módulo 1)
-- Empresa fictícia: Lee Valley Distribution, distribuidora de produtos de saúde
-- sediada em Cork, que vende para farmácias, hospitais e atacadistas na Irlanda e no Reino Unido.
-- Rode este script inteiro uma vez (PostgreSQL 13+). Ele apaga e recria as tabelas.

DROP TABLE IF EXISTS sales, targets, forecast, inventory, employees, products, customers CASCADE;

CREATE TABLE customers (
  customer_id   INTEGER PRIMARY KEY,
  customer_name VARCHAR(60) NOT NULL,
  city          VARCHAR(40) NOT NULL,
  country       VARCHAR(40) NOT NULL,
  segment       VARCHAR(30),            -- pode ser NULL (cadastro incompleto)
  created_at    DATE NOT NULL
);

INSERT INTO customers VALUES
(1, 'PharmaPlus Cork',        'Cork',     'Ireland',        'Retail Pharmacy', '2023-02-10'),
(2, 'Liffey Health Group',    'Dublin',   'Ireland',        'Hospital',        '2022-11-05'),
(3, 'Corrib Care',            'Galway',   'Ireland',        'Retail Pharmacy', '2024-01-20'),
(4, 'Shannon MedSupply',      'Limerick', 'Ireland',        'Wholesaler',      '2023-06-15'),
(5, 'Lagan Pharmacy Ltd',     'Belfast',  'United Kingdom', 'Retail Pharmacy', '2024-03-02'),
(6, 'St. Fin Barre Clinic',   'Cork',     'Ireland',        'Hospital',        '2024-05-18'),
(7, 'Dodder Wellness',        'Dublin',   'Ireland',        NULL,              '2024-09-01'),
(8, 'Thames Health Supplies', 'London',   'United Kingdom', 'Wholesaler',      '2023-09-12');

CREATE TABLE products (
  product_id   INTEGER PRIMARY KEY,
  product_name VARCHAR(60) NOT NULL,
  category     VARCHAR(30) NOT NULL,
  unit_cost    NUMERIC(10,2) NOT NULL,   -- custo unitário em EUR
  list_price   NUMERIC(10,2) NOT NULL    -- preço de tabela em EUR
);

INSERT INTO products VALUES
(101, 'Paracetamol 500mg x24',    'OTC',             0.80,  2.50),
(102, 'Ibuprofen 400mg x24',      'OTC',             1.10,  3.20),
(103, 'Vitamin D3 1000IU x90',    'Supplements',     2.40,  8.90),
(104, 'Omega-3 x60',              'Supplements',     3.10, 11.50),
(105, 'Hand Sanitiser 500ml',     'Hygiene',         1.30,  4.75),
(106, 'Surgical Masks x50',       'Hygiene',         2.00,  6.40),
(107, 'Blood Glucose Strips x50', 'Medical Devices', 9.50, 24.00),
(108, 'Digital Thermometer',      'Medical Devices', 4.20, 12.99);

-- Uma linha por item vendido. unit_price = preço líquido praticado (já com desconto).
CREATE TABLE sales (
  sale_id     INTEGER PRIMARY KEY,
  order_date  DATE NOT NULL,
  customer_id INTEGER NOT NULL REFERENCES customers(customer_id),
  product_id  INTEGER NOT NULL REFERENCES products(product_id),
  quantity    INTEGER NOT NULL,
  unit_price  NUMERIC(10,2) NOT NULL,
  channel     VARCHAR(20) NOT NULL       -- Online, Direct, Distributor
);

INSERT INTO sales VALUES
( 1, '2026-01-05', 1, 101, 200,  2.40, 'Online'),
( 2, '2026-01-12', 2, 107,  40, 23.00, 'Direct'),
( 3, '2026-01-19', 4, 102, 500,  2.90, 'Distributor'),
( 4, '2026-01-26', 3, 103,  60,  8.90, 'Online'),
( 5, '2026-02-02', 1, 105, 120,  4.50, 'Online'),
( 6, '2026-02-09', 8, 106, 300,  5.90, 'Distributor'),
( 7, '2026-02-16', 2, 101, 400,  2.30, 'Direct'),
( 8, '2026-02-23', 5, 104,  50, 11.50, 'Online'),
( 9, '2026-03-02', 6, 107,  25, 23.50, 'Direct'),
(10, '2026-03-09', 4, 101, 800,  2.20, 'Distributor'),
(11, '2026-03-16', 1, 103,  80,  8.50, 'Online'),
(12, '2026-03-23', 2, 106, 150,  6.10, 'Direct'),
(13, '2026-04-06', 3, 102,  90,  3.20, 'Online'),
(14, '2026-04-13', 8, 105, 400,  4.20, 'Distributor'),
(15, '2026-04-20', 6, 104,  30, 11.00, 'Direct'),
(16, '2026-04-27', 5, 101, 150,  2.50, 'Online'),
(17, '2026-05-04', 2, 107,  60, 22.80, 'Direct'),
(18, '2026-05-11', 4, 103, 200,  7.90, 'Distributor'),
(19, '2026-05-18', 1, 102, 150,  3.00, 'Online'),
(20, '2026-05-25', 3, 105,  70,  4.75, 'Online'),
(21, '2026-06-01', 8, 101, 600,  2.10, 'Distributor'),
(22, '2026-06-08', 6, 106,  80,  6.40, 'Direct'),
(23, '2026-06-15', 2, 104,  45, 10.90, 'Direct'),
(24, '2026-06-22', 5, 107,  15, 24.00, 'Online');

-- Metas de receita por canal e trimestre (EUR)
CREATE TABLE targets (
  quarter        CHAR(7)       NOT NULL,   -- '2026-Q1'
  channel        VARCHAR(20)   NOT NULL,
  target_revenue NUMERIC(12,2) NOT NULL,
  PRIMARY KEY (quarter, channel)
);

INSERT INTO targets VALUES
('2026-Q1', 'Online',      2500.00),
('2026-Q1', 'Direct',      3000.00),
('2026-Q1', 'Distributor', 5000.00),
('2026-Q2', 'Online',      2500.00),
('2026-Q2', 'Direct',      3500.00),
('2026-Q2', 'Distributor', 4500.00);

-- Forecast de demanda (unidades) do processo de S&OP, por produto, para o Q2
CREATE TABLE forecast (
  product_id     INTEGER NOT NULL REFERENCES products(product_id),
  quarter        CHAR(7) NOT NULL,
  forecast_units INTEGER NOT NULL,
  PRIMARY KEY (product_id, quarter)
);

INSERT INTO forecast VALUES
(101, '2026-Q2', 900),
(102, '2026-Q2', 200),
(103, '2026-Q2', 150),
(104, '2026-Q2', 100),
(105, '2026-Q2', 400),
(106, '2026-Q2', 120),
(107, '2026-Q2',  90),
(108, '2026-Q2',  20);

-- Foto do estoque em 30/06/2026, por produto e armazém
CREATE TABLE inventory (
  product_id     INTEGER     NOT NULL REFERENCES products(product_id),
  warehouse      VARCHAR(20) NOT NULL,
  on_hand_units  INTEGER     NOT NULL,
  reorder_point  INTEGER     NOT NULL,
  snapshot_date  DATE        NOT NULL,
  PRIMARY KEY (product_id, warehouse, snapshot_date)
);

INSERT INTO inventory VALUES
(101, 'Cork',   1200, 500, '2026-06-30'),
(101, 'Dublin',  300, 400, '2026-06-30'),
(102, 'Cork',    250, 200, '2026-06-30'),
(103, 'Cork',     90, 120, '2026-06-30'),
(103, 'Dublin',  140, 100, '2026-06-30'),
(104, 'Dublin',   60,  80, '2026-06-30'),
(105, 'Cork',    500, 300, '2026-06-30'),
(106, 'Cork',    210, 150, '2026-06-30'),
(106, 'Dublin',   40, 100, '2026-06-30'),
(107, 'Cork',     70,  50, '2026-06-30'),
(108, 'Dublin',   35,  20, '2026-06-30');

-- Time comercial (para SELF JOIN)
CREATE TABLE employees (
  employee_id INTEGER PRIMARY KEY,
  full_name   VARCHAR(40) NOT NULL,
  job_title   VARCHAR(40) NOT NULL,
  manager_id  INTEGER REFERENCES employees(employee_id),
  region      VARCHAR(20)
);

INSERT INTO employees VALUES
(1, 'Aoife Murphy',  'Head of Sales',       NULL, NULL),
(2, 'Ciarán Walsh',  'Sales Manager',          1, 'Munster'),
(3, 'Niamh Byrne',   'Sales Manager',          1, 'Leinster'),
(4, 'Seán O''Brien', 'Account Executive',      2, 'Munster'),
(5, 'Róisín Kelly',  'Account Executive',      3, 'Leinster'),
(6, 'Darragh Ryan',  'Account Executive',      3, 'Leinster'),
(7, 'Laura Silva',   'Commercial Analyst',     1, NULL);
