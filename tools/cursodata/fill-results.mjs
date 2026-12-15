// Runs every ```sql block of each lesson (in order, in a fresh copy of the base DB)
// and writes the real output under blocks followed by <!-- result -->.
// Blocks fenced as ```sql norun are skipped. Usage: node fill-results.mjs <dir-with-md>
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const dir = process.argv[2];
const files = fs.readdirSync(dir).filter(f => /^\d-\d\d\.md$/.test(f)).sort();
let failures = 0;
const pg = (args, input) => execFileSync("su", ["postgres", "-c", args], { input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });

function toTable(csv) {
  // parse psql --csv output
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i];
    if (q) { if (c === '"' && csv[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  if (!rows.length) return "";
  const [h, ...b] = rows;
  if (h.length === 1 && h[0] === "QUERY PLAN") return "```text\n" + b.map(r => r[0]).join("\n") + "\n```";
  const cell = v => v.replace(/\|/g, "\\|");
  const out = ["| " + h.join(" | ") + " |", "|" + h.map(() => " --- ").join("|") + "|"];
  b.forEach(r => out.push("| " + r.map(cell).join(" | ") + " |"));
  return out.join("\n") + "\n\n" + `<p class="rows">${b.length} ${b.length === 1 ? "linha" : "linhas"}</p>`;
}

for (const f of files) {
  const db = "t_" + f.replace(/\W/g, "_");
  pg(`dropdb --if-exists ${db} && createdb -T curso ${db}`);
  let md = fs.readFileSync(path.join(dir, f), "utf8");
  // strip old results
  // only results of SQL blocks (Python results in mixed lessons belong to fill-python.py)
  md = md.replace(/(```sql[^\n]*\n(?:(?!```)[\s\S])*?```\n\n?<!-- result -->)(?:(?!<!-- result -->)[\s\S])*?<!-- \/result -->/g, "$1");
  const re = /```sql([^\n]*)\n([\s\S]*?)```(\n\n?<!-- result -->)?/g;
  let out = "", last = 0, m, n = 0;
  while ((m = re.exec(md))) {
    out += md.slice(last, m.index); last = re.lastIndex;
    const flags = m[1].trim(); const sql = m[2]; n++;
    if (flags.includes("norun")) { out += m[0]; continue; }
    let res = "";
    try {
      // NULL shown as empty -> we print NULL; use --csv with explicit null marker
      res = pg(`psql -X -q -v ON_ERROR_STOP=1 --csv -P null='␀' -d ${db}`, sql);
    } catch (e) {
      failures++;
      console.error(`FAIL ${f} block ${n}:\n${sql}\n${e.stderr}`);
      out += m[0]; continue;
    }
    if (m[3]) {
      const lastSet = res.trim().split(/\n(?=[^\n]*\n?$)/); // not used
      const tbl = toTable(res.replace(/␀/g, "")).replace(/\| (?=\|)/g, "| ");
      const fixed = toTable(res).replace(/␀/g, "NULL");
      out += "```sql" + (m[1]) + "\n" + sql + "```\n\n<!-- result -->\n\n" + fixed + "\n\n<!-- /result -->";
    } else out += m[0];
  }
  out += md.slice(last);
  fs.writeFileSync(path.join(dir, f), out);
  console.log(`ok ${f}: ${n} blocks`);
  pg(`dropdb ${db}`);
}
if (failures) { console.error(`${failures} failing block(s)`); process.exit(1); }
