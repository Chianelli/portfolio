# Base de treino

Todas as aulas do Módulo 1 usam a mesma base fictícia: a **Lee Valley Distribution**, uma distribuidora de produtos de saúde sediada em Cork que vende para farmácias, hospitais e atacadistas na Irlanda e no Reino Unido. Os dados cobrem vendas de janeiro a junho de 2026.

## Como montar o ambiente (10 minutos, uma vez só)

Escolha um caminho:

1. **Recomendado: PostgreSQL no seu computador.** Instale o PostgreSQL (postgresql.org/download) e um editor visual, como DBeaver ou pgAdmin. Crie um banco chamado `curso`, abra um editor SQL e rode o arquivo inteiro do `setup.sql`.
2. **Sem instalar nada: um playground online de PostgreSQL** (por exemplo, DB Fiddle ou OneCompiler). Cole o `setup.sql` na área de schema e escreva as queries ao lado. Bom para treinar no celular ou num computador do trabalho.

<p><a class="btn" href="/cursos/data/data/setup.sql" download>⬇ Baixar setup.sql</a></p>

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

## Módulo 2: a base de 18 meses

O Módulo 2 precisa de histórico para YoY, coortes e Pareto. Rode o `setup_m2.sql` **depois** do `setup.sql` (ele usa a tabela `products`). Ele cria duas tabelas novas e não altera as do Módulo 1.

<p><a class="btn" href="/cursos/data/data/setup_m2.sql" download>⬇ Baixar setup_m2.sql</a></p>

| Tabela | Grão (uma linha = ...) | Chave | Liga com |
| --- | --- | --- | --- |
| `accounts` | uma conta do CRM (20 contas; as 8 primeiras são os clientes do Módulo 1) | `account_id` | `orders.account_id` |
| `orders` | uma linha de produto num pedido (jan/2025 a jun/2026) | `line_id` | `accounts`, `products` |

Um pedido (`order_id`) pode ter várias linhas. Pedidos = `COUNT(DISTINCT order_id)`; linhas = `COUNT(*)`.

### `accounts`

```sql
SELECT * FROM accounts;
```

<!-- result -->

| account_id | account_name | city | country | segment | created_at |
| --- | --- | --- | --- | --- | --- |
| 1 | PharmaPlus Cork | Cork | Ireland | Retail Pharmacy | 2023-02-10 |
| 2 | Liffey Health Group | Dublin | Ireland | Hospital | 2022-11-05 |
| 3 | Corrib Care | Galway | Ireland | Retail Pharmacy | 2024-01-20 |
| 4 | Shannon MedSupply | Limerick | Ireland | Wholesaler | 2023-06-15 |
| 5 | Lagan Pharmacy Ltd | Belfast | United Kingdom | Retail Pharmacy | 2024-03-02 |
| 6 | St. Fin Barre Clinic | Cork | Ireland | Hospital | 2024-05-18 |
| 7 | Dodder Wellness | Dublin | Ireland | NULL | 2024-09-01 |
| 8 | Thames Health Supplies | London | United Kingdom | Wholesaler | 2023-09-12 |
| 9 | Kinsale Chemists | Cork | Ireland | Retail Pharmacy | 2025-01-28 |
| 10 | Boyne Valley Pharmacy | Drogheda | Ireland | Retail Pharmacy | 2025-02-14 |
| 11 | Mercy Wards Ltd | Cork | Ireland | Hospital | 2025-03-03 |
| 12 | Suir Health Stores | Waterford | Ireland | Retail Pharmacy | 2025-03-21 |
| 13 | Mersey MedSupplies | Liverpool | United Kingdom | Wholesaler | 2025-04-09 |
| 14 | Galway Bay Clinic | Galway | Ireland | Hospital | 2025-05-12 |
| 15 | Kilkenny Care Pharmacy | Kilkenny | Ireland | Retail Pharmacy | 2025-06-02 |
| 16 | Clyde Health Wholesale | Glasgow | United Kingdom | Wholesaler | 2025-08-19 |
| 17 | Blackwater Pharmacy | Mallow | Ireland | Retail Pharmacy | 2025-09-08 |
| 18 | Tralee Medical Centre | Tralee | Ireland | Hospital | 2025-10-27 |
| 19 | Lee Road Pharmacy | Cork | Ireland | Retail Pharmacy | 2026-01-13 |
| 20 | Docklands Health | Dublin | Ireland | Retail Pharmacy | 2026-02-23 |

<p class="rows">20 linhas</p>

<!-- /result -->

### `orders` (resumo por mês)

```sql
SELECT DATE_TRUNC('month', order_date)::date AS month,
       COUNT(DISTINCT order_id)              AS orders,
       COUNT(*)                              AS lines,
       COUNT(DISTINCT account_id)            AS active_accounts,
       SUM(quantity * unit_price)            AS revenue
FROM orders
GROUP BY 1
ORDER BY 1;
```

<!-- result -->

| month | orders | lines | active_accounts | revenue |
| --- | --- | --- | --- | --- |
| 2025-01-01 | 7 | 14 | 7 | 9975.70 |
| 2025-02-01 | 8 | 14 | 8 | 8853.90 |
| 2025-03-01 | 10 | 18 | 10 | 11261.75 |
| 2025-04-01 | 8 | 13 | 8 | 6521.50 |
| 2025-05-01 | 11 | 16 | 11 | 9422.65 |
| 2025-06-01 | 13 | 21 | 13 | 7501.00 |
| 2025-07-01 | 13 | 20 | 13 | 7947.05 |
| 2025-08-01 | 12 | 22 | 12 | 11828.30 |
| 2025-09-01 | 13 | 22 | 13 | 13525.05 |
| 2025-10-01 | 14 | 21 | 14 | 8697.50 |
| 2025-11-01 | 10 | 18 | 10 | 11001.65 |
| 2025-12-01 | 11 | 17 | 11 | 17571.75 |
| 2026-01-01 | 11 | 22 | 11 | 17955.75 |
| 2026-02-01 | 9 | 13 | 9 | 13040.10 |
| 2026-03-01 | 11 | 15 | 11 | 10747.25 |
| 2026-04-01 | 14 | 27 | 14 | 16091.55 |
| 2026-05-01 | 12 | 21 | 12 | 16118.10 |
| 2026-06-01 | 13 | 21 | 13 | 10975.25 |

<p class="rows">18 linhas</p>

<!-- /result -->

### `orders` (primeiras linhas)

```sql
SELECT * FROM orders ORDER BY line_id LIMIT 10;
```

<!-- result -->

| line_id | order_id | order_date | account_id | product_id | quantity | unit_price | channel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 5001 | 2025-01-06 | 1 | 102 | 95 | 3.14 | Online |
| 2 | 5001 | 2025-01-06 | 1 | 104 | 45 | 11.27 | Online |
| 3 | 5002 | 2025-01-01 | 2 | 101 | 40 | 2.35 | Direct |
| 4 | 5002 | 2025-01-01 | 2 | 107 | 10 | 22.56 | Direct |
| 5 | 5003 | 2025-01-15 | 3 | 102 | 55 | 3.20 | Online |
| 6 | 5003 | 2025-01-15 | 3 | 105 | 100 | 4.75 | Online |
| 7 | 5004 | 2025-01-12 | 4 | 106 | 275 | 5.63 | Distributor |
| 8 | 5005 | 2025-01-05 | 5 | 101 | 105 | 2.45 | Online |
| 9 | 5005 | 2025-01-05 | 5 | 108 | 35 | 12.99 | Online |
| 10 | 5006 | 2025-01-08 | 6 | 101 | 55 | 2.30 | Direct |

<p class="rows">10 linhas</p>

<!-- /result -->

## Módulo 3: o modelo estrela para o Power BI

O Módulo 3 usa a mesma história (os 18 meses do Módulo 2), reorganizada como um **modelo estrela**: três fatos e quatro dimensões, prontas para o Power BI. Há dois jeitos de usar:

1. **Só Power BI (recomendado para o módulo):** baixe os 7 CSVs abaixo e carregue com **Obter dados → Texto/CSV**. Confira os tipos no Power Query (datas como *Data*, preços como *Número decimal*).
2. **Power BI + PostgreSQL:** rode o `setup_m3.sql` **depois** do `setup.sql` e do `setup_m2.sql`. Ele cria o schema `bi` com as mesmas tabelas, que você pode ler no Power BI com o conector PostgreSQL (necessário para praticar *query folding* na aula 3.11) e consultar em SQL para conferir os seus números.

<p><a class="btn" href="/cursos/data/data/setup_m3.sql" download>⬇ Baixar setup_m3.sql</a></p>

| Arquivo / tabela | Tipo | Grão (uma linha = ...) | Chave ou colunas de ligação |
| --- | --- | --- | --- |
| <a href="/cursos/data/data/m3/fact_sales.csv" download>fact_sales.csv</a> | Fato | uma linha de produto num pedido | `order_date`, `ship_date`, `account_key`, `product_key`, `channel` |
| <a href="/cursos/data/data/m3/fact_targets.csv" download>fact_targets.csv</a> | Fato | um mês × um canal (2025 e 2026 inteiros) | `month_start`, `channel` |
| <a href="/cursos/data/data/m3/fact_inventory.csv" download>fact_inventory.csv</a> | Fato (semiaditiva) | foto de um produto num armazém, no fim de cada mês de 2026 | `snapshot_date`, `product_key` |
| <a href="/cursos/data/data/m3/dim_date.csv" download>dim_date.csv</a> | Dimensão | um dia, de 01/01/2025 a 31/12/2026 | `date` |
| <a href="/cursos/data/data/m3/dim_product.csv" download>dim_product.csv</a> | Dimensão | um produto | `product_key` |
| <a href="/cursos/data/data/m3/dim_account.csv" download>dim_account.csv</a> | Dimensão | uma conta (com `segment` sem nulos e `region`) | `account_key` |
| <a href="/cursos/data/data/m3/dim_channel.csv" download>dim_channel.csv</a> | Dimensão | um canal | `channel` |

Relacionamentos (todos muitos-para-um, filtro em direção única, da dimensão para a fato):

| De (lado \*) | Para (lado 1) | Ativo? |
| --- | --- | --- |
| `fact_sales[order_date]` | `dim_date[date]` | Sim |
| `fact_sales[ship_date]` | `dim_date[date]` | **Não** (usado com `USERELATIONSHIP`, aula 3.10) |
| `fact_sales[product_key]` | `dim_product[product_key]` | Sim |
| `fact_sales[account_key]` | `dim_account[account_key]` | Sim |
| `fact_sales[channel]` | `dim_channel[channel]` | Sim |
| `fact_targets[month_start]` | `dim_date[date]` | Sim |
| `fact_targets[channel]` | `dim_channel[channel]` | Sim |
| `fact_inventory[snapshot_date]` | `dim_date[date]` | Sim |
| `fact_inventory[product_key]` | `dim_product[product_key]` | Sim |

Antes de começar: desligue **Data/hora automática**, marque `dim_date` como **tabela de datas** e ordene `month_name` por `month_number` (aula 3.2). A `fact_sales` não tem coluna de receita: receita é medida (`SUMX`, aula 3.7).

As metas de 2026 são a receita do mesmo mês de 2025 + 15%, arredondada para a centena; o 2º semestre de 2026 só tem meta (ainda não há vendas). Tamanho de cada tabela:

```sql
SELECT 'fact_sales' AS tabela, COUNT(*) AS linhas FROM bi.fact_sales
UNION ALL SELECT 'fact_targets',   COUNT(*) FROM bi.fact_targets
UNION ALL SELECT 'fact_inventory', COUNT(*) FROM bi.fact_inventory
UNION ALL SELECT 'dim_date',       COUNT(*) FROM bi.dim_date
UNION ALL SELECT 'dim_product',    COUNT(*) FROM bi.dim_product
UNION ALL SELECT 'dim_account',    COUNT(*) FROM bi.dim_account
UNION ALL SELECT 'dim_channel',    COUNT(*) FROM bi.dim_channel;
```

<!-- result -->

| tabela | linhas |
| --- | --- |
| fact_sales | 335 |
| fact_targets | 72 |
| fact_inventory | 96 |
| dim_date | 730 |
| dim_product | 8 |
| dim_account | 20 |
| dim_channel | 3 |

<p class="rows">7 linhas</p>

<!-- /result -->

**Como ler os blocos verdes "Resultado esperado".** O DAX só roda dentro do Power BI. Em cada aula do Módulo 3, as medidas importantes vêm com uma query SQL equivalente, executada de verdade nesta base; a tabela verde mostra o número que o seu visual deve exibir. A query fica recolhida embaixo, para você comparar a lógica do DAX com o SQL dos Módulos 1 e 2.

## Módulo 4: Python e os arquivos "do mundo real"

O Módulo 4 usa a mesma história da Lee Valley (os 18 meses do Módulo 2), mas agora como ela chega de verdade para um analista: um **export do ERP** em CSV europeu, um **Excel do CRM** com problemas, uma planilha de metas no formato largo, um banco SQLite e uma resposta de API em JSON. Limpar e cruzar esses arquivos é o próprio conteúdo das aulas 4.4 a 4.6.

### Como montar o ambiente Python (15 minutos, uma vez só)

Escolha **um** dos dois caminhos:

1. **Anaconda (mais simples):** instale o [Anaconda Distribution](https://www.anaconda.com/download). Ele já traz Python, pandas, NumPy, matplotlib, seaborn, openpyxl e o Jupyter. Abra o **Jupyter Lab** pelo Anaconda Navigator.
2. **Python + ambiente virtual (o padrão das empresas):** instale o Python 3.12 ou mais novo em [python.org](https://www.python.org/downloads/) (no Windows, marque *Add python.exe to PATH*) e o [VS Code](https://code.visualstudio.com/) com as extensões **Python** e **Jupyter**. Depois, no terminal, dentro da pasta do curso:

```bash
# cria um ambiente isolado para o projeto
python -m venv .venv
# ativa o ambiente (Windows). No Mac/Linux: source .venv/bin/activate
.venv\Scripts\activate
pip install pandas numpy matplotlib seaborn openpyxl pyarrow requests sqlalchemy pytest jupyter
```

Para conferir, rode num notebook:

```python
import pandas as pd, numpy as np
print(pd.__version__, np.__version__)
```

As aulas foram executadas com **pandas 3.1** e **NumPy 2.5**. Se o seu pandas for 2.x, quase tudo funciona igual; as diferenças que importam (texto como `str`, *Copy-on-Write* e os apelidos de frequência `"ME"`/`"MS"`) são explicadas nas aulas onde aparecem.

### Os arquivos

Baixe todos para **a mesma pasta** do seu notebook:

| Arquivo | O que é | Problemas de propósito (você vai corrigir) |
| --- | --- | --- |
| <a href="/cursos/data/data/m4/orders_erp.csv" download>orders_erp.csv</a> | Export do ERP: 342 linhas de pedidos, jan/2025 a jun/2026 | Separador `;`, vírgula decimal, datas dd/mm/aaaa, canal escrito de jeitos diferentes, 6 linhas duplicadas, 3 linhas sem quantidade, 1 pedido de uma conta que não existe no CRM |
| <a href="/cursos/data/data/m4/accounts_crm.xlsx" download>accounts_crm.xlsx</a> | Cadastro de contas do CRM (aba `Accounts`), 21 linhas | Espaços sobrando na cidade, segmento vazio, uma conta repetida com o segmento em minúsculas |
| <a href="/cursos/data/data/m4/products.csv" download>products.csv</a> | Os 8 produtos, com custo e preço de lista | Nenhum: arquivo limpo |
| <a href="/cursos/data/data/m4/targets_2026_wide.csv" download>targets_2026_wide.csv</a> | Metas de 2026 por canal, um mês por coluna (como a planilha do comercial) | Formato largo, para treinar o `melt` (aula 4.7) |
| <a href="/cursos/data/data/m4/lee_valley.sqlite" download>lee_valley.sqlite</a> | Banco SQLite com `orders`, `accounts` e `products` na versão oficial (335 linhas de pedidos) | Nenhum: é a "fonte da verdade" para reconciliar com o ERP (aulas 4.6 e 4.10) |
| <a href="/cursos/data/data/m4/fx_eur_gbp_sample.json" download>fx_eur_gbp_sample.json</a> | Taxas EUR→GBP fictícias, uma por mês, no formato de uma resposta de API | Nenhum (aula 4.10) |
| <a href="/cursos/data/data/m4/lv_cleaning.py" download>lv_cleaning.py</a> | As funções de limpeza que você constrói na aula 4.5 | Use a partir da aula 4.6: `from lv_cleaning import load_clean_data` |

Depois da limpeza (aula 4.5), a base do ERP fica com **333 linhas** e **€ 205.769,80** de receita. A base oficial do SQLite tem 335 linhas e € 209.035,80; a diferença é explicada linha a linha na reconciliação da aula 4.6.

**Como ler os resultados do Módulo 4.** Todo bloco de Python das aulas foi executado de verdade, em sequência, como num notebook: o que aparece embaixo de "Resultado" (tabelas, textos impressos e gráficos) é a saída real do código. Blocos marcados com **Erro esperado** mostram o erro que aquele código gera de propósito, para você reconhecer a mensagem quando ela aparecer no seu computador.

## Módulo 5: estatística, métricas e qualidade

O Módulo 5 continua na mesma pasta de trabalho do Módulo 4: as aulas usam os arquivos do Módulo 4 (o ERP, o CRM, os produtos e o `lv_cleaning.py`) **e** os arquivos novos abaixo. Baixe todos para a mesma pasta do notebook.

Instale também três pacotes de estatística e modelagem:

```bash
pip install scipy statsmodels scikit-learn
```

As aulas foram executadas com SciPy 1.18, statsmodels 0.15 e scikit-learn 1.10.

| Arquivo | O que é | Usado em |
| --- | --- | --- |
| <a href="/cursos/data/data/m5/online_customers.csv" download>online_customers.csv</a> | 2.351 clientes da loja online D2C (jan/2025 a jun/2026), com data de cadastro, canal de aquisição e país | 5.1, 5.3, 5.4, 5.5, 5.8 |
| <a href="/cursos/data/data/m5/online_orders.csv" download>online_orders.csv</a> | 5.519 pedidos desses clientes | 5.1 a 5.5, 5.8 |
| <a href="/cursos/data/data/m5/marketing_spend.csv" download>marketing_spend.csv</a> | Investimento mensal em aquisição por canal | 5.3, 5.4, 5.8 |
| <a href="/cursos/data/data/m5/checkout_ab_test.csv" download>checkout_ab_test.csv</a> | Teste A/B do novo checkout: 15.000 sessões em maio/2026 | 5.6 |
| <a href="/cursos/data/data/m5/forecast_2026.csv" download>forecast_2026.csv</a> | Plano de demanda de jan-jun/2026 em unidades, por produto e mês | 5.7 |
| <a href="/cursos/data/data/m5/payments_sample.csv" download>payments_sample.csv</a> | Um mês de transações com cartão (12.000), com score da regra antifraude e rótulo de fraude confirmada | 5.2, 5.3, 5.5, 5.10, 5.11 |
| <a href="/cursos/data/data/m5/finance_revenue_monthly.csv" download>finance_revenue_monthly.csv</a> | Receita líquida mensal segundo Finance, para reconciliar com o ERP | 5.11 |

A loja online D2C, o teste A/B e a base de pagamentos são dados **simulados** com regras realistas (sazonalidade, retenção que cai com o tempo, fraude rara e concentrada em alguns sinais), gerados por um script determinístico. Os números das aulas são a saída real do código sobre esses arquivos.

## Módulo 6: plataformas, projetos de portfólio e entrevistas

**Aulas 6.1 a 6.3** usam os mesmos arquivos do Módulo 4 (e o banco `curso` com o schema `bi`). A 6.1 grava arquivos Parquet: se o pandas reclamar, instale `pip install pyarrow`. O código de Microsoft Fabric, PySpark e Snowflake das aulas 6.2 e 6.3 é para colar nos ambientes de teste de cada plataforma e não roda no site.

**Projeto 1 (aulas 6.4 e 6.5)** usa o banco `curso` com o schema `bi` do Módulo 3 **mais** a tabela de forecast. Rode este script depois do `setup.sql`, do `setup_m2.sql` e do `setup_m3.sql`:

| Arquivo | O que é |
| --- | --- |
| <a href="/cursos/data/data/setup_p1.sql" download>setup_p1.sql</a> | Cria `bi.fact_forecast`: plano de demanda de jan-jun/2026 por produto e mês (48 linhas, 16.270 unidades) |

A aula 6.5 também usa `lee_valley.sqlite` e `targets_2026_wide.csv`, do Módulo 4, para gerar os gráficos do README.

**Projeto 2 (aulas 6.6 e 6.7)** usa uma base nova, maior que a do Módulo 5. Baixe os três arquivos para a mesma pasta do notebook:

| Arquivo | O que é |
| --- | --- |
| <a href="/cursos/data/data/m6/p2_transactions.csv" download>p2_transactions.csv</a> | Export bruto de 41.167 transações com cartão da *Liffey Pay* (abr-jun/2026, horário em UTC), com duplicadas, valores faltando, estornos e libras, além do score do fornecedor e do rótulo de fraude |
| <a href="/cursos/data/data/m6/p2_customers.csv" download>p2_customers.csv</a> | 4.000 clientes, com país de residência e data de cadastro |
| <a href="/cursos/data/data/m6/p2_pipeline.py" download>p2_pipeline.py</a> | As funções do pipeline (carga, features sem vazamento, regras e scorecard), usadas na aula 6.7 |

A *Liffey Pay* é fictícia, e os dados são **simulados** por um script determinístico, com três padrões de fraude (invasão de conta, teste de cartão e, só em junho, fraude com gift cards). Para replicar o método em dados públicos maiores, a aula 6.7 mostra como adaptar o pipeline ao **PaySim**, um dataset sintético de cerca de 6,3 milhões de transações disponível no Kaggle.
