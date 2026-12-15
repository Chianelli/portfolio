/* /cursodata: estrutura do curso (módulos, roadmap de aulas e projetos).
   Mesmo padrão de /cursos/ingles/data/course.js: o conteúdo de cada módulo fica em
   data/<moduleId>.js e se registra em window.COURSE_CONTENT[moduleId] = { lessons: [...] }.

   Formato proposto de uma aula (data/m1.js, m2.js, ...):
   {
     id: "1.1", title, minutes: 30,
     goal:      "🎯 Objetivo técnico e onde isso aparece na Irlanda (html)",
     concept:   "🧠 Conceito passo a passo, com paralelos Excel/Power Query (html)",
     code:      [{ lang: "sql" | "dax" | "python" | "m", src: "...", notes: ["linha 1: ...", ...] }],
     interview: { vocab: [["termo EN", "explicação PT"], ...], tip: "frase-modelo em inglês" },
     challenge: { prompt: "...", tables: [{ name, columns: [...], rows: [[...], ...] }], lang: "sql" },
     solution:  { src: "...", explain: "..." }   // renderizado como gabarito oculto (toggle)
   } */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};

window.COURSE = {
  title: "Data & BI Analyst Ireland",
  intro: "Curso prático para conquistar uma vaga de Data Analyst / BI Analyst (pleno ou sênior) em Cork ou Dublin. Sessões de 25 a 35 minutos, com teoria, exemplos de negócio, bateria de treino e gabarito comentado.",
  diagnosis: [
    { skill: "SQL", market: "11/15 vagas (73%)", now: "Iniciante", target: "Avançado: CTEs, window functions, cases", gap: "Crítico", modules: "M1, M2" },
    { skill: "Power BI + DAX + Power Query", market: "Power BI 6/15 · DAX 3/15 · PQ 2/15", now: "Power BI intermediário, Power Query forte, DAX básico", target: "Modelo semântico, DAX com contexto e time intelligence, Service e RLS", gap: "Alto", modules: "M3" },
    { skill: "Modelagem e qualidade de dados", market: "~8/15 (53%)", now: "Prática de KPIs e conciliação no negócio", target: "Grão, star schema, reconciliação e governança formal", gap: "Médio", modules: "M1, M3, M5" },
    { skill: "Python (pandas)", market: "7/15 (47%)", now: "Sintaxe básica", target: "pandas para limpar, cruzar, analisar e automatizar", gap: "Alto", modules: "M4" },
    { skill: "Estatística aplicada", market: "Google, Meta, Stripe, TEKsystems", now: "Forecast e KPIs na prática", target: "Inferência, regressão, A/B, precision/recall", gap: "Médio", modules: "M5" },
    { skill: "Fabric, pipelines, Git", market: "ETL 3/15 · Fabric 2/15", now: "Sem experiência", target: "Explicar a arquitetura e usar Fabric em nível inicial", gap: "Médio", modules: "M4, M6" },
    { skill: "Excel avançado e domínio comercial", market: "Excel 3/15 · stakeholders ~13/15", now: "Forte (10 anos de S&OP e inteligência comercial)", target: "Manter e traduzir para o inglês", gap: "Diferencial", modules: "Inglês técnico em todas as aulas" }
  ],
  levels: [
    {
      id: "m1", name: "Módulo 1", title: "SQL do zero: fundamentos",
      desc: "Ler e consultar bancos relacionais: filtros, agregações, JOINs e reconciliação de totais. PostgreSQL, com notas de T-SQL.",
      roadmap: [
        "1.1 Banco relacional e o primeiro SELECT (FROM, aliases, DISTINCT, LIMIT)",
        "1.2 Filtrando linhas com WHERE (AND/OR, IN, BETWEEN, LIKE, IS NULL)",
        "1.3 ORDER BY, colunas calculadas e CASE WHEN",
        "1.4 Agregações: COUNT, SUM, AVG e GROUP BY",
        "1.5 HAVING e a ordem lógica de execução de uma query",
        "1.6 INNER JOIN e LEFT JOIN",
        "1.7 FULL e SELF JOIN, fan-out e reconciliação de totais",
        "1.8 NULLs, COALESCE, CAST, datas e divisão segura",
        "1.9 Tipos de dados, chaves, CREATE TABLE e alteração de dados",
        "1.10 Checkpoint: mini-case comercial em SQL"
      ]
    },
    {
      id: "m2", name: "Módulo 2", title: "SQL avançado e live coding",
      desc: "Subqueries, CTEs e window functions aplicadas aos cases mais cobrados: ranking, MoM/YoY, médias móveis, cohort e Pareto.",
      roadmap: [
        "2.1 Subqueries (WHERE, FROM, correlacionadas) e EXISTS",
        "2.2 CTEs (WITH): queries em etapas legíveis",
        "2.3 UNION, UNION ALL, INTERSECT e EXCEPT",
        "2.4 Window functions I: ROW_NUMBER, RANK, DENSE_RANK e top N por grupo",
        "2.5 Window functions II: LAG/LEAD, crescimento MoM e YoY",
        "2.6 Window functions III: acumulados e médias móveis (ROWS BETWEEN)",
        "2.7 Deduplicação e último registro por cliente",
        "2.8 Cohort e retenção em SQL",
        "2.9 ABC/Pareto e participação percentual",
        "2.10 Performance: índices, EXPLAIN, filtros sargáveis, views e T-SQL",
        "2.11 Mock de live coding em inglês (3 perguntas cronometradas)"
      ]
    },
    {
      id: "m3", name: "Módulo 3", title: "Modelagem dimensional, Power BI e DAX",
      desc: "Star schema, DAX do zero ao time intelligence, Power BI Service e validação de números contra o SQL.",
      roadmap: [
        "3.1 Grão, fato e dimensão: desenhando um star schema",
        "3.2 Tabela calendário e relacionamentos (1:N, direção, ativo/inativo)",
        "3.3 Medidas x colunas calculadas: SUM, COUNTROWS, DISTINCTCOUNT, DIVIDE, VAR",
        "3.4 Contexto de linha x contexto de filtro",
        "3.5 CALCULATE: o SOMASES do DAX",
        "3.6 FILTER, ALL, REMOVEFILTERS, ALLEXCEPT, ALLSELECTED (% do total)",
        "3.7 Iteradores: SUMX, AVERAGEX, RANKX e TOPN",
        "3.8 Time intelligence I: YTD, MTD, SAMEPERIODLASTYEAR e YoY %",
        "3.9 Time intelligence II: DATEADD, DATESINPERIOD, média móvel, meta x realizado e estoque",
        "3.10 Transição de contexto, USERELATIONSHIP, SELECTEDVALUE e SWITCH",
        "3.11 Power Query avançado: query folding, parâmetros e funções",
        "3.12 Power BI Service: workspaces, refresh, gateway, RLS e incremental refresh",
        "3.13 Performance e validação: Performance Analyzer, DAX Studio, totais errados"
      ]
    },
    {
      id: "m4", name: "Módulo 4", title: "Python, NumPy e pandas para análise",
      desc: "Do Python essencial ao pandas: limpeza, cruzamento, séries temporais, EDA, automação e código reproduzível.",
      roadmap: [
        "4.1 Python essencial para dados: tipos, listas e dicionários",
        "4.2 Loops, comprehensions e funções aplicadas a dados",
        "4.3 NumPy essencial: arrays, vetorização, np.where e NaN",
        "4.4 pandas I: DataFrame, read_csv/read_excel, info, describe, loc/iloc",
        "4.5 pandas II: limpeza (tipos, datas, nulos, duplicados, .str, formatos europeus)",
        "4.6 pandas III: merge, concat e validação de chaves",
        "4.7 pandas IV: groupby, agg, transform, pivot_table e melt",
        "4.8 Séries temporais: resample, shift, rolling e rank",
        "4.9 EDA e visualização com matplotlib e seaborn",
        "4.10 Automação: read_sql, APIs com requests, exportar Excel/Parquet",
        "4.11 Código reproduzível: funções, assert, pytest básico e Git/GitHub"
      ]
    },
    {
      id: "m5", name: "Módulo 5", title: "Estatística aplicada, métricas e qualidade de dados",
      desc: "Estatística para decisões, métricas comerciais e de cliente, forecast accuracy, fraude e governança de dados.",
      roadmap: [
        "5.1 Estatística descritiva: centro, dispersão e percentis",
        "5.2 Distribuições e outliers (IQR e z-score)",
        "5.3 Correlação x causalidade",
        "5.4 Regressão linear aplicada (preço x volume)",
        "5.5 Inferência: intervalos, hipóteses, p-valor, teste t e qui-quadrado",
        "5.6 A/B testing: desenho, tamanho de amostra e armadilhas",
        "5.7 Forecast accuracy: MAE, RMSE, MAPE/WAPE e bias",
        "5.8 Métricas de cliente: churn, retenção, cohort, LTV e CAC",
        "5.9 Price-volume-mix e Pareto",
        "5.10 Fraude e anomalias: precision, recall, F1 e falsos positivos",
        "5.11 Data quality, reconciliação e governança (GDPR, lineage, dicionário de KPIs)"
      ]
    },
    {
      id: "m6", name: "Módulo 6", title: "Plataformas modernas, portfólio e entrevistas",
      desc: "Fabric e arquitetura moderna, dois projetos de portfólio e preparação para o processo seletivo irlandês.",
      roadmap: [
        "6.1 Arquitetura moderna: ETL/ELT, OLTP/OLAP, lakehouse e medallion",
        "6.2 Microsoft Fabric na prática: Lakehouse, Dataflows Gen2 e Direct Lake",
        "6.3 Panorama: Databricks/PySpark, Snowflake e Tableau",
        "6.4 Projeto 1: S&OP Commercial Performance (dados e SQL)",
        "6.5 Projeto 1: modelo, DAX e dashboard executivo",
        "6.6 Projeto 2: Payment Anomaly & Risk Analytics (pandas e estatística)",
        "6.7 Projeto 2: validação, conclusões e write-up",
        "6.8 Posicionamento: CV irlandês, LinkedIn e tradução do S&OP",
        "6.9 Histórias STAR e behavioural interview",
        "6.10 Simulado final: live coding, business case e filtro CSEP"
      ]
    }
  ],
  projects: [
    {
      id: "p1", module: "m6", title: "S&OP Commercial Performance",
      stack: ["SQL", "Power BI", "DAX"], target: "Cork: supply chain, pharma, commercial/finance",
      summary: "Star schema de vendas, metas e forecast; forecast accuracy (MAPE/WAPE, bias), meta x realizado, YoY e price-volume-mix num dashboard executivo de uma página."
    },
    {
      id: "p2", module: "m6", title: "Payment Anomaly & Risk Analytics",
      stack: ["Python", "pandas", "Estatística"], target: "Dublin: bancos, fintech, fraud/risk",
      summary: "Pipeline reproduzível em pandas sobre 41 mil transações simuladas (replicável no PaySim): limpeza, features sem vazamento, regras explicáveis, validação fora do tempo, precision/recall com intervalo de confiança e write-up em inglês."
    }
  ]
};
