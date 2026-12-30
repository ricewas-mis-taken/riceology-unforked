/* Riceology account panel. One account for the launcher, the website and chat.
   RiceAcct.init({ chat, games, exportSaves?, importSaves?, adminUrl? }); RiceAcct.session(); RiceAcct.signIn(name, pw); RiceAcct.register(name, pw); RiceAcct.signOut(); RiceAcct.openPanel(); */
(function () {
  var KEY = "rice-acct", cfg = {}, S = null, listeners = [];
  function $(t, a, kids) { var e = document.createElement(t); a = a || {}; for (var k in a) { if (k === "class") e.className = a[k]; else if (k === "text") e.textContent = a[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), a[k]); else e.setAttribute(k, a[k]); } (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return e; }
  function load() { try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; } }
  function save() { try { if (S) localStorage.setItem(KEY, JSON.stringify(S)); else localStorage.removeItem(KEY); } catch (e) {} }
  function emit() { listeners.forEach(function (f) { try { f(S); } catch (e) {} }); }
  function post(path, body) {
    function go(base) { return fetch(base + "api/" + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
    return go(cfg.chat).catch(function (e) { if (!cfg.alt || cfg.alt === cfg.chat) throw e; return go(cfg.alt).then(function (r) { cfg.chat = cfg.alt; return r; }); });   // primary address unreachable: try the backup address
  }
  function mb(n) { return n >= 1048576 ? (n / 1048576).toFixed(n >= 10485760 ? 0 : 1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function roleLabel(r) { return r === "admin" ? "Admin" : r === "barley" ? "Barley" : "Member"; }
  var A = {
    init: function (c) { cfg = c; if (!cfg.chat.endsWith("/")) cfg.chat += "/"; load(); injectCss(); },
    setChat: function (u, alt) { if (u) cfg.chat = u.endsWith("/") ? u : u + "/"; if (alt) cfg.alt = alt.endsWith("/") ? alt : alt + "/"; },
    setHooks: function (h) { Object.assign(cfg, h); },
    session: function () { return S; },
    signedIn: function () { return !!(S && S.token); },
    onChange: function (f) { listeners.push(f); },
    signIn: function (name, password) { return post("login", { name: name, password: password }).then(function (r) { if (!r.ok) throw new Error(r.msg || "Sign-in failed."); S = { token: r.token, name: r.name, role: r.role || "user" }; save(); emit(); return S; }); },
    register: function (name, password) { return post("register", { name: name, password: password }).then(function (r) { if (!r.ok) throw new Error(r.msg || "Couldn't create the account."); S = { token: r.token, name: r.name, role: "user" }; save(); emit(); return S; }); },
    refresh: function () { if (!S) return Promise.resolve(null); return post("whoami", { token: S.token }).then(function (r) { if (!r.ok) { if (r.err === "auth") { S = null; save(); emit(); } return null; } S.name = r.name; S.role = r.role; save(); emit(); return r; }).catch(function () { return null; }); },
    signOut: function () { var t = S && S.token; S = null; save(); emit(); if (t) post("logout", { token: t }).catch(function () {}); },
    chatHash: function () { return S ? "#st=" + encodeURIComponent(S.token) : ""; },
    openPanel: function () { openPanel(); }
  };
  function injectCss() {
    if (document.getElementById("acct-css")) return;
    var s = document.createElement("style"); s.id = "acct-css";
    s.textContent = "#acct-back{position:fixed;inset:0;z-index:99999;background:rgba(17,17,17,.55);display:grid;place-items:start center;overflow:auto;padding:2rem 1rem}" +
      "#acct{background:var(--paper,#fcfcfa);color:var(--ink,#111);border:3px solid var(--ink,#111);width:min(560px,100%);box-shadow:8px 8px 0 var(--ink,#111);font:16px/1.5 var(--body,system-ui,sans-serif)}" +
      "#acct header{display:flex;align-items:center;gap:.7rem;padding:1rem 1.2rem;border-bottom:3px solid var(--ink,#111)}#acct header h2{margin:0;font:800 1.5rem var(--display,Georgia,serif);flex:1}" +
      "#acct .body{padding:1rem 1.2rem 1.4rem;display:flex;flex-direction:column;gap:1rem}#acct h3{margin:0 0 .4rem;font:800 1.05rem var(--display,Georgia,serif)}" +
      "#acct .chip{display:inline-block;border:2px solid var(--ink,#111);padding:0 .5rem;font:800 .8rem var(--display,Georgia,serif);text-transform:uppercase;letter-spacing:.04em}#acct .chip.barley{background:var(--ink,#111);color:var(--paper,#fcfcfa)}" +
      "#acct .box{border:2px solid var(--ink,#111);padding:.8rem}#acct .row{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}" +
      "#acct input{font:inherit;border:2px solid var(--ink,#111);background:var(--paper,#fcfcfa);color:var(--ink,#111);padding:.5rem .6rem;border-radius:0;min-width:0;flex:1}" +
      "#acct button{font:700 .95rem var(--display,Georgia,serif);border:2px solid var(--ink,#111);background:var(--paper,#fcfcfa);color:var(--ink,#111);padding:.5rem .9rem;border-radius:0;cursor:pointer}#acct button:hover{transform:translate(-2px,-2px);box-shadow:3px 3px 0 var(--ink,#111)}" +
      "#acct button.solid{background:var(--ink,#111);color:var(--paper,#fcfcfa)}#acct button.danger{border-style:dashed}#acct .note{color:var(--smoke,#555);font-size:.9rem;margin:.3rem 0 0}#acct .msg{min-height:1.3em;font-weight:700;font-size:.92rem}#acct .msg.bad:before{content:'\\2715  '}#acct .msg.good:before{content:'\\2713  '}" +
      "#acct table{width:100%;border-collapse:collapse;font-size:.9rem}#acct td,#acct th{border-bottom:1px solid var(--ink,#111);padding:.25rem .3rem;text-align:left}" +
      "#acct .meter{height:10px;border:2px solid var(--ink,#111);margin:.3rem 0}#acct .meter i{display:block;height:100%;background:var(--ink,#111)}";
    document.head.appendChild(s);
  }
  function openPanel() {
    if (!S) return;
    var back = $("div", { id: "acct-back" }), box = $("div", { id: "acct", role: "dialog", "aria-modal": "true", "aria-label": "Account" }), body = $("div", { class: "body" });
    back.addEventListener("click", function (e) { if (e.target === back) back.remove(); });
    box.appendChild($("header", {}, [$("h2", { text: "Account" }), $("button", { text: "Close", onclick: function () { back.remove(); } })])); box.appendChild(body); back.appendChild(box); document.body.appendChild(back);
    var head = $("div", { class: "box" }), dl = $("div", { class: "box" });
    body.appendChild(head); body.appendChild(dl);
    function msgEl() { return $("div", { class: "msg", role: "status" }); }
    function say(el, ok, t) { el.className = "msg " + (ok ? "good" : "bad"); el.textContent = t; }
    function form(title, fields, btn, fn, note) {
      var m = msgEl(), inputs = fields.map(function (f) { return $("input", { type: f[1], placeholder: f[0], "aria-label": f[0], autocomplete: f[2] || "off" }); });
      var b = $("button", { class: "solid", type: "button", text: btn, onclick: function () { b.disabled = true; fn(inputs.map(function (i) { return i.value; }), m).then(function () { inputs.forEach(function (i) { i.value = ""; }); }).catch(function (e) { say(m, false, e.message); }).then(function () { b.disabled = false; }); } });
      var d = $("div", { class: "box" }, [$("h3", { text: title }), $("div", { class: "row" }, inputs.concat([b])), note ? $("p", { class: "note", text: note }) : null, m]); body.appendChild(d); return d;
    }
    function fill(p) {
      head.textContent = "";
      head.appendChild($("div", { class: "row" }, [$("b", { text: p.name, style: "font-size:1.2rem" }), $("span", { class: "chip " + p.role, text: roleLabel(p.role) })]));
      head.appendChild($("p", { class: "note", text: "Member since " + new Date(p.created).toLocaleDateString() + (p.discord ? " · Discord: " + p.discord : "") }));
      dl.textContent = ""; dl.appendChild($("h3", { text: "Downloads" }));
      if (p.limits.unlimited) dl.appendChild($("p", { text: "No download limit. Any game, any size." }));
      else {
        var pct = Math.min(100, Math.round(p.usedToday / 1048576 / p.limits.dayMB * 100));
        dl.appendChild($("p", { text: "Used today: " + mb(p.usedToday) + " of " + p.limits.dayMB + " MB. Single files up to " + p.limits.fileMB + " MB." }));
        dl.appendChild($("div", { class: "meter" }, [$("i", { style: "width:" + pct + "%" })]));
        dl.appendChild($("p", { class: "note", text: "Barley members have no limits. Ask the owner about Barley." }));
      }
    }
    A.refresh().then(function (p) { if (!p) { body.insertBefore($("p", { class: "msg bad", text: "Couldn't reach the server. Showing what is saved on this device." }), body.firstChild); p = { name: S.name, role: S.role, created: Date.now(), discord: "", limits: { unlimited: S.role !== "user", fileMB: 300, dayMB: 1024 }, usedToday: 0, saves: { count: 0, bytes: 0, max: 0 } }; } fill(p);
      form("Change username", [["New username", "text", "username"], ["Your password", "password", "current-password"]], "Change", function (v, m) { return post("account-rename", { token: S.token, newName: v[0], password: v[1] }).then(function (r) { if (!r.ok) throw new Error(r.msg); S.name = r.name; save(); emit(); say(m, true, "You are now " + r.name + "."); p.name = r.name; fill(p); }); }, "Once a day. Chat shows your new name straight away.");
      form("Change password", [["Current password", "password", "current-password"], ["New password (6+ characters)", "password", "new-password"]], "Change", function (v, m) { return post("account-password", { token: S.token, oldPassword: v[0], newPassword: v[1] }).then(function (r) { if (!r.ok) throw new Error(r.msg); say(m, true, "Password changed. Your other devices were signed out."); }); });
      var dform = form("Discord", [["Your Discord username", "text"]], "Save", function (v, m) { return post("account-discord", { token: S.token, discord: v[0] }).then(function (r) { if (!r.ok) throw new Error(r.msg); say(m, true, r.discord ? "Linked to " + r.discord + "." + (r.webhook ? " Your saves will be posted to the Riceology server." : "") : "Unlinked."); }); }, "Link your Discord name if you are in the Riceology server. Saves you back up are also posted there, so you can find them if you lose this device. Leave it empty to unlink.");
      if (p.discord) dform.querySelector("input").placeholder = "Linked: " + p.discord + " (type a new one or leave empty to unlink)";
      // saves
      var sm = msgEl(), sb = $("div", { class: "box" }, [$("h3", { text: "Saves in your account" })]);
      var list = $("div"); sb.appendChild(list);
      function authFetch(path, init) { init = init || {}; init.headers = Object.assign({ authorization: "Bearer " + S.token }, init.headers || {}); return fetch(cfg.chat + "api/" + path, init); }
      function loadSaves() {
        authFetch("saves").then(function (r) { return r.json(); }).then(function (r) {
          list.textContent = ""; if (!r.ok) { list.appendChild($("p", { class: "note", text: r.msg || "Saves are not available right now." })); return; }
          list.appendChild($("p", { class: "note", text: r.count + " save" + (r.count === 1 ? "" : "s") + " · " + mb(r.bytes) + " of " + mb(r.max) }));
          if (r.saves.length) { var t = $("table", {}, [$("tr", {}, [$("th", { text: "Game" }), $("th", { text: "Name" }), $("th", { text: "Size" }), $("th", { text: "Saved" }), $("th")])]);
            r.saves.forEach(function (x) { t.appendChild($("tr", {}, [$("td", { text: x.slug }), $("td", { text: x.name }), $("td", { text: mb(x.size) }), $("td", { text: new Date(x.ts).toLocaleString() }), $("td", {}, [$("button", { text: "Delete", onclick: function () { authFetch("saves/" + x.slug + "/" + encodeURIComponent(x.name), { method: "DELETE" }).then(loadSaves); } })])])); });
            list.appendChild(t); }
        }).catch(function () { list.textContent = "Couldn't load saves."; });
      }
      if (cfg.exportSaves) {
        sb.appendChild($("div", { class: "row" }, [
          $("button", { class: "solid", text: "Back up my saves", onclick: function () { say(sm, true, "Backing up…"); cfg.exportSaves().then(function (txt) { var buf = new TextEncoder().encode(txt); return authFetch("saves/account/launcher-backup", { method: "PUT", body: buf }).then(function (r) { return r.json(); }); }).then(function (r) { if (!r.ok) throw new Error(r.msg || "Backup failed."); say(sm, true, "Saved " + mb(r.size) + " to your account."); loadSaves(); }).catch(function (e) { say(sm, false, e.message); }); } }),
          $("button", { text: "Restore from my account", onclick: function () { if (!confirm("Replace the saves on this device with the backup in your account?")) return; say(sm, true, "Restoring…"); authFetch("saves/account/launcher-backup").then(function (r) { if (!r.ok) throw new Error("There is no backup in your account yet."); return r.arrayBuffer(); }).then(function (b) { return cfg.importSaves(new TextDecoder().decode(b)); }).then(function () { say(sm, true, "Restored. Open a game to continue."); }).catch(function (e) { say(sm, false, e.message); }); } })]));
        sb.appendChild($("p", { class: "note", text: "A backup holds the progress of every game on this device. The newest backup replaces the one before it." }));
      } else sb.appendChild($("p", { class: "note", text: "Open the launcher to back up or restore your game progress." }));
      sb.appendChild(sm); body.appendChild(sb); loadSaves();
      if (p.role === "admin") {
        var ab = $("div", { class: "box" }, [$("h3", { text: "Admin" })]), am = msgEl(); ab.appendChild(am); body.appendChild(ab);
        post("admin-summary", { token: S.token }).then(function (r) { if (!r.ok) return; ab.insertBefore($("p", { text: r.total + " accounts · " + (r.byRole.map(function (x) { return x.n + " " + x.role; }).join(", ")) + " · " + r.active7 + " active this week · " + r.discordLinked + " with Discord · " + (r.sumCheck ? "counts add up" : "COUNTS DO NOT ADD UP") }), am); });
        if (cfg.adminUrl) ab.appendChild($("div", { class: "row" }, [$("button", { class: "solid", text: "Open admin tools", onclick: function () { window.open(cfg.adminUrl, "_blank", "noopener"); } })]));
      }
      form("Delete account", [["Your password", "password", "current-password"]], "Delete forever", function (v, m) { if (!confirm("Delete this account and its saved backups? This can't be undone.")) return Promise.resolve(); return post("account-delete", { token: S.token, password: v[0] }).then(function (r) { if (!r.ok) throw new Error(r.msg); A.signOut(); back.remove(); }); }, "Removes your sign-in and the saves stored in your account. Your chat messages stay but show as a deleted user.").querySelector("button").classList.add("danger");
      body.appendChild($("div", { class: "row" }, [$("button", { text: "Sign out", onclick: function () { A.signOut(); back.remove(); } })]));
    });
  }
  // "What's new" list. entries: [{v, date, title, items[]}], newest first.
  A.showChangelog = function (entries, heading) {
    injectCss();
    var back = $("div", { id: "acct-back" }), box = $("div", { id: "acct", role: "dialog", "aria-modal": "true", "aria-label": heading || "What's new" }), body = $("div", { class: "body" });
    back.addEventListener("click", function (e) { if (e.target === back) back.remove(); });
    box.appendChild($("header", {}, [$("h2", { text: heading || "What's new" }), $("button", { text: "Close", onclick: function () { back.remove(); } })])); box.appendChild(body);
    entries.forEach(function (e) { var ul = $("ul", { style: "margin:.3rem 0 0;padding-left:1.2rem" }, e.items.map(function (t) { return $("li", { text: t, style: "margin:.2rem 0" }); }));
      body.appendChild($("div", { class: "box" }, [$("div", { class: "row" }, [$("b", { text: "Version " + e.v, style: "font-size:1.1rem" }), $("span", { class: "chip", text: e.title }), $("span", { class: "note", text: e.date })]), ul])); });
    if (!entries.length) body.appendChild($("p", { text: "Nothing new to show." }));
    back.appendChild(box); document.body.appendChild(back);
  };
  // Sign in / create account dialog (the launcher has its own full-page gate; the website uses this).
  A.openSignIn = function (done) {
    injectCss();
    var mode = "in", back = $("div", { id: "acct-back" }), box = $("div", { id: "acct", role: "dialog", "aria-modal": "true", "aria-label": "Sign in" }), body = $("div", { class: "body" });
    back.addEventListener("click", function (e) { if (e.target === back) back.remove(); });
    var name = $("input", { type: "text", placeholder: "Username", "aria-label": "Username", autocomplete: "username", autocapitalize: "off", spellcheck: "false" }), pw = $("input", { type: "password", placeholder: "Password", "aria-label": "Password", autocomplete: "current-password" }), m = $("div", { class: "msg", role: "alert" });
    var tin = $("button", { type: "button", class: "solid", text: "Sign in" }), tup = $("button", { type: "button", text: "Create account" }), go = $("button", { type: "button", class: "solid", text: "Sign in" });
    function set(x) { mode = x; tin.className = x === "in" ? "solid" : ""; tup.className = x === "up" ? "solid" : ""; go.textContent = x === "in" ? "Sign in" : "Create account"; pw.autocomplete = x === "up" ? "new-password" : "current-password"; m.textContent = ""; }
    tin.onclick = function () { set("in"); }; tup.onclick = function () { set("up"); };
    function submit() { if (!name.value.trim() || !pw.value) { m.className = "msg bad"; m.textContent = "Type a username and password."; return; } go.disabled = true;
      (mode === "up" ? A.register : A.signIn)(name.value.trim(), pw.value).then(function () { back.remove(); if (done) done(S); }).catch(function (e) { m.className = "msg bad"; m.textContent = /failed to fetch|networkerror|load failed/i.test(e.message) ? "Couldn't reach the server. Try again." : e.message; pw.value = ""; }).then(function () { go.disabled = false; }); }
    go.onclick = submit; pw.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); }); name.addEventListener("keydown", function (e) { if (e.key === "Enter") pw.focus(); });
    box.appendChild($("header", {}, [$("h2", { text: "Riceology account" }), $("button", { text: "Close", onclick: function () { back.remove(); } })]));
    body.appendChild($("div", { class: "row" }, [tin, tup])); body.appendChild($("p", { class: "note", text: "One account for the launcher, the website and school chat." })); body.appendChild(name); body.appendChild(pw); body.appendChild(go); body.appendChild(m);
    box.appendChild(body); back.appendChild(box); document.body.appendChild(back); name.focus();
  };
  window.RiceAcct = A;
})();
