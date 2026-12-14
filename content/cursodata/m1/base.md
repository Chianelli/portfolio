# Base de treino

Todas as aulas do Módulo 1 usam a mesma base fictícia: a **Lee Valley Distribution**, uma distribuidora de produtos de saúde sediada em Cork que vende para farmácias, hospitais e atacadistas na Irlanda e no Reino Unido. Os dados cobrem vendas de janeiro a junho de 2026.

## Como montar o ambiente (10 minutos, uma vez só)

Escolha um caminho:

1. **Recomendado: PostgreSQL no seu computador.** Instale o PostgreSQL (postgresql.org/download) e um editor visual, como DBeaver ou pgAdmin. Crie um banco chamado `curso`, abra um editor SQL e rode o arquivo inteiro do `setup.sql`.
2. **Sem instalar nada: um playground online de PostgreSQL** (por exemplo, DB Fiddle ou OneCompiler). Cole o `setup.sql` na área de schema e escreva as queries ao lado. Bom para treinar no celular ou num computador do trabalho.

<p><a class="btn" href="/cursodata/data/setup.sql" download>⬇ Baixar setup.sql</a></p>

O script apaga e recria as tabelas. Se você estragar algo na aula 1.9 (UPDATE sem WHERE acontece com todo mundo), é só rodar de novo.

Por que PostgreSQL? É gratuito, segue o padrão SQL de perto e é fácil de instalar. As diferenças para o SQL Server (T-SQL), também comum nas vagas da Irlanda, aparecem nas aulas em blocos próprios.

## Mapa das tabelas

| Tabela | Grão (uma linha = ...) | Chave | Liga com |
| --- | --- | --- | --- |
| `customers` | um cliente | `customer_id` | `sales.customer_id` |
| `products` | um produto | `product_id` | `sales`, `forecast`, `inventory` |
| `sales` | um produto vendido a um cliente numa data | `sale_id` | `customers`, `products` |
| `targets` | um canal num trimestre | `quarter` + `channel` | `sales.channel` |
| `forecast` | um produto num trimestre | `product_id` + `quarter` | `products` |
| `inventory` | um produto num armazém numa data | `product_id` + `warehouse` + `snapshot_date` | `products` |
| `employees` | um funcionário | `employee_id` | `employees.manager_id` |

Receita da linha = `quantity * unit_price` (preço líquido praticado). Custo da linha = `quantity * products.unit_cost`.

## Os dados

### `customers`

```sql
SELECT * FROM customers;
```

<!-- result -->

| customer_id | customer_name | city | country | segment | created_at |
| --- | --- | --- | --- | --- | --- |
| 1 | PharmaPlus Cork | Cork | Ireland | Retail Pharmacy | 2023-02-10 |
| 2 | Liffey Health Group | Dublin | Ireland | Hospital | 2022-11-05 |
| 3 | Corrib Care | Galway | Ireland | Retail Pharmacy | 2024-01-20 |
| 4 | Shannon MedSupply | Limerick | Ireland | Wholesaler | 2023-06-15 |
| 5 | Lagan Pharmacy Ltd | Belfast | United Kingdom | Retail Pharmacy | 2024-03-02 |
| 6 | St. Fin Barre Clinic | Cork | Ireland | Hospital | 2024-05-18 |
| 7 | Dodder Wellness | Dublin | Ireland | NULL | 2024-09-01 |
| 8 | Thames Health Supplies | London | United Kingdom | Wholesaler | 2023-09-12 |

<p class="rows">8 linhas</p>

<!-- /result -->

### `products`

```sql
SELECT * FROM products;
```

<!-- result -->

| product_id | product_name | category | unit_cost | list_price |
| --- | --- | --- | --- | --- |
| 101 | Paracetamol 500mg x24 | OTC | 0.80 | 2.50 |
| 102 | Ibuprofen 400mg x24 | OTC | 1.10 | 3.20 |
| 103 | Vitamin D3 1000IU x90 | Supplements | 2.40 | 8.90 |
| 104 | Omega-3 x60 | Supplements | 3.10 | 11.50 |
| 105 | Hand Sanitiser 500ml | Hygiene | 1.30 | 4.75 |
| 106 | Surgical Masks x50 | Hygiene | 2.00 | 6.40 |
| 107 | Blood Glucose Strips x50 | Medical Devices | 9.50 | 24.00 |
| 108 | Digital Thermometer | Medical Devices | 4.20 | 12.99 |

<p class="rows">8 linhas</p>

<!-- /result -->

### `sales`

```sql
SELECT * FROM sales;
```

<!-- result -->

| sale_id | order_date | customer_id | product_id | quantity | unit_price | channel |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-01-05 | 1 | 101 | 200 | 2.40 | Online |
| 2 | 2026-01-12 | 2 | 107 | 40 | 23.00 | Direct |
| 3 | 2026-01-19 | 4 | 102 | 500 | 2.90 | Distributor |
| 4 | 2026-01-26 | 3 | 103 | 60 | 8.90 | Online |
| 5 | 2026-02-02 | 1 | 105 | 120 | 4.50 | Online |
| 6 | 2026-02-09 | 8 | 106 | 300 | 5.90 | Distributor |
| 7 | 2026-02-16 | 2 | 101 | 400 | 2.30 | Direct |
| 8 | 2026-02-23 | 5 | 104 | 50 | 11.50 | Online |
| 9 | 2026-03-02 | 6 | 107 | 25 | 23.50 | Direct |
| 10 | 2026-03-09 | 4 | 101 | 800 | 2.20 | Distributor |
| 11 | 2026-03-16 | 1 | 103 | 80 | 8.50 | Online |
| 12 | 2026-03-23 | 2 | 106 | 150 | 6.10 | Direct |
| 13 | 2026-04-06 | 3 | 102 | 90 | 3.20 | Online |
| 14 | 2026-04-13 | 8 | 105 | 400 | 4.20 | Distributor |
| 15 | 2026-04-20 | 6 | 104 | 30 | 11.00 | Direct |
| 16 | 2026-04-27 | 5 | 101 | 150 | 2.50 | Online |
| 17 | 2026-05-04 | 2 | 107 | 60 | 22.80 | Direct |
| 18 | 2026-05-11 | 4 | 103 | 200 | 7.90 | Distributor |
| 19 | 2026-05-18 | 1 | 102 | 150 | 3.00 | Online |
| 20 | 2026-05-25 | 3 | 105 | 70 | 4.75 | Online |
| 21 | 2026-06-01 | 8 | 101 | 600 | 2.10 | Distributor |
| 22 | 2026-06-08 | 6 | 106 | 80 | 6.40 | Direct |
| 23 | 2026-06-15 | 2 | 104 | 45 | 10.90 | Direct |
| 24 | 2026-06-22 | 5 | 107 | 15 | 24.00 | Online |

<p class="rows">24 linhas</p>

<!-- /result -->

### `targets`

```sql
SELECT * FROM targets;
```

<!-- result -->

| quarter | channel | target_revenue |
| --- | --- | --- |
| 2026-Q1 | Online | 2500.00 |
| 2026-Q1 | Direct | 3000.00 |
| 2026-Q1 | Distributor | 5000.00 |
| 2026-Q2 | Online | 2500.00 |
| 2026-Q2 | Direct | 3500.00 |
| 2026-Q2 | Distributor | 4500.00 |

<p class="rows">6 linhas</p>

<!-- /result -->

### `forecast`

```sql
SELECT * FROM forecast;
```

<!-- result -->

| product_id | quarter | forecast_units |
| --- | --- | --- |
| 101 | 2026-Q2 | 900 |
| 102 | 2026-Q2 | 200 |
| 103 | 2026-Q2 | 150 |
| 104 | 2026-Q2 | 100 |
| 105 | 2026-Q2 | 400 |
| 106 | 2026-Q2 | 120 |
| 107 | 2026-Q2 | 90 |
| 108 | 2026-Q2 | 20 |

<p class="rows">8 linhas</p>

<!-- /result -->

### `inventory`

```sql
SELECT * FROM inventory;
```

<!-- result -->

| product_id | warehouse | on_hand_units | reorder_point | snapshot_date |
| --- | --- | --- | --- | --- |
| 101 | Cork | 1200 | 500 | 2026-06-30 |
| 101 | Dublin | 300 | 400 | 2026-06-30 |
| 102 | Cork | 250 | 200 | 2026-06-30 |
| 103 | Cork | 90 | 120 | 2026-06-30 |
| 103 | Dublin | 140 | 100 | 2026-06-30 |
| 104 | Dublin | 60 | 80 | 2026-06-30 |
| 105 | Cork | 500 | 300 | 2026-06-30 |
| 106 | Cork | 210 | 150 | 2026-06-30 |
| 106 | Dublin | 40 | 100 | 2026-06-30 |
| 107 | Cork | 70 | 50 | 2026-06-30 |
| 108 | Dublin | 35 | 20 | 2026-06-30 |

<p class="rows">11 linhas</p>

<!-- /result -->

### `employees`

```sql
SELECT * FROM employees;
```

<!-- result -->

| employee_id | full_name | job_title | manager_id | region |
| --- | --- | --- | --- | --- |
| 1 | Aoife Murphy | Head of Sales | NULL | NULL |
| 2 | Ciarán Walsh | Sales Manager | 1 | Munster |
| 3 | Niamh Byrne | Sales Manager | 1 | Leinster |
| 4 | Seán O'Brien | Account Executive | 2 | Munster |
| 5 | Róisín Kelly | Account Executive | 3 | Leinster |
| 6 | Darragh Ryan | Account Executive | 3 | Leinster |
| 7 | Laura Silva | Commercial Analyst | 1 | NULL |

<p class="rows">7 linhas</p>

<!-- /result -->
