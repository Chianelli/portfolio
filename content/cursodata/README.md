# /cursodata: fontes do curso

As aulas são escritas em Markdown (`m1/1-01.md` ...). A página em `public/cursodata/` é estática, como `/cursoingles`.

- `m1/*.md`: aulas do Módulo 1 e `base.md` (Base de treino, incluindo as tabelas dos Módulos 2 e 3).
- `m2/*.md`: aulas do Módulo 2. Base: `public/cursodata/data/setup_m2.sql`, gerada por `tools/cursodata/gen_m2.py` (determinística).
- `m3/*.md`: aulas do Módulo 3 (Power BI e DAX). Base: `public/cursodata/data/setup_m3.sql` (schema `bi`, rodar depois do `setup.sql` e do `setup_m2.sql`) e os CSVs em `public/cursodata/data/m3/`, exportados desse schema.
- `m4/*.md`: aulas do Módulo 4 (Python e pandas). Arquivos em `public/cursodata/data/m4/` (export do ERP, Excel do CRM, SQLite, JSON e `lv_cleaning.py`), gerados por `tools/cursodata/gen_m4.py` (determinístico) a partir de `orders`, `accounts` e `products` do Módulo 2 exportados em CSV (`orders_src.csv`, `accounts_src.csv`, `products_src.csv`). Gráficos em `public/cursodata/img/m4/`.
- `m5/*.md`: aulas do Módulo 5 (estatística, métricas, qualidade). Arquivos novos em `public/cursodata/data/m5/`, gerados por `tools/cursodata/gen_m5.py` (determinístico) a partir dos arquivos do Módulo 4; as aulas usam os arquivos de `data/m4` e `data/m5` na mesma pasta. Gráficos em `public/cursodata/img/m5/`.
- `m6/*.md`: aulas do Módulo 6 (plataformas, os 2 projetos de portfólio e entrevistas). O Projeto 1 usa o schema `bi` mais `public/cursodata/data/setup_p1.sql` (tabela `bi.fact_forecast`). O Projeto 2 usa `public/cursodata/data/m6/` (`p2_transactions.csv`, `p2_customers.csv`, gerados por `tools/cursodata/gen_m6.py`, determinístico, e `p2_pipeline.py`). As aulas de Python do módulo usam `data/m4`, `data/m5` e `data/m6` na mesma pasta. Gráficos em `public/cursodata/img/m6/`.
- `public/cursodata/data/course.js`: grade dos 6 módulos e diagnóstico.
- `public/cursodata/data/m1.js`, `m2.js`, `m3.js`: gerados. Não edite à mão.
- `public/cursodata/data/setup.sql`: base de treino PostgreSQL.

Regerar depois de editar uma aula (precisa de `npm i marked` numa pasta qualquer com o script):

```bash
node tools/cursodata/fill-results.mjs content/cursodata/m1   # opcional: roda cada bloco SQL num PostgreSQL local e grava o resultado real
node tools/cursodata/build.mjs content/cursodata/m1 public/cursodata/data/m1.js m1
node tools/cursodata/build.mjs content/cursodata/m2 public/cursodata/data/m2.js m2
node tools/cursodata/build.mjs content/cursodata/m3 public/cursodata/data/m3.js m3
node tools/cursodata/build.mjs content/cursodata/m4 public/cursodata/data/m4.js m4
node tools/cursodata/build.mjs content/cursodata/m5 public/cursodata/data/m5.js m5
node tools/cursodata/build.mjs content/cursodata/m6 public/cursodata/data/m6.js m6
```

Blocos ```` ```sql norun ```` não são executados (erros didáticos, T-SQL).

DAX não roda fora do Power BI. No Módulo 3, um bloco ```` ```dax ```` é seguido de um bloco ```` ```sql check ```` com a query PostgreSQL equivalente: o `fill-results` executa a query e grava o resultado, e o `build` mostra esse resultado como "Resultado esperado" com a query recolhida embaixo.

Python (Módulo 4) roda de verdade com `tools/cursodata/fill-python.py`, que executa os blocos ```` ```python ```` de cada aula em sequência, como um notebook (um namespace por aula, numa cópia temporária da pasta de dados), e grava a saída: tabelas, texto impresso e gráficos em PNG. Precisa de pandas, NumPy, matplotlib, seaborn, openpyxl, pyarrow, requests, SQLAlchemy e pytest; o Módulo 5 também usa SciPy, statsmodels e scikit-learn.

```bash
python tools/cursodata/fill-python.py content/cursodata/m4 public/cursodata/data/m4 public/cursodata/img/m4 /cursodata/img/m4
# Módulo 5: junte data/m4 e data/m5 numa pasta antes (ex.: /tmp/m5data)
python tools/cursodata/fill-python.py content/cursodata/m5 /tmp/m5data public/cursodata/img/m5 /cursodata/img/m5
# Módulo 6: data/m4 + data/m5 + data/m6 numa pasta (ex.: /tmp/m6data); o banco curso precisa do setup_p1.sql
node tools/cursodata/fill-results.mjs content/cursodata/m6
python tools/cursodata/fill-python.py content/cursodata/m6 /tmp/m6data public/cursodata/img/m6 /cursodata/img/m6
```

Aulas mistas (SQL e Python na mesma aula, como no Módulo 6) passam pelos dois scripts: cada um só mexe nos resultados da sua linguagem.

Blocos ```` ```python norun ```` não são executados (conexões com bancos reais e APIs externas). Blocos ```` ```python error ```` devem levantar uma exceção, que aparece como "Erro esperado".
