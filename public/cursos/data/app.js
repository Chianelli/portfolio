/* /cursodata: renderiza o curso a partir de window.COURSE (estrutura) e
   window.COURSE_CONTENT[moduleId] (aulas geradas a partir de Markdown). */
(function () {
  "use strict";
  // login partilhado (/cursos): sem sessão, volta para a tela de login
  if (window.CURSOS && !CURSOS.requireLogin()) return;
  var C = window.COURSE, CONTENT = window.COURSE_CONTENT || {};
  var app = document.getElementById("app");
  // cada conta tem a sua cópia local; a do Luan mantém a chave original (progresso que já existia)
  var ACCOUNT = window.CURSOS ? CURSOS.user() : null;
  var KEY = "cursodata.progress.v1" + (ACCOUNT && ACCOUNT !== "luan" ? "-" + ACCOUNT : "");

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { done: {} }; } catch (e) { return { done: {} }; } }
  var S = load();
  var SYNC = null;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (SYNC) SYNC.save(); }
  // aula desmarcada guarda a hora em S.undone: na mescla com a nuvem, vale a ação mais recente
  function normalize(m) {
    m.done = m.done || {}; m.undone = m.undone || {};
    for (var k in m.undone) if (m.done[k] && m.done[k] <= m.undone[k]) delete m.done[k];
    return m;
  }

  function mod(id) { return C.levels.filter(function (m) { return m.id === id; })[0]; }
  function lessonsOf(m) { return (CONTENT[m.id] && CONTENT[m.id].lessons) || []; }
  function lessonTitle(m, i) { return m.roadmap[i].replace(/^\d+\.\d+\s+/, ""); }
  function lessonId(m, i) { return m.roadmap[i].match(/^(\d+\.\d+)/)[1]; }
  function findLesson(id) {
    for (var k = 0; k < C.levels.length; k++) {
      var ls = lessonsOf(C.levels[k]);
      for (var j = 0; j < ls.length; j++) if (ls[j].id === id) return { m: C.levels[k], l: ls[j], i: j, all: ls };
    }
    return null;
  }
  function modProgress(m) {
    var n = m.roadmap.length, d = 0;
    m.roadmap.forEach(function (_, i) { if (S.done[lessonId(m, i)]) d++; });
    return { n: n, d: d };
  }

  /* ---------- SQL highlighter (tokens: comment, string, number, keyword, function) ---------- */
  var KW = "SELECT FROM WHERE AND OR NOT IN IS NULL AS ON JOIN INNER LEFT RIGHT FULL OUTER CROSS GROUP BY HAVING ORDER ASC DESC LIMIT TOP DISTINCT CASE WHEN THEN ELSE END BETWEEN LIKE ILIKE CREATE TABLE ALTER ADD COLUMN DROP INSERT INTO VALUES UPDATE SET DELETE BEGIN COMMIT ROLLBACK PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT CONSTRAINT INTEGER INT BIGINT NUMERIC DECIMAL VARCHAR CHAR TEXT DATE TIMESTAMP BOOLEAN NULLS FIRST LAST WITH UNION ALL EXCEPT INTERSECT EXISTS IF CASCADE INTERVAL QUARTER YEAR MONTH FOR EXPLAIN ANALYZE VIEW SCHEMA MATERIALIZED REFRESH INDEX RECURSIVE OVER PARTITION ROWS RANGE PRECEDING FOLLOWING CURRENT ROW UNBOUNDED FILTER".split(" ");
  var FN = "COUNT SUM AVG MIN MAX ROUND COALESCE NULLIF CAST ABS TRIM UPPER LOWER INITCAP LENGTH LEN REPLACE SUBSTRING SPLIT_PART CONCAT DATE_TRUNC EXTRACT TO_CHAR TO_DATE CURRENT_DATE CURRENT_TIMESTAMP GETDATE DATEADD DATEDIFF DATEPART DATETRUNC ISNULL FORMAT CONVERT ROW_NUMBER RANK DENSE_RANK LAG LEAD GENERATE_SERIES STRING_AGG".split(" ");
  var KWS = {}, FNS = {};
  KW.forEach(function (k) { KWS[k] = 1; }); FN.forEach(function (k) { FNS[k] = 1; });
  function highlightSQL(src) {
    var re = /(--[^\n]*)|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([\s\S])/g, out = "", m;
    while ((m = re.exec(src))) {
      if (m[1]) out += '<span class="tok-c">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tok-s">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tok-n">' + m[3] + "</span>";
      else if (m[4]) {
        var up = m[4].toUpperCase();
        if (FNS[up]) out += '<span class="tok-f">' + esc(m[4]) + "</span>";
        else if (KWS[up]) out += '<span class="tok-k">' + esc(m[4]) + "</span>";
        else out += esc(m[4]);
      } else out += esc(m[5]);
    }
    return out;
  }
  /* ---------- DAX / M highlighter: comments, strings, [Columns], 'Tables', numbers, functions ---------- */
  var DAXFN = "SUM SUMX AVERAGE AVERAGEX MIN MINX MAX MAXX COUNT COUNTA COUNTX COUNTROWS COUNTBLANK DISTINCTCOUNT DIVIDE CALCULATE CALCULATETABLE FILTER ALL ALLEXCEPT ALLSELECTED ALLNOBLANKROW REMOVEFILTERS KEEPFILTERS VALUES DISTINCT RELATED RELATEDTABLE USERELATIONSHIP CROSSFILTER TREATAS RANKX TOPN SELECTEDVALUE HASONEVALUE ISFILTERED ISINSCOPE ISBLANK BLANK IF SWITCH TRUE FALSE AND OR NOT IN TOTALYTD TOTALMTD TOTALQTD DATESYTD DATESMTD DATESQTD SAMEPERIODLASTYEAR DATEADD DATESINPERIOD DATESBETWEEN PARALLELPERIOD PREVIOUSMONTH PREVIOUSYEAR ENDOFMONTH STARTOFMONTH LASTDATE FIRSTDATE LASTNONBLANK CALENDAR CALENDARAUTO ADDCOLUMNS SUMMARIZE SUMMARIZECOLUMNS SELECTCOLUMNS GENERATESERIES DATE YEAR MONTH DAY QUARTER WEEKDAY FORMAT EOMONTH TODAY ROUND INT ABS CONCATENATEX COALESCE MAXX RETURN VAR DEFINE EVALUATE MEASURE ORDER BY ASC DESC USERPRINCIPALNAME USERNAME LOOKUPVALUE EARLIER CONTAINSSTRING let in each Table Text Date Number List Record Value type".split(" ");
  var DAXS = {}; DAXFN.forEach(function (k) { DAXS[k.toUpperCase()] = 1; });
  function highlightDAX(src) {
    var re = /(\/\/[^\n]*|--[^\n]*)|("(?:[^"]|"")*")|(\[[^\]\n]*\])|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_.]*)|([\s\S])/g, out = "", m;
    while ((m = re.exec(src))) {
      if (m[1]) out += '<span class="tok-c">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tok-s">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tok-col">' + esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="tok-t">' + esc(m[4]) + "</span>";
      else if (m[5]) out += '<span class="tok-n">' + m[5] + "</span>";
      else if (m[6]) out += DAXS[m[6].toUpperCase()] ? '<span class="tok-f">' + esc(m[6]) + "</span>" : esc(m[6]);
      else out += esc(m[7]);
    }
    return out;
  }
  /* ---------- Python highlighter: comments, strings (incl. triple-quoted and f-strings), numbers, keywords, builtins ---------- */
  var PYKW = "False None True and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield".split(" ");
  var PYFN = "print len range sum min max sorted round int float str bool list dict set tuple type isinstance enumerate zip open abs any all map filter".split(" ");
  var PYKWS = {}, PYFNS = {};
  PYKW.forEach(function (k) { PYKWS[k] = 1; }); PYFN.forEach(function (k) { PYFNS[k] = 1; });
  function highlightPython(src) {
    var re = /(#[^\n]*)|([rRbBfF]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'))|(@[A-Za-z_][\w.]*)|(\b\d+(?:_\d+)*(?:\.\d+)?(?:e-?\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g, out = "", m;
    while ((m = re.exec(src))) {
      if (m[1]) out += '<span class="tok-c">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tok-s">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tok-t">' + esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="tok-n">' + m[4] + "</span>";
      else if (m[5]) out += PYKWS[m[5]] ? '<span class="tok-k">' + m[5] + "</span>" : PYFNS[m[5]] ? '<span class="tok-f">' + m[5] + "</span>" : esc(m[5]);
      else out += esc(m[6]);
    }
    return out;
  }
  function enhanceCode(root) {
    Array.prototype.forEach.call(root.querySelectorAll("pre > code"), function (code) {
      var lang = (code.className.match(/language-(\w+)/) || [])[1] || "";
      var raw = code.textContent;
      if (lang === "sql") code.innerHTML = highlightSQL(raw);
      else if (lang === "dax" || lang === "m") code.innerHTML = highlightDAX(raw);
      else if (lang === "python") code.innerHTML = highlightPython(raw);
      var pre = code.parentNode;
      if (lang && lang !== "text") { var t = document.createElement("span"); t.className = "lang-tag"; t.textContent = lang; pre.appendChild(t); }
      var b = document.createElement("button"); b.className = "copy"; b.type = "button"; b.textContent = "Copiar";
      b.addEventListener("click", function () {
        var done = function () { b.textContent = "Copiado ✓"; setTimeout(function () { b.textContent = "Copiar"; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(raw).then(done, function () {}); else done();
      });
      pre.appendChild(b);
    });
  }

  /* ---------- views ---------- */
  function home() {
    var diag = C.diagnosis.map(function (d) {
      var cls = d.gap === "Crítico" ? "bad" : d.gap === "Alto" ? "warn" : d.gap === "Diferencial" ? "ok" : "";
      return "<tr><td><b>" + esc(d.skill) + "</b></td><td>" + esc(d.market) + "</td><td>" + esc(d.now) + "</td><td>" + esc(d.target) +
        '</td><td><span class="pill ' + cls + '">' + esc(d.gap) + "</span></td><td>" + esc(d.modules) + "</td></tr>";
    }).join("");
    var mods = C.levels.map(function (m) {
      var p = modProgress(m), ready = lessonsOf(m).length > 0;
      return '<a class="card mod" style="display:block;text-decoration:none;color:inherit" href="#/m/' + m.id + '">' +
        '<div class="spread"><h2>' + esc(m.name) + ": " + esc(m.title) + "</h2>" +
        (ready ? '<span class="pill">' + p.d + "/" + p.n + " aulas</span>" : '<span class="pill lock">Em breve</span>') + "</div>" +
        '<p class="muted small" style="margin:.3em 0 .6em">' + esc(m.desc) + "</p>" +
        '<div class="bar"><i style="width:' + Math.round(100 * p.d / p.n) + '%"></i></div></a>';
    }).join("");
    app.innerHTML =
      '<div class="card hl"><h1>' + esc(C.title) + "</h1><p>" + esc(C.intro) + "</p>" +
      '<div class="row"><a class="btn" href="#/l/' + nextLesson() + '">Continuar estudando</a><a class="btn ghost" href="#/base">Montar o ambiente SQL</a></div></div>' +
      '<div class="card"><h2 style="margin-top:0">Diagnóstico: mercado de Cork e Dublin x perfil atual</h2>' +
      '<p class="small muted">Frequência = menções explícitas numa amostra de 15 vagas de Data/BI/Commercial Analyst (dez/2026).</p>' +
      '<div class="table-wrap"><table class="diag"><tr><th>Competência</th><th>No mercado</th><th>Hoje</th><th>Meta</th><th>Gap</th><th>Onde</th></tr>' + diag + "</table></div></div>" +
      "<h2>Os 6 módulos</h2>" + mods;
  }
  function nextLesson() {
    for (var k = 0; k < C.levels.length; k++) {
      var ls = lessonsOf(C.levels[k]);
      for (var j = 0; j < ls.length; j++) if (!S.done[ls[j].id]) return ls[j].id;
    }
    return "1.1";
  }
  function moduleView(id) {
    var m = mod(id); if (!m) return home();
    var ready = lessonsOf(m);
    var tabs = C.levels.map(function (x) { return '<a class="btn sm ' + (x.id === id ? "" : "ghost") + '" href="#/m/' + x.id + '">' + esc(x.name.replace("Módulo ", "M")) + "</a>"; }).join("");
    var list = m.roadmap.map(function (_, i) {
      var lid = lessonId(m, i), has = ready.some(function (l) { return l.id === lid; });
      var right = S.done[lid] ? '<span class="done-mark">✓ feita</span>' : has ? '<span class="pill">abrir</span>' : '<span class="pill lock">em breve</span>';
      var label = "<span><b>" + lid + "</b> " + esc(lessonTitle(m, i)) + "</span>" + right;
      return "<li>" + (has ? '<a href="#/l/' + lid + '">' + label + "</a>" : '<span class="soon">' + label + "</span>") + "</li>";
    }).join("");
    var projects = (C.projects || []).filter(function (p) { return p.module === id; }).map(function (p) {
      return '<div class="card"><b>Projeto: ' + esc(p.title) + '</b> <span class="pill">' + esc(p.stack.join(" · ")) + '</span><p class="small muted" style="margin:.4em 0 0">' + esc(p.target) + ". " + esc(p.summary) + "</p></div>";
    }).join("");
    app.innerHTML = '<div class="row" style="margin-bottom:12px">' + tabs + "</div>" +
      '<div class="card"><h1>' + esc(m.name) + ": " + esc(m.title) + '</h1><p class="muted">' + esc(m.desc) + "</p>" +
      (ready.length ? "" : '<p><span class="pill lock">Conteúdo em produção</span></p>') +
      '<ul class="lessons">' + list + "</ul></div>" + projects;
  }
  function lessonView(id) {
    var f = findLesson(id); if (!f) return home();
    var prev = f.all[f.i - 1], next = f.all[f.i + 1], done = !!S.done[id];
    app.innerHTML =
      '<div class="crumbs"><a href="#/">Início</a> › <a href="#/m/' + f.m.id + '">' + esc(f.m.name) + "</a> › Aula " + esc(id) + "</div>" +
      '<article class="lesson"><h1 style="margin-top:.6em">' + esc(id) + " " + esc(f.l.title) + "</h1>" +
      '<p class="meta">' + f.l.meta + " · 🏋️ " + f.l.exercises + " exercícios</p>" + f.l.html + "</article>" +
      '<div class="lesson-nav">' +
      (prev ? '<a class="btn ghost" href="#/l/' + prev.id + '">← ' + esc(prev.id) + "</a>" : "<span></span>") +
      '<button class="btn ' + (done ? "ghost" : "") + '" id="mark">' + (done ? "✓ Aula concluída" : "Marcar aula como concluída") + "</button>" +
      (next ? '<a class="btn ghost" href="#/l/' + next.id + '">' + esc(next.id) + " →</a>" : '<a class="btn ghost" href="#/m/' + f.m.id + '">Módulo →</a>') +
      "</div>";
    enhanceCode(app);
    document.getElementById("mark").addEventListener("click", function () {
      S.undone = S.undone || {};
      if (S.done[id]) { delete S.done[id]; S.undone[id] = Date.now(); } else S.done[id] = Date.now();
      save(); lessonView(id);
    });
  }
  function baseView() {
    var b = CONTENT.m1 && CONTENT.m1.base;
    app.innerHTML = '<article class="lesson"><h1 style="margin-top:.6em">Base de treino</h1>' + (b || "") + "</article>";
    enhanceCode(app);
  }

  function route() { render(); window.scrollTo(0, 0); }
  function render() {
    var h = location.hash.replace(/^#\/?/, "").split("/");
    Array.prototype.forEach.call(document.querySelectorAll(".topnav a"), function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === (h[0] === "" ? "home" : h[0] === "l" ? "m" : h[0]));
    });
    if (h[0] === "m") moduleView(h[1]);
    else if (h[0] === "l") lessonView(h[1]);
    else if (h[0] === "base") baseView();
    else home();
  }
  window.addEventListener("hashchange", route);
  route();
  if (window.CURSOS) SYNC = CURSOS.attach({
    course: "data", profile: "default",
    get: function () { return S; },
    set: function (m) { S = m; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} },
    normalize: normalize,
    onRemote: render
  });
})();
