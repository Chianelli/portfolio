# /cursodata: fontes do curso

As aulas são escritas em Markdown (`m1/1-01.md` ...). A página em `public/cursodata/` é estática, como `/cursoingles`.

- `m1/*.md`: aulas do Módulo 1 e `base.md` (Base de treino, incluindo as tabelas do Módulo 2).
- `m2/*.md`: aulas do Módulo 2. Base: `public/cursodata/data/setup_m2.sql`, gerada por `tools/cursodata/gen_m2.py` (determinística).
- `public/cursodata/data/course.js`: grade dos 6 módulos e diagnóstico.
- `public/cursodata/data/m1.js`: gerado. Não edite à mão.
- `public/cursodata/data/setup.sql`: base de treino PostgreSQL.

Regerar depois de editar uma aula (precisa de `npm i marked` numa pasta qualquer com o script):

```bash
node tools/cursodata/fill-results.mjs content/cursodata/m1   # opcional: roda cada bloco SQL num PostgreSQL local e grava o resultado real
node tools/cursodata/build.mjs content/cursodata/m1 public/cursodata/data/m1.js m1
node tools/cursodata/build.mjs content/cursodata/m2 public/cursodata/data/m2.js m2
```

Blocos ```` ```sql norun ```` não são executados (erros didáticos, T-SQL).
