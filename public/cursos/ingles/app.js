/* English for Cork: static course engine.
   No server, no API: progress lives in localStorage; audio uses the
   browser's speech synthesis; speaking uses the browser's speech recognition. */
(function () {
  "use strict";

  // login partilhado (/cursos): sem sessão, volta para a tela de login
  if (window.CURSOS && !CURSOS.requireLogin()) return;
  var ACCOUNT = window.CURSOS ? CURSOS.user() : null;
  var C = window.COURSE;
  var CONTENT = window.COURSE_CONTENT;
  var app = document.getElementById("app");
  var PROFILES = [
    { id: "luan", name: "Luan", key: "efc-progress-v1" },      // original key: keeps Luan's existing progress
    { id: "lorena", name: "Lorena", key: "efc-progress-v1-lorena" }
  ];
  var PROFILE = null;
  var STORE_KEY = null;
  var STEPS = [
    { id: "grammar", label: "1 Gramática" },
    { id: "vocab", label: "2 Vocabulário" },
    { id: "listen", label: "3 Escuta" },
    { id: "practice", label: "4 Prática" },
    { id: "speak", label: "5 Fala" },
    { id: "write", label: "6 Escrita" },
    { id: "test", label: "7 Teste" }
  ];
  var SRS_DAYS = [0, 1, 3, 7, 14, 30, 60];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pct(x) { return Math.round(x * 100); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- state ---------- */
  function blankState() {
    return { v: 1, lessons: {}, exams: {}, srs: {}, tagErr: {}, tagOk: {}, days: [], settings: { rate: 0.95 } };
  }
  function loadState() {
    try { var s = JSON.parse(localStorage.getItem(STORE_KEY)); if (s && s.v === 1) return s; } catch (e) {}
    return blankState();
  }
  var S = blankState();
  var SYNC = null;
  function setProfile(id) {
    PROFILE = PROFILES.filter(function (p) { return p.id === id; })[0] || null;
    SYNC = null;
    if (!PROFILE) { STORE_KEY = null; S = blankState(); return; }
    STORE_KEY = PROFILE.key;
    S = loadState();
    if (window.CURSOS) {
      var pid = PROFILE.id, key = STORE_KEY;
      var mine = function () { return PROFILE && PROFILE.id === pid; };
      SYNC = CURSOS.attach({
        course: "ingles", profile: pid,
        get: function () { return mine() ? S : null; },
        set: function (m) { if (!mine()) return; S = m; try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) {} },
        // ajustes (velocidade da voz) ficam com o deste aparelho; o resto é mesclado sem perder progresso
        normalize: function (m) { if (mine() && S.settings) m.settings = S.settings; return m; },
        onRemote: function () { if (mine()) route(); }
      });
    }
    try { sessionStorage.setItem("efc-profile", PROFILE.id); localStorage.setItem("efc-last-profile", PROFILE.id); } catch (e) {}
    var who = document.getElementById("who");
    if (who) { who.textContent = "👤 " + PROFILE.name; who.hidden = false; }
  }
  function save() {
    if (!STORE_KEY) return;
    var d = today();
    if (S.days[S.days.length - 1] !== d) { S.days.push(d); if (S.days.length > 400) S.days = S.days.slice(-400); }
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {}
    if (SYNC) SYNC.save();
    updateBadge();
  }
  function LS(id) { return S.lessons[id] || (S.lessons[id] = { steps: {}, best: 0, passed: false, attempts: 0 }); }
  function ES(id) { return S.exams[id] || (S.exams[id] = { best: 0, passed: false, attempts: 0 }); }
  function streak() {
    var set = {}; S.days.forEach(function (d) { set[d] = 1; });
    var d = today(); if (!set[d]) d--;
    var n = 0; while (set[d]) { n++; d--; }
    return n;
  }

  /* ---------- course index ---------- */
  var LESSONS = []; // flat list {id, level, idx, title, data|null}
  var ITEMS = {};   // id -> item (for SRS)
  C.levels.forEach(function (lv) {
    var content = CONTENT[lv.id] || { lessons: [] };
    lv.content = content;
    lv.roadmap.forEach(function (title, i) {
      var data = content.lessons[i] || null;
      var id = lv.id + "-" + (i + 1);
      var L = { id: id, level: lv, idx: i, title: data ? data.title : title, data: data };
      LESSONS.push(L);
      if (data) {
        (data.practice || []).forEach(function (it, k) { it.id = id + ":p" + k; it.lesson = id; ITEMS[it.id] = it; });
        (data.test || []).forEach(function (it, k) { it.id = id + ":t" + k; it.lesson = id; ITEMS[it.id] = it; });
        (data.vocab || []).forEach(function (v, k) {
          var it = { t: "dict", say: v[0], a: v[0].split(" / "), hint: v[1], ex: v[2] ? "Exemplo: " + v[2] : "", tag: "vocab", vocab: true };
          it.id = id + ":v" + k; it.lesson = id; ITEMS[it.id] = it;
        });
      }
    });
    if (content.exam) (content.exam.items || []).forEach(function (it, k) { it.id = lv.id + ":x" + k; it.lesson = lv.id + "-exam"; ITEMS[it.id] = it; });
  });
  function lessonById(id) { for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i]; return null; }
  function levelById(id) { for (var i = 0; i < C.levels.length; i++) if (C.levels[i].id === id) return C.levels[i]; return null; }
  function levelLessons(lv) { return LESSONS.filter(function (l) { return l.level === lv; }); }
  function prevLevel(lv) { var i = C.levels.indexOf(lv); return i > 0 ? C.levels[i - 1] : null; }

  function lessonUnlocked(L) {
    if (!L.data) return false;
    if (L.idx === 0) { var pl = prevLevel(L.level); return !pl || ES(pl.id).passed; }
    var prev = levelLessons(L.level)[L.idx - 1];
    return LS(prev.id).passed;
  }
  function examUnlocked(lv) {
    var ls = levelLessons(lv);
    return !!lv.content.exam && ls.every(function (l) { return l.data && LS(l.id).passed; });
  }
  function nextTarget() {
    for (var i = 0; i < C.levels.length; i++) {
      var lv = C.levels[i];
      var ls = levelLessons(lv);
      for (var j = 0; j < ls.length; j++) {
        if (!LS(ls[j].id).passed) return ls[j].data && lessonUnlocked(ls[j]) ? { kind: "lesson", L: ls[j] } : { kind: "soon", L: ls[j] };
      }
      if (!ES(lv.id).passed) return lv.content.exam ? { kind: "exam", lv: lv } : { kind: "soon", lv: lv };
    }
    return { kind: "done" };
  }

  /* ---------- text normalisation & checking ---------- */
  var CONTR = {
    "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is",
    "it's": "it is", "there's": "there is", "that's": "that is", "what's": "what is", "where's": "where is", "who's": "who is",
    "how's": "how is", "here's": "here is", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot", "won't": "will not", "i'll": "i will",
    "you'll": "you will", "he'll": "he will", "she'll": "she will", "we'll": "we will", "they'll": "they will", "it'll": "it will",
    "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have", "haven't": "have not", "hasn't": "has not",
    "i'd": "i would", "you'd": "you would", "wouldn't": "would not", "couldn't": "could not", "shouldn't": "should not",
    "mustn't": "must not", "let's": "let us", "o'clock": "o'clock"
  };
  function normalize(s, keepCase) {
    s = String(s || "").replace(/[‘’´`]/g, "'").replace(/[“”]/g, '"');
    s = s.replace(/[.,!?;:"()]/g, " ").replace(/\s+/g, " ").trim();
    s = s.replace(/\bcan not\b/gi, "cannot");
    s = s.replace(/[A-Za-z]+'[A-Za-z]+/g, function (w) {
      var r = CONTR[w.toLowerCase()];
      if (!r) return w;
      if (!keepCase) return r;
      return w[0] === w[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
    });
    if (keepCase) {
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    return s.toLowerCase();
  }
  function hasLowerI(raw) { return /(^|[^A-Za-z'])i('m|'ll|'ve|'d)?(?=[^A-Za-z']|$)/.test(String(raw)); }
  function answers(it) {
    if (it.t === "order") return [it.w.join(" ")].concat(it.a || []);
    if (it.t === "dict") return [it.say].concat(it.a || []);
    return [].concat(it.a);
  }
  function matchText(raw, accepted, cs) {
    var u = normalize(raw, cs);
    for (var i = 0; i < accepted.length; i++) if (normalize(accepted[i], cs) === u) return true;
    return false;
  }
  // returns {ok, given, note}
  function checkItem(it, ans) {
    if (it.t === "mc" || it.t === "lmc") return { ok: ans === it.a, given: ans == null ? "" : it.o[ans] };
    var note = "";
    if (it.t === "fill") {
      var blanks = it.a, ok = true;
      for (var i = 0; i < blanks.length; i++) {
        var acc = [].concat(blanks[i]);
        if (!matchText(ans[i] || "", acc, it.cs)) ok = false;
        if (/^i$/.test((ans[i] || "").trim()) && acc.indexOf("I") >= 0) { ok = false; note = "O pronome I é sempre maiúsculo."; }
      }
      return { ok: ok, given: ans.join(" / "), note: note };
    }
    var accepted = answers(it);
    var ok2 = matchText(ans, accepted, it.cs);
    if (ok2 && hasLowerI(ans) && accepted.some(function (a) { return /\bI\b|\bI'/.test(a); })) {
      ok2 = false; note = "Quase! O pronome I é sempre maiúsculo, em qualquer posição.";
    }
    if (!ok2 && !note && it.cs && matchText(ans, accepted, false)) note = "Confira as letras maiúsculas (I, nomes, países e nacionalidades).";
    return { ok: ok2, given: ans, note: note };
  }
  function correctText(it) {
    if (it.t === "mc" || it.t === "lmc") return it.o[it.a];
    if (it.t === "fill") {
      var parts = it.q.split("___"), out = parts[0];
      for (var i = 1; i < parts.length; i++) out += "<u>" + esc([].concat(it.a[i - 1])[0]) + "</u>" + esc(parts[i]);
      return out;
    }
    return answers(it)[0];
  }
  function correctHtml(it) { return it.t === "fill" ? correctText(it) : esc(correctText(it)); }

  /* ---------- audio: text-to-speech ---------- */
  var voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    var all = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); });
    var rank = function (v) {
      var l = v.lang.replace("_", "-").toLowerCase();
      var r = l === "en-ie" ? 0 : l === "en-gb" ? 1 : l === "en-us" ? 3 : 2;
      if (/natural|neural|online|google/i.test(v.name)) r -= 0.5;
      return r;
    };
    voices = all.sort(function (a, b) { return rank(a) - rank(b); });
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function speak(text, opts) {
    opts = opts || {};
    if (!("speechSynthesis" in window)) { if (opts.onend) opts.onend(); return; }
    if (!opts.queue) speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    var v = voices[opts.voice || 0] || voices[0];
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
    u.rate = (opts.slow ? 0.7 : 1) * (S.settings.rate || 0.95);
    if (opts.onend) { u.onend = opts.onend; u.onerror = opts.onend; }
    speechSynthesis.speak(u);
  }
  function speakBtn(text, label) {
    return '<button class="icon-btn" data-say="' + esc(text) + '" title="Ouvir" aria-label="Ouvir">' + (label || "🔊") + "</button>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-say]");
    if (b) { e.preventDefault(); speak(b.getAttribute("data-say"), { slow: b.hasAttribute("data-slow") }); }
  });

  /* ---------- speech recognition ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function words(s) { return normalize(s).split(" ").filter(Boolean); }
  function lcsMatch(target, heard) {
    var n = target.length, m = heard.length, dp = [];
    for (var i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--)
      dp[i][j] = target[i] === heard[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var hit = new Array(n).fill(false); i = 0; j = 0;
    while (i < n && j < m) {
      if (target[i] === heard[j]) { hit[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    return { score: n ? dp[0][0] / n : 0, hit: hit };
  }
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // iOS Safari often has no en-IE recognizer and ends silently, so try the next English variant.
  var SR_LANGS = IOS ? ["en-US", "en-GB"] : ["en-IE", "en-GB", "en-US"];
  var srLang = 0;
  try { var savedLang = +localStorage.getItem("efc-sr-lang"); if (savedLang > 0 && savedLang < SR_LANGS.length) srLang = savedLang; } catch (e) {}
  /* Calls done(alts, err) exactly once. Interim results are kept because iOS
     Safari sometimes ends the session without ever marking a result final. */
  function listen(done) {
    var r = new SR(), alts = [], finished = false, t0 = Date.now(), err = null, langTried = srLang;
    r.lang = SR_LANGS[srLang]; r.interimResults = true; r.continuous = false; r.maxAlternatives = 4;
    function finish() {
      if (finished) return; finished = true;
      if (!alts.length && (err === "language-not-supported" || (!err && Date.now() - t0 < 1500)) && langTried < SR_LANGS.length - 1) {
        // ended instantly with nothing: this language is probably unsupported here
        srLang = langTried + 1; try { localStorage.setItem("efc-sr-lang", srLang); } catch (e) {}
        err = "retry";
      }
      done(alts, err);
    }
    r.onresult = function (e) {
      var out = [];
      for (var k = 0; k < e.results[e.results.length - 1].length; k++) {
        var t = ""; for (var i = 0; i < e.results.length; i++) t += (e.results[i][Math.min(k, e.results[i].length - 1)].transcript || "") + " ";
        t = t.trim(); if (t && out.indexOf(t) < 0) out.push(t);
      }
      if (out.length) alts = out;
      if (e.results[e.results.length - 1].isFinal) { try { r.stop(); } catch (x) {} }
    };
    r.onerror = function (e) { if (e.error !== "no-speech" && e.error !== "aborted") err = e.error || "erro"; };
    r.onend = finish;
    // safety net: stop after 8 s in case the browser never ends the session
    setTimeout(function () { if (!finished) { try { r.stop(); } catch (x) {} setTimeout(finish, 800); } }, 8000);
    try { r.start(); } catch (e) { err = "start"; finish(); }
    return r;
  }

  /* ---------- quiz engine ---------- */
  // What to do, step by step, plus a worked example, for each exercise type.
  var INST = {
    mc: { t: "Escolha a resposta certa.",
      how: "Leia a frase. Toque na opção que completa o espaço <b>___</b> (ou que responde à pergunta) e depois em <b>Verificar</b>.",
      ex: "<i>She ___ a nurse.</i> → opções: <b>is</b> / are / am → toque em <b>is</b>." },
    lmc: { t: "Ouça e responda.",
      how: "Toque em 🔊 para ouvir (quantas vezes quiser; 🐢 toca mais devagar). Depois leia a pergunta e toque na resposta certa.",
      ex: "Áudio: <i>“I'm from Cork.”</i> Pergunta: <i>Where is she from?</i> → toque em <b>Cork</b>." },
    fill: { t: "Escreva a palavra que falta.",
      how: "Toque no espaço em branco e digite a palavra que falta (só a palavra, não a frase toda). Se aparecer uma <b>pista</b>, ela diz qual palavra usar: escreva essa palavra <b>na forma certa</b> para a frase.",
      ex: "<i>He ___ in Cork.</i> Pista: <i>live</i> → escreva <b>lives</b>." },
    fix: { t: "Corrija a frase.",
      how: "A frase tem <b>um erro</b>. Descubra qual é e escreva a <b>frase inteira</b> de novo, já corrigida, na caixa.",
      ex: "<i>She have a car.</i> → escreva <b>She has a car.</b>" },
    order: { t: "Monte a frase.",
      how: "Toque nas palavras de baixo <b>na ordem certa</b>. Elas sobem para formar a frase. Tocou errado? Toque na palavra lá em cima para devolvê-la.",
      ex: "[Irish.] [is] [She] → toque <b>She</b>, <b>is</b>, <b>Irish.</b>" },
    dict: { t: "Ouça e escreva.",
      how: "Toque em 🔊, ouça e escreva <b>exatamente</b> o que ouviu, a frase inteira (pode ouvir várias vezes; 🐢 é mais devagar).",
      ex: "Áudio: <i>“Nice to meet you.”</i> → escreva <b>Nice to meet you.</b>" },
    write: { t: "Escreva a resposta em inglês.", how: "", ex: "" }
  };
  // a trailing "(...)" in a question is a clue; show it apart from the sentence
  function splitClue(q) {
    var m = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(q || "");
    return m && /___|\?|\.$/.test(m[1]) ? { q: m[1], clue: m[2] } : { q: q, clue: "" };
  }
  function instHtml(it) {
    var d = INST[it.t] || INST.write;
    var seen = (S.settings.seen = S.settings.seen || {});
    var n = seen[it.t] || 0;
    seen[it.t] = n + 1;
    var title = it.inst || d.t;
    return '<div class="q-inst"><b>' + esc(title) + "</b>" +
      (d.how ? '<details class="q-help"' + (n < 2 ? " open" : "") + '><summary>Como fazer?</summary><div>' + d.how + '</div><div class="q-ex">Exemplo: ' + d.ex + "</div></details>" : "") +
      "</div>";
  }
  function clueHtml(c) { return c ? '<div class="q-clue">💡 Pista: <b>' + esc(c) + "</b></div>" : ""; }
  function renderItem(it, box) {
    var html = instHtml(it);
    var sc = splitClue(it.q);
    var api = {};
    if (it.t === "mc" || it.t === "lmc") {
      if (it.t === "lmc") html += '<div class="row" style="margin:6px 0 10px">' + speakBtn(it.say) + speakBtn(it.say, "🐢").replace("data-say", "data-slow data-say") + '<span class="muted small">Toque para ouvir (🐢 = devagar)</span></div>';
      html += '<div class="q-prompt">' + esc(sc.q) + "</div>" + clueHtml(sc.clue) + '<div class="opts">';
      var order = it.keep ? it.o.map(function (_, i) { return i; }) : shuffle(it.o.map(function (_, i) { return i; }));
      order.forEach(function (i) { html += '<button class="opt" data-i="' + i + '">' + esc(it.o[i]) + "</button>"; });
      html += "</div>";
      box.innerHTML = html;
      var sel = null;
      $all(".opt", box).forEach(function (b) {
        b.onclick = function () {
          if (box.dataset.locked) return;
          $all(".opt", box).forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel"); sel = +b.dataset.i;
          if (api.onChange) api.onChange();
        };
      });
      api.get = function () { return sel; };
      api.ready = function () { return sel !== null; };
      api.reveal = function (ok) {
        $all(".opt", box).forEach(function (b) {
          if (+b.dataset.i === it.a) b.classList.add("right");
          else if (+b.dataset.i === sel && !ok) b.classList.add("wrong");
        });
      };
      if (it.t === "lmc") setTimeout(function () { speak(it.say); }, 250);
    } else if (it.t === "fill") {
      var parts = sc.q.split("___");
      html += '<div class="fill-line">' + esc(parts[0]);
      for (var i = 1; i < parts.length; i++) html += '<input class="blank" autocomplete="off" autocapitalize="off" spellcheck="false" data-b="' + (i - 1) + '">' + esc(parts[i]);
      html += "</div>" + clueHtml(sc.clue);
      if (it.hint) html += '<div class="muted small mt">Dica: ' + esc(it.hint) + "</div>";
      box.innerHTML = html;
      var ins = $all("input.blank", box);
      api.get = function () { return ins.map(function (x) { return x.value; }); };
      api.ready = function () { return ins.every(function (x) { return x.value.trim(); }); };
      api.focus = function () { ins[0].focus(); };
      ins.forEach(function (x) { x.oninput = function () { if (api.onChange) api.onChange(); }; });
    } else if (it.t === "order") {
      html += (it.q ? '<div class="q-prompt">' + esc(it.q) + "</div>" : "") + '<div class="chips answer"></div><div class="chips pool"></div>';
      box.innerHTML = html;
      var ansBox = $(".chips.answer", box), pool = $(".chips.pool", box);
      var picked = [];
      var ws = shuffle(it.w.map(function (w, i) { return { w: w, i: i }; }));
      if (ws.map(function (x) { return x.w; }).join(" ") === it.w.join(" ") && ws.length > 1) ws.reverse();
      function draw() {
        ansBox.innerHTML = picked.map(function (x, k) { return '<button class="chip" data-k="' + k + '">' + esc(x.w) + "</button>"; }).join("");
        pool.innerHTML = ws.filter(function (x) { return picked.indexOf(x) < 0; }).map(function (x) { return '<button class="chip" data-i="' + x.i + '">' + esc(x.w) + "</button>"; }).join("");
        $all(".chip", ansBox).forEach(function (b) { b.onclick = function () { if (box.dataset.locked) return; picked.splice(+b.dataset.k, 1); draw(); if (api.onChange) api.onChange(); }; });
        $all(".chip", pool).forEach(function (b) { b.onclick = function () { if (box.dataset.locked) return; picked.push(ws.filter(function (x) { return x.i === +b.dataset.i; })[0]); draw(); if (api.onChange) api.onChange(); }; });
      }
      draw();
      api.get = function () { return picked.map(function (x) { return x.w; }).join(" "); };
      api.ready = function () { return picked.length === it.w.length; };
    } else {
      // fix, dict, write
      if (it.t === "dict") html += '<div class="row" style="margin:6px 0 10px">' + speakBtn(it.say) + speakBtn(it.say, "🐢").replace("data-say", "data-slow data-say") + '<span class="muted small">Toque para ouvir (🐢 = devagar)</span></div>' + (it.hint ? '<div class="muted small">Dica: ' + esc(it.hint) + "</div>" : "");
      if (it.q) html += (it.t === "fix" ? '<div class="small muted">Frase com erro:</div><div class="q-prompt q-wrong">' : '<div class="q-prompt">') + esc(sc.q) + "</div>" + clueHtml(sc.clue);
      html += '<input class="txt" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="' + (it.t === "fix" ? "Escreva a frase inteira, corrigida..." : it.t === "dict" ? "Escreva a frase que você ouviu..." : "Escreva aqui...") + '">';
      box.innerHTML = html;
      var inp = $("input.txt", box);
      api.get = function () { return inp.value; };
      api.ready = function () { return !!inp.value.trim(); };
      api.focus = function () { inp.focus(); };
      inp.oninput = function () { if (api.onChange) api.onChange(); };
      if (it.t === "dict") setTimeout(function () { speak(it.say); }, 250);
    }
    if (!api.reveal) api.reveal = function () {};
    if (!api.focus) api.focus = function () {};
    return api;
  }

  // Wrong answer: show what was typed, the right answer with the missing words marked, and a tip.
  function wrongHtml(it, r) {
    var h = "<b>✗ Ainda não.</b>";
    var given = String(r.given == null ? "" : r.given).trim();
    if (given) h += '<div class="mt small">Sua resposta: <span class="given">' + esc(given) + "</span></div>";
    var right = correctHtml(it), marked = -1;
    if (it.t === "fix" || it.t === "dict" || it.t === "order") {
      var target = String(correctText(it)), tw = target.split(/\s+/);
      var m = lcsMatch(words(target), words(given));
      if (tw.length === words(target).length) {
        marked = m.hit.filter(function (x) { return !x; }).length;
        right = tw.map(function (w, i) { return m.hit[i] ? esc(w) : "<mark>" + esc(w) + "</mark>"; }).join(" ");
      }
    }
    h += '<div>Resposta certa: <span class="ans">' + right + "</span></div>";
    var tip = {
      fill: "Escreva só a palavra que falta, na forma certa para a frase.",
      fix: "As palavras marcadas são as que estavam erradas ou faltando. Escreva a frase inteira de novo.",
      dict: "As palavras marcadas você não escreveu igual. Ouça de novo com 🐢.",
      order: "As palavras marcadas estão fora do lugar.",
      mc: "", lmc: "Toque em 🔊 de novo e ouça prestando atenção nessa parte."
    }[it.t];
    if (marked === 0) tip = r.note ? "" : "Confira a pontuação, as letras maiúsculas e a ortografia.";
    if (tip) h += '<div class="small muted mt">' + tip + "</div>";
    return h;
  }
  function trackTag(it, ok) {
    var tag = it.tag || "vocab";
    var m = ok ? S.tagOk : S.tagErr;
    m[tag] = (m[tag] || 0) + 1;
  }
  function srsMiss(it) {
    S.srs[it.id] = { box: 1, due: today() + 1 };
  }
  function srsHit(id) {
    var r = S.srs[id]; if (!r) return;
    r.box = Math.min(r.box + 1, SRS_DAYS.length - 1);
    r.due = today() + SRS_DAYS[r.box];
  }

  /* runQuiz(container, items, opts)
     opts.mode: "practice" (instant feedback), "test" (feedback at end),
                "drill" (instant feedback, wrong items come back until all right),
                "review" (like drill for SRS) */
  function runQuiz(root, items, opts) {
    var mode = opts.mode;
    var queue = items.slice(), results = [], firstTry = {}, pos = 0;
    var total = items.length;
    function next() {
      if (!queue.length) return finish();
      var it = queue.shift(); pos++;
      var done = Object.keys(firstTry).length;
      var counter = (mode === "drill" || mode === "review") ? (done + " de " + total + " certas") : (pos + " / " + total);
      root.innerHTML =
        '<div class="card"><div class="q-head"><span>' + esc(opts.title || "") + "</span><span>" + counter + '</span></div>' +
        '<div class="bar"><i style="width:' + ((mode === "drill" || mode === "review") ? done / total * 100 : (pos - 1) / total * 100) + '%"></i></div>' +
        '<div class="qbox mt"></div><div class="fb"></div>' +
        '<div class="row mt"><button class="btn act" disabled>' + (mode === "test" ? "Responder" : "Verificar") + "</button>" +
        (it.t === "dict" || it.t === "lmc" ? "" : "") + "</div></div>";
      var qbox = $(".qbox", root), fb = $(".fb", root), btn = $(".act", root);
      var api = renderItem(it, qbox);
      if (window.__efc) window.__efc.cur = it;
      api.onChange = function () { btn.disabled = !api.ready(); };
      setTimeout(api.focus, 50);
      var answered = false;
      function submit() {
        if (answered) { next(); return; }
        if (!api.ready()) return;
        answered = true;
        qbox.dataset.locked = "1";
        $all("input", qbox).forEach(function (x) { x.readOnly = true; });
        var r = checkItem(it, api.get());
        if (mode === "test") {
          results.push({ it: it, ok: r.ok, given: r.given, note: r.note });
          trackTag(it, r.ok);
          if (!r.ok) srsMiss(it);
          save();
          next();
          return;
        }
        api.reveal(r.ok);
        if (!(it.id in firstTry)) {
          if (mode !== "drill" && mode !== "review") results.push({ it: it, ok: r.ok, given: r.given, note: r.note });
          trackTag(it, r.ok);
          if (mode === "practice" && !r.ok) srsMiss(it);
        }
        if (mode === "review") { if (r.ok && !(it.id in firstTry)) srsHit(it.id); if (!r.ok) { S.srs[it.id] = { box: 1, due: today() + 1 }; } }
        if (r.ok) firstTry[it.id] = true; else if (mode === "drill" || mode === "review") queue.push(it);
        save();
        fb.innerHTML = '<div class="feedback ' + (r.ok ? "ok" : "bad") + '">' +
          (r.ok ? "<b>✓ Certo!</b>" : wrongHtml(it, r)) +
          (r.note ? "<div>" + esc(r.note) + "</div>" : "") +
          (it.ex ? '<div class="mt small">' + it.ex + "</div>" : "") +
          ((it.t === "dict" || it.t === "lmc") ? '<div class="mt small muted">Áudio: “' + esc(it.say) + "”</div>" : "") +
          "</div>";
        btn.textContent = queue.length ? "Continuar" : "Ver resultado";
        btn.disabled = false; btn.focus();
      }
      btn.onclick = submit;
      root.onkeydown = function (e) { if (e.key === "Enter" && !btn.disabled && e.target.tagName !== "TEXTAREA") { e.preventDefault(); submit(); } };
    }
    function finish() {
      root.onkeydown = null;
      var right = results.filter(function (r) { return r.ok; }).length;
      opts.onFinish({ results: results, right: right, total: results.length, score: results.length ? right / results.length : 1 });
    }
    next();
  }

  function resultList(results, onlyWrong) {
    var list = results.filter(function (r) { return !onlyWrong || !r.ok; });
    if (!list.length) return "";
    return '<ul class="res-list">' + list.map(function (r) {
      var it = r.it;
      var prompt = it.t === "dict" || it.t === "lmc" ? "🔊 “" + esc(it.say) + "”" + (it.q ? " · " + esc(it.q) : "") :
        it.t === "order" ? "Montar: " + esc(it.w.join(" / ")) : esc(it.q || "");
      return '<li class="' + (r.ok ? "ok" : "bad") + '"><div class="small muted">' + prompt + "</div>" +
        (r.ok ? '<div>✓ <b>' + esc(r.given) + "</b></div>" :
          '<div>Sua resposta: <s>' + esc(r.given || "(vazio)") + "</s></div><div>Correto: <b>" + correctHtml(it) + "</b></div>" +
          (r.note ? '<div class="small">' + esc(r.note) + "</div>" : "") + (it.ex ? '<div class="small mt">' + it.ex + "</div>" : "")) +
        "</li>";
    }).join("") + "</ul>";
  }

  /* pick n items from pool, avoiding the last attempt's items where possible */
  function pick(pool, n, avoid) {
    avoid = avoid || [];
    var fresh = shuffle(pool.filter(function (it) { return avoid.indexOf(it.id) < 0; }));
    var old = shuffle(pool.filter(function (it) { return avoid.indexOf(it.id) >= 0; }));
    return fresh.concat(old).slice(0, n);
  }

  /* ---------- views ---------- */
  function setNav(name) { $all(".topnav a").forEach(function (a) { a.classList.toggle("active", a.dataset.nav === name); }); }
  function dueItems() {
    var d = today();
    return Object.keys(S.srs).filter(function (id) { return S.srs[id].due <= d && ITEMS[id]; });
  }
  function updateBadge() {
    var b = document.getElementById("due-badge"); if (!b) return;
    var n = dueItems().length; b.hidden = !n; b.textContent = n;
  }

  function levelProgress(lv) {
    var ls = levelLessons(lv);
    var done = ls.filter(function (l) { return LS(l.id).passed; }).length + (ES(lv.id).passed ? 1 : 0);
    return { done: done, total: ls.length + 1 };
  }
  function currentLevel() {
    for (var i = 0; i < C.levels.length; i++) if (!ES(C.levels[i].id).passed) return C.levels[i];
    return C.levels[C.levels.length - 1];
  }
  function weakPoints(n) {
    return Object.keys(S.tagErr).map(function (t) {
      var e = S.tagErr[t] || 0, o = S.tagOk[t] || 0;
      return { t: t, e: e, o: o, rate: e / (e + o) };
    }).filter(function (x) { return x.e >= 2 && x.rate >= 0.2; })
      .sort(function (a, b) { return b.rate * Math.log(b.e + 1) - a.rate * Math.log(a.e + 1); }).slice(0, n || 5);
  }

  function viewHome() {
    setNav("home");
    var t = nextTarget(), lv = currentLevel(), due = dueItems().length;
    var cta;
    if (t.kind === "lesson") {
      var st = LS(t.L.id);
      cta = '<div class="card hl"><div class="muted small">Continue de onde parou</div><h2>' + t.L.level.name + " · Aula " + (t.L.idx + 1) + ": " + esc(t.L.title) + "</h2>" +
        "<p>" + esc(t.L.data.goal) + "</p>" + (st.needsReview ? '<p class="pill warn">Revisão obrigatória antes de refazer o teste</p>' : "") +
        '<a class="btn" href="#/lesson/' + t.L.id + "/" + firstOpenStep(t.L) + '">' + (Object.keys(st.steps).length ? "Continuar aula" : "Começar aula") + " →</a></div>";
    } else if (t.kind === "exam") {
      cta = '<div class="card hl"><div class="muted small">Todas as aulas do ' + t.lv.name + ' concluídas</div><h2>Prova do nível ' + t.lv.name + "</h2><p>Passe com 80% ou mais para liberar o próximo nível.</p>" +
        '<a class="btn" href="#/exam/' + t.lv.id + '">Ir para a prova →</a></div>';
    } else if (t.kind === "soon") {
      cta = '<div class="card hl"><h2>Parabéns! Você concluiu todo o conteúdo publicado até agora.</h2><p>As próximas aulas estão sendo preparadas. Enquanto isso, mantenha a revisão diária em dia.</p></div>';
    } else {
      cta = '<div class="card hl"><h2>🎉 Você concluiu o curso até o B2!</h2><p>Continue revisando todos os dias para manter o nível.</p></div>';
    }
    var lp = levelProgress(lv);
    var weak = weakPoints(4);
    app.innerHTML =
      '<h1>Olá, ' + esc(PROFILE.name) + '! 👋</h1><p class="muted">Seu caminho: A1 → A2 → A2+ → B1 → B2, com foco na vida real em Cork. Você só avança quando provar que aprendeu.</p>' +
      cta +
      '<div class="grid2">' +
      '<div class="card"><div class="spread"><h3>Revisão de hoje</h3>' + (due ? '<span class="pill warn">' + due + " itens</span>" : '<span class="pill ok">em dia</span>') + "</div>" +
      '<p class="small muted">Itens que você errou e palavras das aulas voltam em intervalos (1, 3, 7, 14, 30 dias) até ficarem firmes.</p>' +
      (due ? '<a class="btn" href="#/review">Revisar agora</a>' : '<span class="muted small">Nada para revisar agora.</span>') + "</div>" +
      '<div class="card"><h3>Nível atual: ' + lv.name + " · " + esc(lv.title) + '</h3><div class="bar"><i style="width:' + (lp.done / lp.total * 100) + '%"></i></div>' +
      '<p class="small muted">' + lp.done + " de " + lp.total + ' etapas (aulas + prova)</p><div class="row"><span class="pill">🔥 ' + streak() + " dia(s) seguidos</span></div></div>" +
      "</div>" +
      '<div class="card"><h3>Pontos fracos</h3>' + (weak.length ? "<ul>" + weak.map(function (w) {
        return "<li>" + esc(C.tags[w.t] || w.t) + ' <span class="muted small">(' + w.e + " erro(s), " + pct(w.rate) + "% de erro)</span></li>";
      }).join("") + '</ul><p class="small muted">Eles entram com prioridade na revisão.</p>' : '<p class="muted small">Ainda sem dados. Eles aparecem conforme você faz os exercícios.</p>') + "</div>" +
      '<div class="card"><h3>Como funciona</h3><ol class="small">' +
      "<li>Cada aula tem 7 etapas: gramática, vocabulário, escuta, prática, fala, escrita e teste.</li>" +
      "<li>O teste da aula tem 10 questões sorteadas. Precisa de <b>80%</b> para liberar a próxima aula.</li>" +
      "<li>Se não passar, você revisa os erros até acertar todos e faz um teste novo, com outras questões.</li>" +
      "<li>No fim de cada nível há uma prova com tudo misturado (80% para passar de nível).</li>" +
      "<li>Use fones de ouvido. Para a fala, use o Chrome (celular ou computador) e permita o microfone.</li></ol></div>";
  }

  function viewMap() {
    setNav("map");
    var html = "<h1>Curso completo</h1>";
    C.levels.forEach(function (lv) {
      var lp = levelProgress(lv);
      html += '<div class="card"><div class="spread"><h2>' + lv.name + " · " + esc(lv.title) + '</h2><span class="pill">' + lp.done + "/" + lp.total + "</span></div>" +
        '<p class="muted small">' + esc(lv.desc) + '</p><ul class="lesson-list">';
      levelLessons(lv).forEach(function (L) {
        var st = LS(L.id), open = lessonUnlocked(L) || st.passed;
        var right = !L.data ? '<span class="pill lock">em breve</span>' : st.passed ? '<span class="pill ok">' + pct(st.best) + "%</span>" :
          !open ? '<span class="pill lock">🔒</span>' : st.needsReview ? '<span class="pill warn">revisar</span>' : '<span class="pill">aberta</span>';
        var inner = '<span class="num">' + (st.passed ? "✓" : L.idx + 1) + '</span><span class="grow">' + esc(L.title) + "</span>" + right;
        html += "<li class=\"" + (st.passed ? "done" : "") + "\">" + (open && L.data ? '<a href="#/lesson/' + L.id + "/" + firstOpenStep(L) + '">' + inner + "</a>" : '<div class="locked">' + inner + "</div>") + "</li>";
      });
      var es = ES(lv.id), eo = examUnlocked(lv) || es.passed;
      var einner = '<span class="num">★</span><span class="grow"><b>Prova do nível ' + lv.name + "</b></span>" +
        (!lv.content.exam ? '<span class="pill lock">em breve</span>' : es.passed ? '<span class="pill ok">' + pct(es.best) + "%</span>" : eo ? '<span class="pill">aberta</span>' : '<span class="pill lock">🔒</span>');
      html += '<li class="' + (es.passed ? "done" : "") + '">' + (eo ? '<a href="#/exam/' + lv.id + '">' + einner + "</a>" : '<div class="locked">' + einner + "</div>") + "</li></ul></div>";
    });
    app.innerHTML = html;
  }

  function firstOpenStep(L) {
    var st = LS(L.id);
    if (st.needsReview) return "test";
    for (var i = 0; i < STEPS.length; i++) if (!st.steps[STEPS[i].id]) return STEPS[i].id;
    return "test";
  }
  function stepAllowed(L, step) {
    if (step !== "test") return true;
    return !!LS(L.id).steps.practice;
  }
  function markStep(L, step) { LS(L.id).steps[step] = true; save(); }
  function nextStepLink(L, step) {
    var i = STEPS.map(function (s) { return s.id; }).indexOf(step);
    var n = STEPS[i + 1];
    return n ? '<a class="btn" href="#/lesson/' + L.id + "/" + n.id + '">Próxima etapa: ' + n.label.replace(/^\d /, "") + " →</a>" : "";
  }

  function viewLesson(id, step) {
    setNav("map");
    var L = lessonById(id);
    if (!L || !L.data) { app.innerHTML = '<div class="card">Aula não encontrada. <a href="#/map">Voltar ao curso</a></div>'; return; }
    if (!lessonUnlocked(L) && !LS(L.id).passed) {
      app.innerHTML = '<div class="card"><h2>🔒 Aula bloqueada</h2><p>Passe no teste da aula anterior (80% ou mais) para liberar esta aula.</p><a class="btn" href="#/map">Ver o curso</a></div>'; return;
    }
    step = step || firstOpenStep(L);
    var st = LS(L.id), d = L.data;
    var head = '<div class="small muted"><a href="#/map">Curso</a> › ' + L.level.name + " › Aula " + (L.idx + 1) + "</div><h1>" + esc(d.title) + "</h1>" +
      '<p class="muted">🎯 ' + esc(d.goal) + "</p>" +
      '<nav class="steps">' + STEPS.map(function (s) {
        if (!stepAllowed(L, s.id)) return '<span title="Faça a prática primeiro">🔒 ' + s.label + "</span>";
        return '<a href="#/lesson/' + L.id + "/" + s.id + '" class="' + (s.id === step ? "cur " : "") + (st.steps[s.id] ? "done" : "") + '">' + s.label + "</a>";
      }).join("") + "</nav>";
    app.innerHTML = head + '<div id="stage"></div>';
    var stage = $("#stage");
    var cur = $(".steps a.cur"); if (cur && cur.scrollIntoView) cur.scrollIntoView({ inline: "center", block: "nearest" });
    ({ grammar: stepGrammar, vocab: stepVocab, listen: stepListen, practice: stepPractice, speak: stepSpeak, write: stepWrite, test: stepTest }[step] || stepGrammar)(L, stage);
    window.scrollTo(0, 0);
  }

  function stepGrammar(L, stage) {
    var d = L.data;
    stage.innerHTML = '<div class="card explain">' + d.grammar + "</div>" +
      '<div class="card"><h3>Exemplos</h3><ul class="ex-list">' + d.examples.map(function (e) {
        return "<li>" + speakBtn(e) + '<span class="en">' + esc(e) + "</span></li>";
      }).join("") + "</ul>" +
      (d.pronunciation ? '<div class="tip"><b>🎧 Escuta e pronúncia:</b> ' + d.pronunciation + "</div>" : "") +
      (d.phrases ? '<h3 class="mt">Frases prontas</h3><ul class="ex-list">' + d.phrases.map(function (e) {
        return "<li>" + speakBtn(e[0]) + '<span><span class="en">' + esc(e[0]) + '</span> <span class="muted small">' + esc(e[1] || "") + "</span></span></li>";
      }).join("") + "</ul>" : "") +
      '</div><div class="row">' + nextStepLink(L, "grammar") + "</div>";
    markStep(L, "grammar");
  }

  function stepVocab(L, stage) {
    var v = L.data.vocab;
    stage.innerHTML = '<div class="card"><div class="spread"><h3>Palavras da aula (' + v.length + ')</h3><button class="btn sm ghost" id="playall">▶ Ouvir todas</button></div>' +
      '<div class="vocab-grid">' + v.map(function (w) {
        return '<div class="vocab-item">' + speakBtn(w[0]) + "<div><b>" + esc(w[0]) + '</b><span class="small">' + esc(w[1]) + "</span>" + (w[2] ? '<div class="ex">' + esc(w[2]) + "</div>" : "") + "</div></div>";
      }).join("") + "</div></div>" +
      '<div class="card"><h3>Flashcards</h3><p class="small muted">Veja a palavra, tente lembrar o significado e diga em voz alta. Toque no cartão para virar. Marque se você sabia.</p><div id="fc"></div></div>' +
      '<div class="row">' + nextStepLink(L, "vocab") + "</div>";
    $("#playall").onclick = function () {
      speechSynthesis && speechSynthesis.cancel();
      v.forEach(function (w) { speak(w[0], { queue: true }); });
    };
    var deck = shuffle(v), i = 0, known = 0, again = [];
    var fc = $("#fc");
    function card() {
      if (i >= deck.length) {
        if (again.length) { deck = shuffle(again); again = []; i = 0; return card(); }
        fc.innerHTML = '<div class="feedback ok">✓ Você passou por todas as palavras. Elas também vão aparecer na sua revisão diária.</div>';
        markStep(L, "vocab"); return;
      }
      var w = deck[i], flipped = false;
      fc.innerHTML = '<div class="flash" tabindex="0"><div class="w">' + esc(w[0]) + '</div><div class="m small">toque para ver o significado</div></div>' +
        '<div class="row mt center" style="justify-content:center"><button class="btn ghost" id="fc-no">Ainda não sei</button><button class="btn" id="fc-yes">Eu sabia ✓</button></div>' +
        '<p class="small muted center">' + (deck.length - i) + " restante(s)</p>";
      var f = $(".flash", fc);
      speak(w[0]);
      f.onclick = function () {
        flipped = !flipped;
        f.innerHTML = flipped ? '<div class="w" style="font-size:1.2rem">' + esc(w[1]) + "</div>" + (w[2] ? '<div class="m">' + esc(w[2]) + "</div>" : "") : '<div class="w">' + esc(w[0]) + '</div><div class="m small">toque para ver o significado</div>';
        if (flipped && w[2]) speak(w[2]);
      };
      $("#fc-yes").onclick = function () { known++; i++; card(); };
      $("#fc-no").onclick = function () { again.push(w); i++; card(); };
    }
    card();
  }

  function stepListen(L, stage) {
    var d = L.data, dl = d.dialogue;
    var speakers = []; dl.lines.forEach(function (l) { if (speakers.indexOf(l[0]) < 0) speakers.push(l[0]); });
    stage.innerHTML = '<div class="card"><h3>🎧 ' + esc(dl.title) + "</h3>" +
      '<p class="small muted">1) Ouça o diálogo sem ler. 2) Responda às perguntas. 3) Depois leia o texto e ouça de novo, repetindo cada frase.</p>' +
      '<div class="row"><button class="btn" id="play">▶ Ouvir diálogo</button><button class="btn ghost" id="playslow">🐢 Devagar</button><button class="btn ghost" id="show">Mostrar texto</button></div>' +
      '<div class="dialog hidden-text">' + dl.lines.map(function (l) {
        return '<div class="line">' + speakBtn(l[1]).replace("data-say", 'data-voice="' + speakers.indexOf(l[0]) + '" data-say') + '<span class="who">' + esc(l[0]) + ':</span><span class="txt">' + esc(l[1]) + "</span></div>";
      }).join("") + "</div></div>" +
      '<div id="lq"></div>';
    function playAll(slow) {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      dl.lines.forEach(function (l) { speak(l[1], { queue: true, slow: slow, voice: Math.min(speakers.indexOf(l[0]), Math.max(voices.length - 1, 0)) }); });
    }
    $("#play").onclick = function () { playAll(false); };
    $("#playslow").onclick = function () { playAll(true); };
    $("#show").onclick = function () { $(".dialog", stage).classList.toggle("hidden-text"); };
    var qs = dl.questions.map(function (q, k) { return { t: "mc", q: q[0], o: q[1], a: q[2], ex: q[3] || "", tag: "listen", id: L.id + ":l" + k, lesson: L.id }; });
    var lq = $("#lq");
    lq.innerHTML = '<div class="card"><h3>Perguntas sobre o diálogo</h3><p class="small muted">Responda depois de ouvir. Você pode ouvir quantas vezes quiser.</p><button class="btn" id="startq">Responder perguntas</button></div>';
    $("#startq").onclick = function () {
      runQuiz(lq, qs, {
        mode: "practice", title: "Escuta", onFinish: function (r) {
          $(".dialog", stage).classList.remove("hidden-text");
          lq.innerHTML = '<div class="card"><h3>Escuta: ' + r.right + " de " + r.total + "</h3>" + resultList(r.results) +
            '<p class="small">Agora leia o texto acima e ouça cada frase tocando em 🔊. Repita em voz alta imitando o ritmo.</p>' +
            '<div class="row"><button class="btn ghost" id="again">Refazer</button>' + nextStepLink(L, "listen") + "</div></div>";
          markStep(L, "listen");
          $("#again").onclick = function () { viewLesson(L.id, "listen"); };
        }
      });
    };
    $all("[data-voice]", stage).forEach(function (b) {
      b.removeAttribute("data-say");
      b.onclick = function () { speak(b.parentNode.querySelector(".txt").textContent, { voice: Math.min(+b.dataset.voice, Math.max(voices.length - 1, 0)) }); };
    });
  }

  function stepPractice(L, stage) {
    var items = L.data.practice;
    stage.innerHTML = '<div class="card"><h3>Prática guiada (' + items.length + ' exercícios)</h3><p class="small muted">Correção na hora, com explicação. O que você errar entra na sua revisão. Para liberar o teste, termine a prática.</p><button class="btn" id="go">Começar prática</button></div>';
    $("#go").onclick = function () {
      runQuiz(stage, items, {
        mode: "practice", title: "Prática", onFinish: function (r) {
          markStep(L, "practice");
          stage.innerHTML = '<div class="card"><div class="spread"><h3>Prática concluída</h3><span class="pill ' + (r.score >= 0.8 ? "ok" : "warn") + '">' + r.right + "/" + r.total + "</span></div>" +
            (r.score < 0.8 ? '<p class="tip">Você acertou menos de 80%. Releia a <a href="#/lesson/' + L.id + '/grammar">gramática</a> e refaça a prática antes do teste.</p>' : "") +
            resultList(r.results, true) +
            '<div class="row"><button class="btn ghost" id="redo">Refazer prática</button>' + nextStepLink(L, "practice") + "</div></div>";
          $("#redo").onclick = function () { stepPractice(L, stage); $("#go").click(); };
        }
      });
    };
  }

  function stepSpeak(L, stage) {
    var list = L.data.speaking.sentences, task = L.data.speaking.task;
    var best = {};
    // "type" mode: for places where the student can't speak out loud (remembered per device/profile)
    var typing = S.settings.speakMode === "type";
    var modeBar = '<div class="row seg" role="group" aria-label="Como fazer">' +
      '<button class="btn sm ' + (typing ? "ghost" : "") + '" data-mode="voice">🎙️ Falar</button>' +
      '<button class="btn sm ' + (typing ? "" : "ghost") + '" data-mode="type">⌨️ Escrever (não posso falar agora)</button></div>';
    var intro = typing
      ? '<p class="small muted">Modo escrita: toque em 🔊, ouça a frase e escreva o que ouviu (a frase fica escondida; toque em 👁️ se precisar ver). Meta: 70% ou mais em pelo menos ' + Math.min(4, list.length) + " frases. Quando puder, volte e pratique falando.</p>"
      : SR ? '<p class="small muted">Toque em 🔊 para ouvir o modelo, depois toque em 🎙️ e leia a frase em voz alta. O site compara o que entendeu com a frase. Meta: 70% ou mais em pelo menos ' + Math.min(4, list.length) + " frases.</p>"
        : '<p class="tip">Seu navegador não tem reconhecimento de voz. Use o <b>Google Chrome</b> no celular ou computador para a correção automática, ou toque em <b>⌨️ Escrever</b>. Por enquanto: ouça o modelo, repita em voz alta 3 vezes e marque como feito.</p>';
    stage.innerHTML = '<div class="card"><h3>🎙️ Fala</h3>' + modeBar + intro +
      list.map(function (s, k) {
        if (typing) return '<div class="speak-item" data-k="' + k + '"><div class="row">' + speakBtn(s) + speakBtn(s, "🐢").replace("data-say", "data-slow data-say") +
          '<button class="icon-btn peek" title="Ver frase" aria-label="Ver frase">👁️</button><span class="target" hidden>' + esc(s) + '</span></div>' +
          '<div class="row mt"><input class="txt typed" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Write what you hear..."><button class="btn sm chk">Conferir</button></div>' +
          '<div class="heard small mt"></div></div>';
        return '<div class="speak-item" data-k="' + k + '"><div class="row">' + speakBtn(s) + (SR ? '<button class="icon-btn mic" title="Falar" aria-label="Falar">🎙️</button>' : "") +
          '<span class="target">' + esc(s) + '</span></div><div class="heard small mt"></div></div>';
      }).join("") +
      '<div class="feedback" id="spk-status" hidden></div></div>' +
      (task ? '<div class="card"><h3>Tarefa de fala livre</h3><p>' + task + '</p><p class="small muted">' +
        (typing ? "Escreva sua resposta aqui como rascunho. Quando puder falar, leia em voz alta e grave com o celular." : "Grave com o gravador do celular, ouça e confira: você disse o -s, o artigo, as palavras completas?") + "</p>" +
        (typing ? '<textarea class="txt" id="spk-task" placeholder="Write in English..."></textarea>' : "") + "</div>" : "") +
      '<div class="row">' + (SR || typing ? "" : '<button class="btn" id="selfdone">Repeti todas em voz alta ✓</button>') + '<span id="spk-next"></span></div>';
    $all("[data-mode]", stage).forEach(function (b) {
      b.onclick = function () {
        var m = b.dataset.mode; if ((m === "type") === typing) return;
        if (window.speechSynthesis) speechSynthesis.cancel();
        S.settings.speakMode = m; save(); stepSpeak(L, stage);
      };
    });
    var need = Math.min(4, list.length);
    function status() {
      var good = Object.keys(best).filter(function (k) { return best[k] >= 0.7; }).length;
      var s = $("#spk-status");
      s.hidden = false;
      if (good >= need) {
        s.className = "feedback ok"; s.innerHTML = "✓ Muito bem! " + good + (typing ? " frases escritas corretamente." : " frases com boa pronúncia.");
        markStep(L, "speak"); $("#spk-next").innerHTML = nextStepLink(L, "speak");
      } else { s.className = "feedback"; s.innerHTML = good + " de " + need + " frases com 70% ou mais."; }
    }
    function showScore(out, target, heardText, label) {
      var r = lcsMatch(words(target), words(heardText));
      var shown = target.split(/\s+/).map(function (w, i) { return '<span class="' + (r.hit[i] ? "w-ok" : "w-miss") + '">' + esc(w) + "</span>"; }).join(" ");
      out.innerHTML = '<div>' + label + ': “' + esc(heardText) + '”</div><div>' + shown + ' <b>' + pct(r.score) + "%</b></div>" +
        (r.score < 0.7 ? '<div class="muted">' + (typing ? "As palavras sublinhadas estão faltando ou erradas. Ouça de novo (🐢 é mais devagar) e corrija." : "As palavras sublinhadas não foram entendidas. Ouça o modelo e tente de novo, mais devagar.") + "</div>" : "");
      return r.score;
    }
    if (typing) {
      var draft = LS(L.id).speakTask; if (draft && $("#spk-task")) $("#spk-task").value = draft;
      if ($("#spk-task")) $("#spk-task").oninput = function () { LS(L.id).speakTask = this.value; save(); };
      $all(".speak-item", stage).forEach(function (box) {
        var k = +box.dataset.k, target = list[k], inp = $(".typed", box), out = $(".heard", box);
        $(".peek", box).onclick = function () { var t = $(".target", box); t.hidden = !t.hidden; };
        function check() {
          if (!inp.value.trim()) { inp.focus(); return; }
          best[k] = Math.max(best[k] || 0, showScore(out, target, inp.value.trim(), "Você escreveu"));
          if (best[k] >= 0.7) $(".target", box).hidden = false;
          status();
        }
        $(".chk", box).onclick = check;
        inp.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } };
      });
      if (LS(L.id).steps.speak) $("#spk-next").innerHTML = nextStepLink(L, "speak");
      return;
    }
    if (!SR) {
      $("#selfdone").onclick = function () { markStep(L, "speak"); $("#spk-next").innerHTML = nextStepLink(L, "speak"); };
      return;
    }
    var rec = null, fails = {};
    $all(".speak-item", stage).forEach(function (box) {
      var k = +box.dataset.k, target = list[k], mic = $(".mic", box), out = $(".heard", box);
      mic.onclick = function () {
        if (rec) { try { rec.stop(); } catch (e) {} return; }
        if (window.speechSynthesis) speechSynthesis.cancel();
        mic.classList.add("rec"); out.innerHTML = '<span class="muted">Ouvindo... fale agora.</span>';
        rec = listen(function (alts, err) {
          mic.classList.remove("rec"); rec = null;
          if (!alts.length) { fails[k] = (fails[k] || 0) + 1; return noHear(box, k, err); }
          var tw = words(target), bestAlt = "", bestS = -1;
          alts.forEach(function (a) { var r = lcsMatch(tw, words(a)); if (r.score > bestS) { bestS = r.score; bestAlt = a; } });
          best[k] = Math.max(best[k] || 0, showScore(out, target, bestAlt, "Entendi"));
          status();
        });
      };
    });
    function noHear(box, k, err) {
      var out = $(".heard", box), msg;
      if (err === "retry") msg = "Ajustei o reconhecimento de voz para este aparelho. Toque em 🎙️ de novo e fale logo em seguida.";
      else if (err === "not-allowed" || err === "service-not-allowed")
        msg = "O navegador bloqueou o microfone ou o reconhecimento de voz." + (IOS ? " No iPhone: Ajustes › Apps › Safari › Microfone = Permitir, e Ajustes › Geral › Teclado › Ativar Ditado ligado. Depois recarregue a página." : " Permita o microfone para este site e recarregue a página.");
      else if (err && err !== "start") msg = "O reconhecimento de voz falhou (" + esc(err) + "). Toque em 🎙️ e tente de novo.";
      else msg = "Não ouvi nada. Toque em 🎙️, espere um instante e fale perto do microfone.";
      var manual = (fails[k] >= 2 || err === "not-allowed" || err === "service-not-allowed")
        ? '<div class="mt"><button class="btn sm ghost selfok">Não está funcionando: ouvi o modelo e repeti em voz alta ✓</button></div>' : "";
      out.innerHTML = '<span class="muted">' + msg + "</span>" + manual;
      var b = $(".selfok", out);
      if (b) b.onclick = function () { best[k] = Math.max(best[k] || 0, 0.7); out.innerHTML = '<span class="muted">✓ Marcada como repetida.</span>'; status(); };
    }
    if (LS(L.id).steps.speak) $("#spk-next").innerHTML = nextStepLink(L, "speak");
  }

  function stepWrite(L, stage) {
    var w = L.data.writing;
    stage.innerHTML = '<div class="card"><h3>✍️ Escrita guiada</h3><p>' + w.prompt + '</p><textarea class="txt" id="wtxt" placeholder="Write in English..."></textarea>' +
      '<div class="row mt"><button class="btn" id="wcheck">Conferir</button></div><div id="wres"></div></div>';
    var saved = LS(L.id).writing; if (saved) $("#wtxt").value = saved;
    $("#wcheck").onclick = function () {
      var txt = $("#wtxt").value;
      LS(L.id).writing = txt; save();
      var sentences = txt.split(/[.!?]+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.split(/\s+/).length >= 2; });
      var checks = [{ label: "Pelo menos " + w.min + " frases", ok: sentences.length >= w.min }];
      w.checks.forEach(function (c) { checks.push({ label: c[0], ok: new RegExp(c[1], "i").test(txt) }); });
      checks.push({ label: "\"I\" sempre maiúsculo", ok: !hasLowerI(txt) });
      if (w.avoid) w.avoid.forEach(function (c) { checks.push({ label: c[0], ok: !new RegExp(c[1], c[2] || "i").test(txt) }); });
      var all = checks.every(function (c) { return c.ok; });
      $("#wres").innerHTML = '<h3 class="mt">Checklist</h3><ul class="checklist">' + checks.map(function (c) { return '<li class="' + (c.ok ? "ok" : "no") + '">' + esc(c.label) + "</li>"; }).join("") + "</ul>" +
        (all ? '<div class="feedback ok">✓ Checklist completo. Agora compare com o modelo e corrija o que for diferente.</div>' : '<div class="feedback bad">Ajuste os itens que faltam e confira de novo.</div>') +
        '<h3 class="mt">Texto modelo</h3><div class="card" style="background:var(--brand-soft)">' + esc(w.model).replace(/\n/g, "<br>") + '<div class="mt">' + speakBtn(w.model) + "</div></div>" +
        '<p class="small muted">O checklist confere a estrutura, não cada palavra. Leia seu texto em voz alta e compare com o modelo.</p>' +
        (all ? '<div class="row">' + nextStepLink(L, "write") + "</div>" : "");
      if (all) markStep(L, "write");
    };
  }

  function stepTest(L, stage) {
    var st = LS(L.id), d = L.data;
    if (!st.steps.practice) { stage.innerHTML = '<div class="card">Faça a <a href="#/lesson/' + L.id + '/practice">prática</a> antes do teste.</div>'; return; }
    if (st.needsReview) return reviewBeforeRetry(L, stage);
    var missing = STEPS.filter(function (s) { return s.id !== "test" && !st.steps[s.id]; }).map(function (s) { return s.label.replace(/^\d /, ""); });
    stage.innerHTML = '<div class="card"><h3>📝 Teste da aula</h3><p>' + C.testSize + " questões sorteadas entre " + d.test.length + " possíveis. Você precisa de <b>" + pct(C.passMark) + "%</b> (" + Math.ceil(C.passMark * C.testSize) + " acertos) para liberar a próxima aula.</p>" +
      "<p class=\"small muted\">A correção aparece no fim. Respostas com contração (I'm, isn't) e sem contração valem igual.</p>" +
      (st.passed ? '<p class="pill ok">Você já passou com ' + pct(st.best) + "%. Pode refazer para treinar.</p>" : "") +
      (missing.length ? '<p class="tip">Etapas ainda não feitas: ' + esc(missing.join(", ")) + ". Recomendo concluí-las antes.</p>" : "") +
      '<button class="btn" id="go">Começar teste</button></div>';
    $("#go").onclick = function () {
      var items = pick(d.test, C.testSize, st.lastTest);
      st.lastTest = items.map(function (x) { return x.id; }); save();
      runQuiz(stage, items, {
        mode: "test", title: "Teste · " + d.title, onFinish: function (r) {
          st.attempts++;
          var passed = r.score >= C.passMark;
          st.best = Math.max(st.best || 0, r.score);
          if (passed) {
            st.passed = true; st.needsReview = false; st.steps.test = true;
            (d.vocab || []).forEach(function (v, k) { var id = L.id + ":v" + k; if (!S.srs[id]) S.srs[id] = { box: 1, due: today() + 1 }; });
          } else {
            st.needsReview = true; st.missed = r.results.filter(function (x) { return !x.ok; }).map(function (x) { return x.it.id; });
          }
          save();
          var nextL = levelLessons(L.level)[L.idx + 1];
          stage.innerHTML = '<div class="card center"><div class="result-big" style="color:' + (passed ? "var(--ok)" : "var(--bad)") + '">' + pct(r.score) + "%</div>" +
            "<p>" + r.right + " de " + r.total + " corretas</p>" +
            (passed ? "<h2>🎉 Aprovado! Aula concluída.</h2><p>As palavras desta aula entraram na sua revisão diária.</p>" +
              (nextL ? (nextL.data ? '<a class="btn" href="#/lesson/' + nextL.id + '/grammar">Próxima aula: ' + esc(nextL.title) + " →</a>" : "<p>A próxima aula estará disponível em breve.</p>") :
                '<a class="btn" href="#/exam/' + L.level.id + '">Ir para a prova do nível ' + L.level.name + " →</a>") :
              "<h2>Ainda não foi desta vez</h2><p>Para garantir que você domina o conteúdo, antes de tentar de novo você vai revisar os erros até acertar todos. O próximo teste terá outras questões.</p>" +
              '<button class="btn" id="rev">Revisar meus erros →</button>') + "</div>" +
            '<div class="card"><h3>Correção</h3>' + resultList(r.results) + "</div>";
          if (!passed) $("#rev").onclick = function () { reviewBeforeRetry(L, stage); };
        }
      });
    };
  }

  function reviewBeforeRetry(L, stage) {
    var st = LS(L.id);
    var items = (st.missed || []).map(function (id) { return ITEMS[id]; }).filter(Boolean);
    var tags = {}; items.forEach(function (it) { tags[it.tag] = 1; });
    stage.innerHTML = '<div class="card"><h3>🔁 Revisão obrigatória</h3><p>Você errou ' + items.length + ' questão(ões) no último teste. Faça assim:</p><ol>' +
      '<li>Releia a <a href="#/lesson/' + L.id + '/grammar">gramática</a> com atenção, principalmente: <b>' + esc(Object.keys(tags).map(function (t) { return C.tags[t] || t; }).join(", ")) + "</b>.</li>" +
      "<li>Refaça as questões que errou. Elas voltam até você acertar todas.</li><li>Depois, um teste novo é liberado.</li></ol>" +
      '<button class="btn" id="drill">Refazer meus erros</button></div>';
    $("#drill").onclick = function () {
      runQuiz(stage, shuffle(items), {
        mode: "drill", title: "Revisão dos erros", onFinish: function () {
          st.needsReview = false; st.missed = []; save();
          stage.innerHTML = '<div class="card center"><h2>✓ Erros revisados</h2><p>Teste novo liberado, com questões diferentes.</p><a class="btn" href="#/lesson/' + L.id + '/test">Fazer o teste de novo</a></div>';
        }
      });
    };
  }

  function viewExam(lvId) {
    setNav("map");
    var lv = levelById(lvId);
    if (!lv || !lv.content.exam) { app.innerHTML = '<div class="card">Prova ainda não disponível. <a href="#/map">Voltar</a></div>'; return; }
    var es = ES(lv.id), ex = lv.content.exam;
    if (!examUnlocked(lv) && !es.passed) { app.innerHTML = '<div class="card"><h2>🔒 Prova bloqueada</h2><p>Passe em todas as aulas do ' + lv.name + ' primeiro.</p><a class="btn" href="#/map">Ver o curso</a></div>'; return; }
    var stage;
    app.innerHTML = '<div class="small muted"><a href="#/map">Curso</a> › ' + lv.name + "</div><h1>Prova do nível " + lv.name + '</h1><div id="stage"></div>';
    stage = $("#stage");
    if (es.needsReview) return examReview(lv, stage);
    var nextLv = C.levels[C.levels.indexOf(lv) + 1];
    stage.innerHTML = '<div class="card"><p>' + esc(ex.intro) + "</p><p>" + C.examSize + " questões misturando todas as aulas do nível. Nota mínima: <b>" + pct(C.passMark) + "%</b>.</p>" +
      (es.passed ? '<p class="pill ok">Aprovado com ' + pct(es.best) + "%</p>" : "") +
      '<button class="btn" id="go">Começar prova</button></div>' +
      (ex.speaking ? '<div class="card"><h3>Parte oral (faça em voz alta e grave)</h3><ul>' + ex.speaking.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul></div>" : "");
    $("#go").onclick = function () {
      var pools = levelLessons(lv).map(function (l) { return l.data.test; });
      var per = Math.max(1, Math.floor((C.examSize - Math.min(4, ex.items.length)) / pools.length));
      var items = [];
      pools.forEach(function (p) { items = items.concat(pick(p, per, es.last)); });
      items = items.concat(pick(ex.items, C.examSize - items.length, es.last));
      items = shuffle(items).slice(0, C.examSize);
      es.last = items.map(function (x) { return x.id; }); save();
      runQuiz(stage, items, {
        mode: "test", title: "Prova " + lv.name, onFinish: function (r) {
          es.attempts++;
          var passed = r.score >= C.passMark;
          es.best = Math.max(es.best || 0, r.score);
          if (passed) { es.passed = true; es.needsReview = false; }
          else { es.needsReview = true; es.missed = r.results.filter(function (x) { return !x.ok; }).map(function (x) { return x.it.id; }); }
          save();
          stage.innerHTML = '<div class="card center"><div class="result-big" style="color:' + (passed ? "var(--ok)" : "var(--bad)") + '">' + pct(r.score) + "%</div><p>" + r.right + " de " + r.total + "</p>" +
            (passed ? "<h2>🏆 Nível " + lv.name + " concluído!</h2>" + (nextLv ? (CONTENT[nextLv.id] && CONTENT[nextLv.id].lessons.length ? '<a class="btn" href="#/lesson/' + nextLv.id + '-1/grammar">Começar o ' + nextLv.name + " →</a>" : "<p>O nível " + nextLv.name + " estará disponível em breve.</p>") : "") :
              "<h2>Ainda não</h2><p>Revise os erros e as aulas indicadas. Depois a prova é liberada de novo, com outras questões.</p><button class=\"btn\" id=\"rev\">Revisar →</button>") +
            '</div><div class="card"><h3>Correção</h3>' + resultList(r.results) + "</div>";
          if (!passed) $("#rev").onclick = function () { examReview(lv, stage); };
        }
      });
    };
  }

  function examReview(lv, stage) {
    var es = ES(lv.id);
    var items = (es.missed || []).map(function (id) { return ITEMS[id]; }).filter(Boolean);
    var byLesson = {};
    items.forEach(function (it) { byLesson[it.lesson] = (byLesson[it.lesson] || 0) + 1; });
    var links = Object.keys(byLesson).map(function (id) {
      var L = lessonById(id); if (!L) return "";
      return '<li><a href="#/lesson/' + L.id + '/grammar">Aula ' + (L.idx + 1) + ": " + esc(L.title) + "</a> (" + byLesson[id] + " erro(s))</li>";
    }).join("");
    stage.innerHTML = '<div class="card"><h3>🔁 Revisão antes de refazer a prova</h3>' + (links ? "<p>Releia a gramática destas aulas:</p><ul>" + links + "</ul>" : "") +
      "<p>Depois refaça as questões que errou até acertar todas.</p><button class=\"btn\" id=\"drill\">Refazer meus erros</button></div>";
    $("#drill").onclick = function () {
      runQuiz(stage, shuffle(items), {
        mode: "drill", title: "Revisão da prova", onFinish: function () {
          es.needsReview = false; es.missed = []; save();
          stage.innerHTML = '<div class="card center"><h2>✓ Revisão feita</h2><a class="btn" href="#/exam/' + lv.id + '">Refazer a prova</a></div>';
        }
      });
    };
  }

  function viewReview() {
    setNav("review");
    var due = dueItems();
    var weakTags = weakPoints(10).map(function (w) { return w.t; });
    due.sort(function (a, b) {
      var wa = weakTags.indexOf(ITEMS[a].tag), wb = weakTags.indexOf(ITEMS[b].tag);
      wa = wa < 0 ? 99 : wa; wb = wb < 0 ? 99 : wb;
      return wa - wb || S.srs[a].due - S.srs[b].due;
    });
    var batch = due.slice(0, 20);
    var upcoming = Object.keys(S.srs).length;
    app.innerHTML = "<h1>Revisão espaçada</h1>" +
      '<div class="card"><p>Itens que você errou e palavras das aulas concluídas voltam em intervalos cada vez maiores (1, 3, 7, 14, 30, 60 dias). Errou? Volta para amanhã.</p>' +
      '<p><b>' + due.length + "</b> para hoje · " + upcoming + " itens no sistema</p>" +
      (batch.length ? '<button class="btn" id="go">Revisar ' + batch.length + " itens</button>" : '<p class="pill ok">Tudo em dia! Volte amanhã.</p>') + '</div><div id="stage"></div>';
    if (!batch.length) return;
    $("#go").onclick = function () {
      runQuiz($("#stage"), shuffle(batch.map(function (id) { return ITEMS[id]; })), {
        mode: "review", title: "Revisão", onFinish: function () {
          save();
          $("#stage").innerHTML = '<div class="card center"><h2>✓ Revisão concluída</h2><p>' + (dueItems().length ? "Ainda há itens para hoje." : "Tudo em dia por hoje.") + '</p><a class="btn" href="#/review">' + (dueItems().length ? "Continuar revisando" : "OK") + "</a> <a class=\"btn ghost\" href=\"#/\">Início</a></div>";
        }
      });
      $(".card", app).hidden = true;
    };
  }

  function viewProgress() {
    setNav("progress");
    var html = "<h1>Seu progresso</h1><div class=\"grid2\">" +
      '<div class="card stat"><b>' + LESSONS.filter(function (l) { return LS(l.id).passed; }).length + "/" + LESSONS.length + '</b><span class="muted">aulas aprovadas</span></div>' +
      '<div class="card stat"><b>🔥 ' + streak() + '</b><span class="muted">dias seguidos</span></div>' +
      '<div class="card stat"><b>' + S.days.length + '</b><span class="muted">dias de estudo</span></div>' +
      '<div class="card stat"><b>' + Object.keys(S.srs).length + '</b><span class="muted">itens na revisão</span></div></div>';
    html += '<div class="card"><h3>Notas por aula</h3><div class="table-wrap"><table class="t"><tr><th>Aula</th><th>Melhor nota</th><th>Tentativas</th><th>Status</th></tr>';
    LESSONS.filter(function (l) { return l.data; }).forEach(function (l) {
      var st = LS(l.id);
      html += "<tr><td>" + l.level.name + " · " + (l.idx + 1) + " " + esc(l.title) + "</td><td>" + (st.attempts ? pct(st.best) + "%" : "-") + "</td><td>" + (st.attempts || 0) + "</td><td>" +
        (st.passed ? '<span class="pill ok">aprovada</span>' : lessonUnlocked(l) ? '<span class="pill">em andamento</span>' : '<span class="pill lock">bloqueada</span>') + "</td></tr>";
    });
    C.levels.forEach(function (lv) {
      if (!lv.content.exam) return;
      var es = ES(lv.id);
      html += "<tr><td><b>Prova " + lv.name + "</b></td><td>" + (es.attempts ? pct(es.best) + "%" : "-") + "</td><td>" + (es.attempts || 0) + "</td><td>" + (es.passed ? '<span class="pill ok">aprovado</span>' : '<span class="pill lock">pendente</span>') + "</td></tr>";
    });
    html += "</table></div></div>";
    var tags = Object.keys(S.tagErr).concat(Object.keys(S.tagOk)).filter(function (t, i, a) { return a.indexOf(t) === i; });
    if (tags.length) {
      html += '<div class="card"><h3>Acerto por assunto</h3><div class="table-wrap"><table class="t"><tr><th>Assunto</th><th>Acertos</th><th>Erros</th><th>%</th></tr>';
      tags.sort(function (a, b) { return (S.tagErr[b] || 0) - (S.tagErr[a] || 0); }).forEach(function (t) {
        var o = S.tagOk[t] || 0, e = S.tagErr[t] || 0;
        html += "<tr><td>" + esc(C.tags[t] || t) + "</td><td>" + o + "</td><td>" + e + "</td><td>" + pct(o / (o + e)) + "%</td></tr>";
      });
      html += "</table></div></div>";
    }
    html += '<div class="card"><h3>Áudio</h3><p class="small muted">Velocidade da voz do site.</p><div class="row">' +
      [0.8, 0.95, 1.1].map(function (r) { return '<button class="btn sm ' + (S.settings.rate === r ? "" : "ghost") + '" data-rate="' + r + '">' + (r < 0.9 ? "Mais devagar" : r < 1 ? "Normal" : "Mais rápido") + "</button>"; }).join("") +
      speakBtn("Hi! How's it going? Welcome to Cork.") + "</div>" +
      '<p class="small muted">Voz em uso: ' + esc(voices[0] ? voices[0].name + " (" + voices[0].lang + ")" : "padrão do navegador") + ". Para sotaque irlandês/britânico, instale a voz English (Ireland) ou (UK) no sistema.</p></div>";
    html += '<div class="card"><h3>Backup do progresso</h3><p class="small muted">O progresso é salvo na sua conta e neste navegador. O backup é uma cópia extra, em arquivo.</p>' +
      '<div class="row"><button class="btn" id="exp">Baixar backup</button><label class="btn ghost">Importar backup<input type="file" id="imp" accept="application/json,.json" hidden></label>' +
      '<button class="btn ghost" id="reset" style="color:var(--bad);border-color:var(--bad)">Apagar tudo</button></div></div>';
    app.innerHTML = html;
    $all("[data-rate]").forEach(function (b) { b.onclick = function () { S.settings.rate = +b.dataset.rate; save(); viewProgress(); }; });
    $("#exp").onclick = function () {
      var blob = new Blob([JSON.stringify(S)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "english-for-cork-" + PROFILE.id + "-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a); a.click(); a.remove();
    };
    $("#imp").onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { var s = JSON.parse(rd.result); if (s.v !== 1 || !s.lessons) throw 0; S = s; save(); viewProgress(); }
        catch (err) { e.target.value = ""; $("#exp").insertAdjacentHTML("afterend", '<span class="pill bad">Arquivo inválido</span>'); }
      };
      rd.readAsText(f);
    };
    $("#reset").onclick = function () {
      var b = $("#reset");
      if (b.dataset.sure) { S = blankState(); save(); viewProgress(); return; }
      b.dataset.sure = "1"; b.textContent = "Toque de novo para confirmar";
    };
  }

  /* ---------- profile chooser ---------- */
  function viewProfiles() {
    var last = ""; try { last = localStorage.getItem("efc-last-profile") || ""; } catch (e) {}
    var who = document.getElementById("who"); if (who) who.hidden = true;
    app.innerHTML = '<div class="profiles"><h1>Quem vai estudar agora?</h1>' +
      '<p class="muted">Cada pessoa tem o seu próprio progresso, revisões e provas, salvos na sua conta.</p>' +
      '<div class="profile-list">' + PROFILES.map(function (p) {
        var st = null; try { st = JSON.parse(localStorage.getItem(p.key)); } catch (e) {}
        var done = 0; if (st && st.lessons) for (var k in st.lessons) if (st.lessons[k].passed) done++;
        return '<button class="profile-btn' + (p.id === last ? " last" : "") + '" data-profile="' + p.id + '"><span class="avatar">' + esc(p.name[0]) + '</span>' +
          '<b>' + esc(p.name) + '</b><span class="small muted">' + (done ? done + (done === 1 ? " aula concluída" : " aulas concluídas") : "Começar do zero") + "</span></button>";
      }).join("") + "</div></div>";
    if (window.CURSOS) PROFILES.forEach(function (p) {
      CURSOS.pull("ingles", p.id).then(function (st) {
        var loc = null; try { loc = JSON.parse(localStorage.getItem(p.key)); } catch (e) {}
        st = CURSOS.merge(loc, st);
        var done = 0; if (st && st.lessons) for (var k in st.lessons) if (st.lessons[k].passed) done++;
        var b = $('[data-profile="' + p.id + '"] .small'); if (b && done) b.textContent = done + (done === 1 ? " aula concluída" : " aulas concluídas");
      }, function () {});
    });
    $all("[data-profile]").forEach(function (b) {
      b.onclick = function () {
        setProfile(b.dataset.profile);
        // course text is personalised per person at load time (data/personalize.js)
        if ((window.COURSE_PERSONA || "luan") !== PROFILE.id) { location.reload(); return; }
        route();
      };
    });
  }

  /* ---------- router ---------- */
  function route() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!PROFILE) { viewProfiles(); return; }
    var h = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    if (h[0] === "lesson") viewLesson(h[1], h[2]);
    else if (h[0] === "exam") viewExam(h[1]);
    else if (h[0] === "map") viewMap();
    else if (h[0] === "review") viewReview();
    else if (h[0] === "progress") viewProgress();
    else viewHome();
    updateBadge();
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("click", function (e) {
    if (e.target.closest("#who") && LOCKED) { e.preventDefault(); location.href = "/cursos/"; return; }
    if (e.target.closest("#who")) { e.preventDefault(); setProfile(null); try { sessionStorage.removeItem("efc-profile"); } catch (x) {} viewProfiles(); }
  });
  // same tab (reload) keeps the chosen person; a new visit asks again
  // com login, a conta é a pessoa: sem tela de escolha de perfil
  var LOCKED = PROFILES.some(function (p) { return p.id === ACCOUNT; });
  if (LOCKED) setProfile(ACCOUNT);
  else try { var sp = sessionStorage.getItem("efc-profile"); if (sp) setProfile(sp); } catch (e) {}
  // a link to the page already open (e.g. "retake test") should re-render it
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#']");
    if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  });
  route();

  // exposed for automated checks
  window.__efc = { setProfile: setProfile, normalize: normalize, checkItem: checkItem, ITEMS: ITEMS, LESSONS: LESSONS };
})();
