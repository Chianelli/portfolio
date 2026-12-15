// Builds /cursos/data/data/m1.js from the lesson markdown files.
// Usage: node build.mjs <lessonsDir> <outFile> <moduleId>
import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

const [dir, outFile, moduleId] = process.argv.slice(2);
const marked = new Marked({ gfm: true });

function prep(md) {
  return md
    // DAX lessons: a ```sql check block reproduces the DAX result in PostgreSQL. Show the result as
    // "expected result" and tuck the SQL into a collapsible box under it.
    .replace(/```sql check\n([\s\S]*?)```\s*<!-- result -->([\s\S]*?)<!-- \/result -->/g,
      (_, sql, res) => `<div class="result expected"><div class="result-h">Resultado esperado no visual (conferido com SQL)</div>\n\n${res.trim()}\n\n<details class="check"><summary>Ver a query SQL de conferência</summary>\n\n\`\`\`sql\n${sql}\`\`\`\n\n</details>\n\n</div>`)
    // Python lessons: a ```python error block shows the exception it raises, rendered as an "expected error".
    .replace(/```python error\n([\s\S]*?)```\s*<!-- result -->\s*/g,
      (_, code) => `\`\`\`python\n${code}\`\`\`\n\n<div class="result error"><div class="result-h">Erro esperado</div>\n\n`)
    .replace(/<!-- result -->\s*/g, '<div class="result"><div class="result-h">Resultado</div>\n\n')
    .replace(/\s*<!-- \/result -->/g, "\n\n</div>")
    .replace(/```sql norun/g, "```sql")
    .replace(/```python (?:norun|error)/g, "```python");
}
function post(html) {
  return html
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<li>\[ \] /g, '<li class="task"><input type="checkbox" disabled> ')
    .replace(/<input disabled="" type="checkbox">/g, '<input type="checkbox" class="selfcheck">');
}

const files = fs.readdirSync(dir).filter(f => /^\d-\d\d\.md$/.test(f)).sort();
const lessons = files.map(f => {
  const md = fs.readFileSync(path.join(dir, f), "utf8");
  const m = md.match(/^# (\d+\.\d+) (.+)$/m);
  const body = md.replace(/^# .+\n/, "");
  const meta = (body.match(/^> (⏱.+)$/m) || [])[1] || "";
  const exercises = (body.match(/<details class="gabarito">/g) || []).length;
  return { id: m[1], title: m[2].trim(), meta: marked.parseInline(meta), exercises, html: post(marked.parse(prep(body.replace(/^> ⏱.+\n/m, "")))) };
});

let base = null;
const basePath = path.join(dir, "base.md");
if (fs.existsSync(basePath)) base = post(marked.parse(prep(fs.readFileSync(basePath, "utf8").replace(/^# .+\n/, ""))));

const js = `/* Gerado por tools/build.mjs a partir dos arquivos .md do módulo. Edite os .md, não este arquivo. */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};
window.COURSE_CONTENT[${JSON.stringify(moduleId)}] = ${JSON.stringify({ base, lessons }, null, 0)};
`;
fs.writeFileSync(outFile, js);
console.log(`wrote ${outFile}: ${lessons.length} lessons, ${lessons.reduce((a, l) => a + l.exercises, 0)} exercises, ${(js.length / 1024).toFixed(0)} KB`);
