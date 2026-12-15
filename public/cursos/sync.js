/* /cursos: login partilhado e sincronização do progresso dos cursos.
   Fala direto com a API REST do Supabase (sem SDK, sem CDN). A senha NÃO fica no código:
   ela só existe no Supabase Auth. Aqui ficam apenas a URL do projeto e a chave pública
   (publishable), que foi feita para ficar no navegador; a tabela course_progress tem RLS
   e cada conta só lê e grava as próprias linhas.
   O progresso continua sendo salvo também no localStorage, então o curso funciona offline
   e nada do que já estava no navegador se perde: no login, local e nuvem são mesclados. */
(function () {
  "use strict";
  var URL_ = "https://vzjdctypeyiywhkkytgc.supabase.co";
  var KEY_ = "sb_publishable_HQsppPQGgWwzzJfjsOFAlA_AshEXz0o";
  var SESSION = "cursos-session";
  var DOMAIN = "luanchianelli.com";

  function readSession() { try { return JSON.parse(localStorage.getItem(SESSION)); } catch (e) { return null; } }
  function writeSession(s) { try { if (s) localStorage.setItem(SESSION, JSON.stringify(s)); else localStorage.removeItem(SESSION); } catch (e) {} }
  function toEmail(login) { login = String(login || "").trim().toLowerCase(); return login.indexOf("@") >= 0 ? login : login + "@" + DOMAIN; }

  function authCall(grant, body) {
    return fetch(URL_ + "/auth/v1/token?grant_type=" + grant, {
      method: "POST", headers: { apikey: KEY_, "Content-Type": "application/json" }, body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.access_token) { var e = new Error(j.error_description || j.msg || j.error || ("HTTP " + r.status)); e.status = r.status; throw e; }
        var s = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, user_id: j.user && j.user.id, login: j.user && j.user.email };
        writeSession(s); return s;
      });
    });
  }
  function login(user, pass) { return authCall("password", { email: toEmail(user), password: pass }); }
  function logout() {
    var s = readSession(); writeSession(null);
    if (s) fetch(URL_ + "/auth/v1/logout", { method: "POST", headers: { apikey: KEY_, Authorization: "Bearer " + s.access_token } }).catch(function () {});
  }
  var refreshing = null;
  function token() {
    var s = readSession();
    if (!s) return Promise.reject(new Error("no session"));
    if (s.expires_at - Date.now() > 60000) return Promise.resolve(s);
    if (!refreshing) refreshing = authCall("refresh_token", { refresh_token: s.refresh_token })
      .catch(function (e) { if (e.status === 400 || e.status === 401) writeSession(null); throw e; })
      .then(function (n) { refreshing = null; return n; }, function (e) { refreshing = null; throw e; });
    return refreshing;
  }
  function rest(path, opts) {
    return token().then(function (s) {
      opts = opts || {};
      var h = { apikey: KEY_, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" };
      for (var k in opts.headers || {}) h[k] = opts.headers[k];
      return fetch(URL_ + "/rest/v1/" + path, { method: opts.method || "GET", headers: h, body: opts.body, keepalive: !!opts.keepalive })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
        .then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }

  function pull(course, profile) {
    return rest("course_progress?select=data,updated_at&course=eq." + encodeURIComponent(course) + "&profile=eq." + encodeURIComponent(profile))
      .then(function (rows) { return rows && rows[0] ? rows[0].data : null; });
  }
  function push(course, profile, data, keepalive) {
    return token().then(function (s) {
      return rest("course_progress?on_conflict=user_id,course,profile", {
        method: "POST", keepalive: keepalive,
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({ user_id: s.user_id, course: course, profile: profile, data: data, updated_at: new Date().toISOString() })
      });
    });
  }

  /* Mescla dois estados sem perder progresso: números ficam com o maior, true vence false,
     listas viram a união, objetos são mesclados chave a chave, e textos ficam com o local. */
  function merge(a, b) {
    if (a == null) return b; if (b == null) return a;
    if (Array.isArray(a) && Array.isArray(b)) {
      var seen = {}, out = [];
      a.concat(b).forEach(function (x) { var k = JSON.stringify(x); if (!seen[k]) { seen[k] = 1; out.push(x); } });
      if (out.every(function (x) { return typeof x === "number"; })) out.sort(function (x, y) { return x - y; });
      return out;
    }
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean" && typeof b === "boolean") return a || b;
    if (typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      var o = {}, k;
      for (k in a) o[k] = a[k];
      for (k in b) o[k] = (k in a) ? merge(a[k], b[k]) : b[k];
      return o;
    }
    return a;
  }

  /* Liga um curso à nuvem. opts: { course, profile, get(), set(state), onRemote() }.
     Devolve { save() } para chamar depois de cada save() local. */
  function attach(opts) {
    var timer = null, ready = false, dirty = false;
    function status(t, cls) {
      var el = document.getElementById("sync-status");
      if (el) { el.textContent = t; el.className = "sync-status " + (cls || ""); el.hidden = false; }
    }
    function send(keepalive) {
      if (!ready) { dirty = true; return; }
      clearTimeout(timer); timer = null;
      status("☁ salvando…");
      push(opts.course, opts.profile, opts.get(), keepalive).then(function () { status("☁ salvo na nuvem", "ok"); }, function () { status("☁ offline: salvo só neste navegador", "bad"); });
    }
    status("☁ sincronizando…");
    pull(opts.course, opts.profile).then(function (remote) {
      var local = opts.get(), merged = merge(local, remote);
      if (opts.normalize) merged = opts.normalize(merged);
      ready = true;
      var changedLocal = JSON.stringify(merged) !== JSON.stringify(local);
      var changedRemote = JSON.stringify(merged) !== JSON.stringify(remote);
      if (changedLocal) { opts.set(merged); if (opts.onRemote) opts.onRemote(); }
      if (changedRemote || dirty) send(); else status("☁ salvo na nuvem", "ok");
    }, function () { status("☁ offline: salvo só neste navegador", "bad"); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && timer) send(true); });
    return { save: function () { if (!ready) { dirty = true; return; } clearTimeout(timer); timer = setTimeout(function () { send(false); }, 1500); } };
  }

  /* Página de curso sem login: volta para /cursos, lembrando onde estava. */
  function requireLogin() {
    if (readSession()) return true;
    location.replace("/cursos/?next=" + encodeURIComponent(location.pathname + location.hash));
    return false;
  }

  /* Nome da conta (parte antes do @): "luan", "lorena". */
  function user() { var s = readSession(); return s && s.login ? String(s.login).split("@")[0].toLowerCase() : null; }

  window.CURSOS = { user: user, login: login, logout: logout, session: readSession, pull: pull, push: push, merge: merge, attach: attach, requireLogin: requireLogin };
})();
