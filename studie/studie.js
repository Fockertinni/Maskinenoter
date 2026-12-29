/* Maskinenoter: studieværktøjer på alle sider.
   Hentes automatisk af auth/vagt.js, så ingen sider skal rettes for at få dem.

   - Studiebar nederst til venstre: søg, gem som favorit, markér som læst, "Fandt du en fejl?", Profil
   - Søgning i alle noter (studie/data/soeg.json, bygges af studie/byg.py)
   - Fremskridt (tabellen laest), favoritter (favoritter) og quizsvar (quizstatus + quizsvar) gemmes på profilen i Supabase
   - Forsiden får "Fortsæt hvor du slap", favoritter, fremskridt pr. fag og genveje til eksamenstilstand, flashcards og formelsamling
   - Installérbar app (manifest.webmanifest + sw.js) med offline-visning af sider man har åbnet

   Uden login (tom auth/config.js) virker alt stadig, men kun i browseren.
   Quizsiderne fra noter/kilde/byg.py bruger de globale navne NOGLE, QUIZ, gemt og bygQuiz (kortsider: ALLE og tegn).
   Omdøbes de i skabelonerne, skal de også rettes her. */
(function () {
  "use strict";
  if (window.mnStudie) return;
  var mig = document.currentScript;
  var ROD = ((mig && mig.src) || "").replace(/studie\/studie\.js(\?.*)?$/, "");
  function rel() {
    var h = location.href;
    return h.indexOf(ROD) === 0 ? h.slice(ROD.length) : location.pathname.replace(/^\//, "") + location.search + location.hash;
  }
  var FIL = rel().split(/[?#]/)[0] || "index.html";
  if (FIL === "") FIL = "index.html";
  var ER_INDEX = FIL === "index.html";
  var ER_STUDIE = FIL.indexOf("studie/") === 0;
  var ER_LAB = /^modeller\/[^/]+\/lab\d+\.html$/.test(FIL);
  if (/^(admin|login)\.html$/.test(FIL)) return;

  var rawSet = Storage.prototype.setItem;
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { rawSet.call(localStorage, k, JSON.stringify(v)); } catch (e) {} }
  function glob(navn) { try { return new Function("return typeof " + navn + " !== 'undefined' ? " + navn + " : undefined")(); } catch (e) { return undefined; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renTekst(html) { var d = document.createElement("div"); d.innerHTML = html || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function klar(fn) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }
  function titel() { return (document.title || "").replace(/ · Maskinenoter$/, "").slice(0, 200); }
  // Sti til favorit og "fortsæt": filen + ?vis=... (uden fra/navn/del, som kun styrer tilbage-linket)
  function stiMedVis() {
    if (ER_INDEX) return "index.html" + location.hash;
    var v = new URLSearchParams(location.search).get("vis");
    return FIL + (v ? "?vis=" + encodeURIComponent(v) : "");
  }
  var filAf = function (u) { return String(u || "").split(/[?#]/)[0]; };

  /* ------------------------------------------------------------------ login */
  var authLoefter = [];
  function medAuth(fn) { if (window.mnAuth) fn(window.mnAuth); else authLoefter.push(fn); }
  document.addEventListener("mn-auth", function (e) { var l = authLoefter; authLoefter = []; l.forEach(function (fn) { fn(e.detail); }); });
  function uid() { return window.mnAuth && window.mnAuth.bruger && window.mnAuth.bruger.id; }

  /* ------------------------------------------------------------------ tema */
  // Lyst/mørkt er fjernet: alle sider står i det normale mørke tema. Et gammelt valg ryddes væk.
  try { localStorage.removeItem("mn-s-tema"); } catch (e) {}

  /* ------------------------------------------------------------------ data: læst og favoritter */
  var D = { laest: new Set(lsGet("mn-s-laest", [])), fav: lsGet("mn-s-fav", []) };
  var lyttere = [];
  function aendret() { lsSet("mn-s-laest", Array.from(D.laest)); lsSet("mn-s-fav", D.fav); lyttere.forEach(function (fn) { try { fn(); } catch (e) {} }); }
  // Ændringer lægges i kø, så de også kommer med, hvis man er offline eller endnu ikke logget ind
  function koe(op) { var q = lsGet("mn-s-koe", []); q.push(op); lsSet("mn-s-koe", q.slice(-500)); toem(); }
  var toemmer = false;
  function toem() {
    if (toemmer || !window.mnAuth) return;
    var k = window.mnAuth.klient, id = uid(), q = lsGet("mn-s-koe", []);
    if (!q.length) return;
    toemmer = true;
    var o = q[0], p;
    if (o.t === "laest") p = o.op === "+" ? k.from("laest").upsert({ bruger_id: id, sti: o.sti }, { onConflict: "bruger_id,sti", ignoreDuplicates: true }) : k.from("laest").delete().eq("sti", o.sti);
    else p = o.op === "+" ? k.from("favoritter").upsert({ bruger_id: id, sti: o.sti, titel: o.titel || null }, { onConflict: "bruger_id,sti" }) : k.from("favoritter").delete().eq("sti", o.sti);
    p.then(function (r) {
      toemmer = false;
      if (r.error) { console.warn("Maskinenoter: kunne ikke gemme", r.error.message); return; }
      var q2 = lsGet("mn-s-koe", []); q2.shift(); lsSet("mn-s-koe", q2); toem();
    }, function () { toemmer = false; });
  }
  var hentet = null;
  function hentServer() {
    if (hentet) return hentet;
    hentet = new Promise(function (ok) {
      medAuth(function (a) {
        Promise.all([
          a.klient.from("laest").select("sti"),
          a.klient.from("favoritter").select("sti,titel,oprettet").order("oprettet", { ascending: false }),
        ]).then(function (r) {
          var koe = lsGet("mn-s-koe", []);
          if (!r[0].error) {
            D.laest = new Set(r[0].data.map(function (x) { return x.sti; }));
            koe.forEach(function (o) { if (o.t === "laest") { if (o.op === "+") D.laest.add(o.sti); else D.laest.delete(o.sti); } });
          }
          if (!r[1].error) {
            D.fav = r[1].data.map(function (x) { return { sti: x.sti, titel: x.titel }; });
            koe.forEach(function (o) {
              if (o.t !== "fav") return;
              D.fav = D.fav.filter(function (f) { return f.sti !== o.sti; });
              if (o.op === "+") D.fav.unshift({ sti: o.sti, titel: o.titel });
            });
          }
          aendret(); toem(); ok();
        }, function () { ok(); });
      });
    });
    return hentet;
  }
  function erLaest(fil) { return D.laest.has(fil); }
  function saetLaest(filer, ja) {
    [].concat(filer).forEach(function (f) {
      if (ja && !D.laest.has(f)) { D.laest.add(f); koe({ t: "laest", op: "+", sti: f }); }
      if (!ja && D.laest.has(f)) { D.laest.delete(f); koe({ t: "laest", op: "-", sti: f }); }
    });
    aendret();
  }
  function erFav(sti) { return D.fav.some(function (f) { return f.sti === sti; }); }
  function saetFav(sti, navn, ja) {
    D.fav = D.fav.filter(function (f) { return f.sti !== sti; });
    if (ja) D.fav.unshift({ sti: sti, titel: navn });
    koe({ t: "fav", op: ja ? "+" : "-", sti: sti, titel: navn });
    aendret();
  }

  /* ------------------------------------------------------------------ fortsæt hvor du slap */
  function husk() {
    if (ER_INDEX || ER_STUDIE) return;
    var l = lsGet("mn-s-sidst", []).filter(function (x) { return filAf(x.sti) !== FIL; });
    l.unshift({ sti: rel().replace(/[?&]mnfind=[^&#]*/, "").replace(/#.*$/, ""), titel: titel(), t: Date.now() });
    lsSet("mn-s-sidst", l.slice(0, 12));
  }
  function hentSidste(n) {
    var lokal = lsGet("mn-s-sidst", []);
    return new Promise(function (ok) {
      if (!window.mnAuth) return ok(lokal.slice(0, n));
      window.mnAuth.klient.from("sidevisninger").select("sti,titel,tidspunkt").order("tidspunkt", { ascending: false }).limit(60).then(function (r) {
        var alle = lokal.slice();
        if (!r.error) r.data.forEach(function (v) { alle.push({ sti: v.sti, titel: (v.titel || "").replace(/ · Maskinenoter$/, ""), t: Date.parse(v.tidspunkt) }); });
        alle.sort(function (a, b) { return b.t - a.t; });
        var set = {}, ud = [];
        alle.forEach(function (x) {
          var f = filAf(x.sti);
          if (!f || /^(index|login|admin)\.html$/.test(f) || f.indexOf("studie/") === 0 || set[f]) return;
          set[f] = 1; ud.push(x);
        });
        ok(ud.slice(0, n));
      }, function () { ok(lokal.slice(0, n)); });
    });
  }

  /* ------------------------------------------------------------------ quizsvar på profilen */
  function erQuizNoegle(k) { return typeof k === "string" && /^mn-(?!s-)[a-z0-9]+-[a-z0-9-]+$/.test(k); }
  function faerdig(g, s) { return !!g && (!s || s.valg ? true : !!(g.ok || g.forsog >= 2 || g.opgivet)); }
  function statistik(k, data) {
    var QUIZ = glob("QUIZ"), ALLE = glob("ALLE"), r = 0, b = 0, n = 0;
    if (data && data.vurd) { // kortside: sad/øv
      Object.keys(data.vurd).forEach(function (x) { b++; if (data.vurd[x] === "sad") r++; });
      n = Array.isArray(ALLE) ? ALLE.length : b;
    } else if (data) {
      Object.keys(data).forEach(function (i) { var s = Array.isArray(QUIZ) ? QUIZ[i] : null; if (faerdig(data[i], s)) { b++; if (data[i].ok) r++; } });
      n = Array.isArray(QUIZ) ? QUIZ.length : b;
    }
    return { rigtige: r, besvaret: b, antal: n };
  }
  var quizTimer = {};
  function quizAendret(k, gammelTekst, nyTekst) {
    lsSet("mn-s-tid:" + k, Date.now());
    var gammel = {}, ny = {};
    try { gammel = JSON.parse(gammelTekst || "{}") || {}; } catch (e) {}
    try { ny = JSON.parse(nyTekst || "{}") || {}; } catch (e) {}
    // én række i quizsvar pr. spørgsmål, der lige er blevet færdigt (til quizstatistikken)
    var QUIZ = glob("QUIZ"), NOGLE = glob("NOGLE");
    if (k === NOGLE && Array.isArray(QUIZ) && !ny.vurd) {
      var raekker = [];
      Object.keys(ny).forEach(function (i) {
        var s = QUIZ[i];
        if (s && faerdig(ny[i], s) && !faerdig(gammel[i], s))
          raekker.push({ sti: FIL, nr: +i, spoergsmaal: renTekst(s.q).slice(0, 300), rigtigt: !!ny[i].ok, forsoeg: ny[i].forsog || 1 });
      });
      if (raekker.length) medAuth(function (a) { a.klient.from("quizsvar").insert(raekker).then(function (r) { if (r.error) console.warn("Maskinenoter: quizsvar", r.error.message); }); });
    }
    clearTimeout(quizTimer[k]);
    quizTimer[k] = setTimeout(function () { gemQuiz(k, ny); }, 1200);
  }
  function gemQuiz(k, data) {
    medAuth(function (a) {
      var st = statistik(k, data);
      a.klient.from("quizstatus").upsert({ bruger_id: a.bruger.id, noegle: k, sti: FIL, data: data, rigtige: st.rigtige, besvaret: st.besvaret, antal: st.antal, opdateret: new Date().toISOString() }, { onConflict: "bruger_id,noegle" })
        .then(function (r) { if (r.error) console.warn("Maskinenoter: quizstatus", r.error.message); });
    });
  }
  // Fang quizsidernes localStorage.setItem, så svarene også gemmes på profilen
  Storage.prototype.setItem = function (k, v) {
    var hold = this === window.localStorage && erQuizNoegle(k), gammel = null;
    if (hold) { try { gammel = this.getItem(k); } catch (e) {} }
    rawSet.call(this, k, v);
    if (hold && gammel !== String(v)) { try { quizAendret(k, gammel, String(v)); } catch (e) {} }
  };
  // Hent svarene fra profilen, hvis de er nyere end dem i browseren (fx fra en anden enhed)
  function gendanQuiz() {
    var NOGLE = glob("NOGLE");
    if (!erQuizNoegle(NOGLE)) return;
    medAuth(function (a) {
      a.klient.from("quizstatus").select("data,opdateret").eq("noegle", NOGLE).maybeSingle().then(function (r) {
        if (r.error || !r.data) return;
        var lokalTid = lsGet("mn-s-tid:" + NOGLE, 0), lokal = null;
        try { lokal = localStorage.getItem(NOGLE); } catch (e) {}
        var tom = !lokal || lokal === "{}" || lokal === '{"vurd":{},"pos":0}';
        if (!tom && Date.parse(r.data.opdateret) <= lokalTid) {
          if (!lokalTid) gemQuiz(NOGLE, JSON.parse(lokal)); // ældre svar fra før profilen: send dem op
          return;
        }
        var tekst = JSON.stringify(r.data.data);
        if (tekst === lokal) return;
        try { rawSet.call(localStorage, NOGLE, tekst); } catch (e) {}
        lsSet("mn-s-tid:" + NOGLE, Date.parse(r.data.opdateret));
        try {
          new Function("d", "if (typeof ALLE !== 'undefined') { gemt = Object.assign({ vurd: {}, pos: 0 }, d); if (typeof tegn === 'function') tegn(); }" +
            " else { gemt = d; if (typeof bygQuiz === 'function' && QUIZ.length) bygQuiz(); }")(r.data.data);
        } catch (e) {}
      });
    });
  }

  /* ------------------------------------------------------------------ stil */
  var IK = {
    soeg: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    stjerne: '<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8Z"/>',
    flueben: '<circle cx="12" cy="12" r="9"/><path d="m8 12.4 2.7 2.7L16.3 9.5"/>',
    tilbage: '<path d="M15 5l-7 7 7 7"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    maane: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>',
    mere: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
    luk: '<path d="M6 6l12 12M18 6 6 18"/>',
    ur: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/>',
    kort: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/>',
    formel: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-3"/><rect x="7" y="14" width="10" height="7"/>',
    ned: '<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/>',
    app: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
    gentag: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  };
  function ik(k) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IK[k] || "") + "</svg>"; }

  var CSS = '\
.mn-ui{--mn-bg:#122130;--mn-bg2:#182a3c;--mn-fg:#eef2f6;--mn-mut:#9aa7b4;--mn-line:#2a3f56;--mn-acc:#f08a35;--mn-ok:#4cc97f;--mn-shadow:0 10px 30px rgba(0,0,0,.45);font:15px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,Roboto,Arial,sans-serif;color:var(--mn-fg);-webkit-font-smoothing:antialiased}\
html[data-theme="light"] .mn-ui{--mn-bg:#ffffff;--mn-bg2:#f0f2f5;--mn-fg:#1d1d1f;--mn-mut:#5e6670;--mn-line:#d6dbe1;--mn-acc:#c4621a;--mn-ok:#1f8a48;--mn-shadow:0 8px 26px rgba(0,0,0,.14)}\
.mn-ui *{box-sizing:border-box}\
.mn-bar{position:fixed;z-index:900;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:var(--mn-bg);border:1px solid var(--mn-line);box-shadow:var(--mn-shadow)}\
.mn-bar button,.mn-bar a{display:inline-flex;align-items:center;gap:6px;height:40px;min-width:40px;justify-content:center;padding:0 10px;border:0;border-radius:999px;background:none;color:var(--mn-fg);font:600 13px/1 inherit;font-family:inherit;text-decoration:none;cursor:pointer;white-space:nowrap}\
.mn-bar button:hover,.mn-bar a:hover{background:var(--mn-bg2)}\
.mn-bar [aria-pressed="true"]{color:var(--mn-acc)}\
.mn-bar [data-a="laest"][aria-pressed="true"]{color:var(--mn-ok)}\
.mn-bar [aria-pressed="true"] svg{fill:currentColor;fill-opacity:.18}\
.mn-bar .lbl{display:none}\
@media (min-width:900px){.mn-bar:not(.mini) .lbl{display:inline}}\
.mn-bar.mini>:not([data-a="mere"]):not(.mn-tilbage){display:none}\
.mn-bar .mn-tilbage{display:none}\
@media (max-width:720px),(max-height:500px){.mn-bar .mn-tilbage{display:inline-flex;height:44px;padding:0 14px 0 8px;font-size:15px;background:var(--mn-bg2)}.mn-bar.mini [data-a="mere"]{height:44px;min-width:44px}.mn-bar:not(.mini) .mn-tilbage{padding:0 6px}.mn-bar:not(.mini) .mn-tilbage span{display:none}}\
.mn-bar:not(.mini) [data-a="mere"]{display:none}\
.mn-ui :focus-visible{outline:3px solid #5ea2ff;outline-offset:2px}\
.mn-ov{position:fixed;inset:0;z-index:1000;background:rgba(3,8,13,.6);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);display:flex;align-items:flex-start;justify-content:center;padding:max(16px,6vh) 16px 16px}\
.mn-ov[hidden]{display:none}\
.mn-box{width:min(720px,100%);max-height:calc(100vh - max(32px,12vh));display:flex;flex-direction:column;background:var(--mn-bg);border:1px solid var(--mn-line);border-radius:18px;box-shadow:var(--mn-shadow);overflow:hidden}\
.mn-box header{flex-shrink:0;display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--mn-line)}\
.mn-box header input{flex:1;min-width:0;font:500 17px/1.3 inherit;font-family:inherit;color:var(--mn-fg);background:none;border:0;outline:0;padding:6px 2px}\
.mn-box header svg{color:var(--mn-mut);flex-shrink:0}\
.mn-x{border:0;background:var(--mn-bg2);color:var(--mn-fg);border-radius:999px;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;flex-shrink:0}\
.mn-chips{flex-shrink:0;display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid var(--mn-line);overflow-x:auto;scrollbar-width:none}\
.mn-chips button{flex-shrink:0;border:1px solid var(--mn-line);background:none;color:var(--mn-mut);border-radius:999px;padding:5px 11px;font:600 12.5px/1 inherit;font-family:inherit;cursor:pointer}\
.mn-chips button[aria-pressed="true"]{background:var(--mn-fg);color:var(--mn-bg);border-color:var(--mn-fg)}\
.mn-res{overflow-y:auto;padding:6px;-webkit-overflow-scrolling:touch}\
.mn-res a{display:block;padding:10px 12px;border-radius:12px;color:var(--mn-fg);text-decoration:none}\
.mn-res a:hover,.mn-res a.valgt{background:var(--mn-bg2)}\
.mn-res .sti{font-size:12px;color:var(--mn-mut);margin-bottom:2px}\
.mn-res .h{font-weight:650}\
.mn-res .x{font-size:13.5px;color:var(--mn-mut);margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\
.mn-res mark{background:rgba(240,138,53,.28);color:inherit;border-radius:3px;padding:0 1px}\
.mn-tom{padding:22px 16px;color:var(--mn-mut);text-align:center}\
.mn-form{padding:16px;display:grid;gap:12px;overflow-y:auto}\
.mn-form p{margin:0;color:var(--mn-mut)}\
.mn-form textarea{width:100%;min-height:130px;resize:vertical;font:15px/1.45 inherit;font-family:inherit;color:var(--mn-fg);background:var(--mn-bg2);border:1px solid var(--mn-line);border-radius:12px;padding:10px 12px}\
.mn-seg{display:inline-flex;padding:3px;border-radius:11px;background:var(--mn-bg2);gap:2px;justify-self:start}\
.mn-seg button{border:0;background:none;color:var(--mn-mut);font:600 13.5px/1 inherit;font-family:inherit;padding:8px 12px;border-radius:8px;cursor:pointer}\
.mn-seg button[aria-pressed="true"]{background:var(--mn-bg);color:var(--mn-fg);box-shadow:0 1px 3px rgba(0,0,0,.2)}\
.mn-knap{justify-self:start;border:0;border-radius:11px;padding:10px 16px;background:var(--mn-acc);color:#1a0e04;font:700 14px/1 inherit;font-family:inherit;cursor:pointer}\
.mn-knap:disabled{opacity:.5;cursor:default}\
.mn-ok{padding:12px 14px;border-radius:12px;background:rgba(76,201,127,.14);color:var(--mn-fg)}\
.mn-fejltekst{color:#ff8a7a;font-size:14px}\
.mn-toast{position:fixed;z-index:1100;left:50%;bottom:calc(70px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--mn-fg);color:var(--mn-bg);padding:9px 15px;border-radius:999px;font:600 14px/1.2 inherit;box-shadow:var(--mn-shadow);pointer-events:none}\
.mn-fundet{animation:mnFund 2.4s ease;border-radius:6px}\
@keyframes mnFund{0%,40%{background:rgba(240,138,53,.35);box-shadow:0 0 0 6px rgba(240,138,53,.35)}100%{background:transparent;box-shadow:none}}\
h2,h3,h4{scroll-margin-top:84px}\
body.mn-har-bar{padding-bottom:64px}\
/* popup-beskeder (nyhed, privatliv, labs, emnetræk) løftes fri af bjælken; admins "Rediger side" ligger også dér på telefon */\
body.mn-har-bar{--mn-loeft:calc(78px + env(safe-area-inset-bottom,0px))}\
@media (max-width:720px){body.mn-har-bar:has(.mnr-knap){--mn-loeft:calc(134px + env(safe-area-inset-bottom,0px))}}\
body.mn-har-bar :is(.mnf-ny,#mn-privat,#toast.toast,.mn-toast,p#besked.mn-popup){bottom:var(--mn-loeft)!important}\
@media print{.mn-ui,.mn-bar{display:none!important}}\
/* forsiden */\
.mn-studie{position:relative;z-index:2;padding-block:0 4rem;max-width:1240px}\
.mn-studie h2{margin:0 0 1rem;font-size:.8rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--mn-mut)}\
.mn-sbtn{display:flex;align-items:center;gap:12px;width:100%;padding:16px 18px;border-radius:18px;background:var(--mn-bg);border:1px solid var(--mn-line);color:var(--mn-mut);font:500 17px/1.2 inherit;font-family:inherit;text-align:left;cursor:text;box-shadow:var(--mn-shadow)}\
.mn-sbtn kbd{margin-left:auto;font:600 12px/1 inherit;font-family:inherit;border:1px solid var(--mn-line);border-radius:6px;padding:4px 7px}\
.mn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:16px}\
.mn-kort{padding:18px;border-radius:20px;background:var(--mn-bg);border:1px solid var(--mn-line);min-width:0}\
.mn-kort h3{margin:0 0 .8rem;font-size:1rem;font-weight:650;letter-spacing:-.01em}\
.mn-fort{display:block;padding:14px;border-radius:14px;background:var(--mn-bg2);text-decoration:none;color:var(--mn-fg)}\
.mn-fort:hover{outline:1px solid var(--mn-acc)}\
.mn-fort small{display:block;color:var(--mn-mut);font-size:12.5px;margin-bottom:3px}\
.mn-fort b{font-weight:650}\
.mn-liste{list-style:none;margin:.6rem 0 0;padding:0;display:grid;gap:2px}\
.mn-liste a{display:flex;gap:8px;align-items:baseline;padding:7px 8px;border-radius:10px;color:var(--mn-fg);text-decoration:none;font-size:14.5px}\
.mn-liste a:hover{background:var(--mn-bg2)}\
.mn-liste a span{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\
.mn-liste small{margin-left:auto;color:var(--mn-mut);font-size:12px;flex-shrink:0}\
.mn-mut{color:var(--mn-mut);font-size:14px;margin:0}\
.mn-prog{display:grid;gap:12px}\
.mn-prog a{display:block;text-decoration:none;color:var(--mn-fg)}\
.mn-prog .top{display:flex;justify-content:space-between;gap:8px;font-size:14px;margin-bottom:5px}\
.mn-prog .top span:last-child{white-space:nowrap;color:var(--mn-mut);font-variant-numeric:tabular-nums}\
.mn-barre{height:8px;border-radius:99px;background:var(--mn-bg2);overflow:hidden}\
.mn-barre i{display:block;height:100%;border-radius:99px;background:var(--mn-ok);min-width:2px}\
.mn-vaerk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\
.mn-vaerk a,.mn-vaerk button{display:flex;align-items:center;gap:9px;padding:11px 12px;border-radius:12px;background:var(--mn-bg2);border:0;color:var(--mn-fg);text-decoration:none;font:600 14px/1.2 inherit;font-family:inherit;cursor:pointer;text-align:left}\
.mn-vaerk a:hover,.mn-vaerk button:hover{outline:1px solid var(--mn-acc)}\
.mn-vaerk svg{color:var(--mn-acc);flex-shrink:0}\
.mn-studie .mn-vaerk{grid-template-columns:minmax(0,1fr)}\
.mn-fagvaerk{margin-top:1.4rem;display:grid;gap:14px;max-width:760px}\
.mn-fagvaerk .mn-vaerk{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}\
.mn-emneknap{margin-top:1.4rem;display:flex;flex-wrap:wrap;gap:8px}\
.mn-emneknap button{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;border:1px solid var(--mn-line);background:var(--mn-bg);color:var(--mn-fg);font:600 14px/1 inherit;font-family:inherit;cursor:pointer}\
.mn-emneknap button[aria-pressed="true"]{border-color:var(--mn-ok);color:var(--mn-ok)}\
.mn-emneknap button[data-a="fav"][aria-pressed="true"]{border-color:var(--mn-acc);color:var(--mn-acc)}\
.mn-emneknap [aria-pressed="true"] svg{fill:currentColor;fill-opacity:.18}\
.tile{position:relative}\
.mn-tjek{position:absolute;top:10px;right:10px;width:24px;height:24px;border-radius:50%;background:var(--mn-ok,#4cc97f);color:#06210f;display:grid;place-items:center}\
.mn-tjek svg{width:15px;height:15px}\
';

  /* ------------------------------------------------------------------ hjælpere til UI */
  function toast(t) {
    var el = document.createElement("div"); el.className = "mn-ui mn-toast"; el.textContent = t; el.setAttribute("role", "status");
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2200);
  }
  function overlay(html, onLuk) {
    var ov = document.createElement("div"); ov.className = "mn-ui mn-ov";
    ov.innerHTML = '<div class="mn-box" role="dialog" aria-modal="true">' + html + "</div>";
    var foer = document.activeElement;
    function luk() { ov.remove(); document.removeEventListener("keydown", tast, true); if (onLuk) onLuk(); if (foer && foer.focus) foer.focus(); }
    function tast(e) { if (e.key === "Escape") { e.preventDefault(); luk(); } }
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("[data-luk]")) luk(); });
    document.addEventListener("keydown", tast, true);
    document.body.appendChild(ov);
    return { el: ov, luk: luk };
  }

  /* ------------------------------------------------------------------ søgning */
  var soegData = null;
  function hentJson(navn) {
    return fetch(ROD + "studie/data/" + navn, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-̂̄-̇̉-̩]/g, "").normalize("NFC"); }
  function aabnSoeg(start) {
    if (document.querySelector(".mn-ov[data-soeg]")) return;
    var o = overlay('<header>' + ik("soeg") + '<input type="search" placeholder="Søg i alle noter, formler og begreber" aria-label="Søg" autocomplete="off" spellcheck="false"><button class="mn-x" data-luk aria-label="Luk">' + ik("luk") + '</button></header><div class="mn-chips" hidden></div><div class="mn-res" role="listbox"><div class="mn-tom">Henter søgeindeks…</div></div>');
    o.el.setAttribute("data-soeg", "");
    var inp = o.el.querySelector("input"), res = o.el.querySelector(".mn-res"), chips = o.el.querySelector(".mn-chips");
    var fagValg = lsGet("mn-s-soegfag", ""), fagNavn = {}, valgt = 0, hits = [];
    inp.value = start || ""; setTimeout(function () { inp.focus(); }, 30);
    var p = soegData ? Promise.resolve(soegData) : Promise.all([hentJson("soeg.json"), hentJson("fag.json")]).then(function (r) {
      soegData = { a: r[0].map(function (x) { x.n = norm(x.h + " " + x.e + " " + x.x); x.nh = norm(x.h); x.ne = norm(x.e); return x; }), fag: r[1] }; return soegData;
    });
    p.then(function (d) {
      Object.keys(d.fag).forEach(function (k) { fagNavn[k] = d.fag[k].navn; });
      var fagMedData = []; d.a.forEach(function (x) { if (fagMedData.indexOf(x.f) < 0) fagMedData.push(x.f); });
      chips.hidden = false;
      chips.innerHTML = '<button data-f="">Alle fag</button>' + fagMedData.map(function (f) { return '<button data-f="' + esc(f) + '">' + esc(fagNavn[f] || f) + "</button>"; }).join("");
      function tegnChips() { [].forEach.call(chips.children, function (b) { b.setAttribute("aria-pressed", b.dataset.f === fagValg); }); }
      chips.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; fagValg = b.dataset.f; lsSet("mn-s-soegfag", fagValg); tegnChips(); kør(); });
      tegnChips(); kør();
    }, function () { res.innerHTML = '<div class="mn-tom">Søgningen kunne ikke hentes. Er du offline?</div>'; });
    function marker(tekst, ord) {
      var t = esc(tekst);
      ord.forEach(function (w) { if (w.length < 2) return; t = t.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); });
      return t;
    }
    function uddrag(x, ord) {
      var n = x.toLowerCase(), i = -1;
      for (var j = 0; j < ord.length && i < 0; j++) i = n.indexOf(ord[j]);
      if (i < 60) return x.slice(0, 190);
      return "…" + x.slice(i - 50, i + 140);
    }
    function kør() {
      if (!soegData) return;
      var q = norm(inp.value.trim()), ord = q.split(/\s+/).filter(Boolean);
      if (!ord.length) { res.innerHTML = '<div class="mn-tom">Skriv et ord, en formel eller et begreb, fx <em>kortslutningsstrøm</em>, <em>COP</em> eller <em>dækningsbidrag</em>.</div>'; hits = []; return; }
      hits = [];
      soegData.a.forEach(function (x) {
        if (fagValg && x.f !== fagValg) return;
        for (var i = 0; i < ord.length; i++) if (x.n.indexOf(ord[i]) < 0) return;
        var s = 0;
        ord.forEach(function (w) { if (x.nh.indexOf(w) >= 0) s += 6; if (x.ne.indexOf(w) >= 0) s += 3; s += Math.min(4, x.n.split(w).length - 1); });
        if (x.n.indexOf(q) >= 0) s += 5;
        if (x.f === "el2" || x.f === glob("NU")) s += 0;
        hits.push({ x: x, s: s });
      });
      hits.sort(function (a, b) { return b.s - a.s; });
      hits = hits.slice(0, 60); valgt = 0;
      var ordR = inp.value.trim().split(/\s+/).filter(Boolean);
      res.innerHTML = hits.length ? hits.map(function (h, i) {
        var x = h.x, url = ROD + x.u + (x.v ? "?vis=" + x.v : "") + (x.h ? (x.v ? "&" : "?") + "mnfind=" + encodeURIComponent(x.h) : "");
        return '<a role="option" href="' + esc(url) + '" class="' + (i === 0 ? "valgt" : "") + '"><div class="sti">' + esc((fagNavn[x.f] || x.f) + " · " + x.e) + (x.v === "formler" ? " · Formler" : "") +
          '</div><div class="h">' + marker(x.h || x.e, ordR) + '</div><div class="x">' + marker(uddrag(x.x, ord), ordR) + "</div></a>";
      }).join("") : '<div class="mn-tom">Ingen resultater for “' + esc(inp.value.trim()) + '”' + (fagValg ? ' i ' + esc(fagNavn[fagValg] || fagValg) + '. Prøv “Alle fag”.' : ".") + "</div>";
    }
    var t = null;
    inp.addEventListener("input", function () { clearTimeout(t); t = setTimeout(kør, 90); });
    inp.addEventListener("keydown", function (e) {
      var as = res.querySelectorAll("a");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); if (!as.length) return;
        as[valgt] && as[valgt].classList.remove("valgt");
        valgt = (valgt + (e.key === "ArrowDown" ? 1 : as.length - 1)) % as.length;
        as[valgt].classList.add("valgt"); as[valgt].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && as[valgt]) { e.preventDefault(); location.href = as[valgt].href; }
    });
  }
  // Fra et søgeresultat: rul til overskriften og blink den
  function findOverskrift() {
    var m = new URLSearchParams(location.search).get("mnfind");
    if (!m) return;
    var maal = norm(m).trim(), forsoeg = 0;
    (function prov() {
      if (document.getElementById("mn-skjul") && forsoeg++ < 40) return setTimeout(prov, 150);
      var hs = document.querySelectorAll("h1,h2,h3,h4,summary"), hit = null;
      for (var i = 0; i < hs.length && !hit; i++) if (hs[i].offsetParent && norm(hs[i].textContent).trim() === maal) hit = hs[i];
      for (i = 0; i < hs.length && !hit; i++) if (hs[i].offsetParent && norm(hs[i].textContent).indexOf(maal) >= 0) hit = hs[i];
      if (!hit) return;
      hit.scrollIntoView({ block: "start" });
      try { var u = new URL(location.href); u.searchParams.delete("mnfind"); history.replaceState(history.state, "", u); } catch (e) {}
      hit.classList.add("mn-fundet"); setTimeout(function () { hit.classList.remove("mn-fundet"); }, 2600);
    })();
  }

  /* ------------------------------------------------------------------ "Fandt du en fejl?" */
  function aabnFejl() {
    var markeret = String(window.getSelection ? window.getSelection() : "").trim().slice(0, 400);
    var o = overlay('<header><b style="flex:1">Fandt du en fejl?</b><button class="mn-x" data-luk aria-label="Luk">' + ik("luk") + '</button></header>' +
      '<form class="mn-form"><p>Skriv hvad der er galt, eller hvad du savner. Det bliver rettet så hurtigt som muligt.</p>' +
      '<div class="mn-seg" role="group" aria-label="Type"><button type="button" data-t="fejl" aria-pressed="true">Fejl i noterne</button><button type="button" data-t="oenske" aria-pressed="false">Ønske eller idé</button></div>' +
      '<textarea required maxlength="1800" placeholder="Fx: Formlen for Q i afsnittet om effekt mangler sin φ."></textarea>' +
      '<div class="mn-fejltekst" hidden></div><button class="mn-knap" type="submit">Send</button></form>');
    var type = "fejl", f = o.el.querySelector("form"), ta = f.querySelector("textarea"), fejl = f.querySelector(".mn-fejltekst");
    if (markeret) ta.value = "Om teksten: “" + markeret + "”\n\n";
    setTimeout(function () { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 30);
    f.querySelector(".mn-seg").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; type = b.dataset.t;
      [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === b); });
      ta.placeholder = type === "fejl" ? "Fx: Formlen for Q i afsnittet om effekt mangler sin φ." : "Fx: Det ville hjælpe med et regneeksempel på kortslutningsstrøm.";
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var tekst = ta.value.trim(); if (!tekst) return ta.focus();
      if (!window.mnAuth) { fejl.hidden = false; fejl.textContent = "Du skal være logget ind for at sende en besked."; return; }
      var knap = f.querySelector(".mn-knap"); knap.disabled = true; knap.textContent = "Sender…";
      window.mnAuth.klient.from("fejlmeldinger").insert({ type: type, sti: rel().replace(/[?&]mnfind=[^&#]*/, "").slice(0, 500), titel: titel(), tekst: tekst.slice(0, 2000) }).then(function (r) {
        if (r.error) { knap.disabled = false; knap.textContent = "Send"; fejl.hidden = false; fejl.textContent = "Beskeden kunne ikke sendes (" + r.error.message + "). Prøv igen senere."; return; }
        f.innerHTML = '<div class="mn-ok"><b>Tak!</b> Det bliver rettet så hurtigt som muligt.</div><button class="mn-knap" type="button" data-luk>Luk</button>';
      }, function () { knap.disabled = false; knap.textContent = "Send"; fejl.hidden = false; fejl.textContent = "Ingen forbindelse. Prøv igen."; });
    });
  }

  /* ------------------------------------------------------------------ studiebaren */
  var bar = null, baraaben = false;
  // Tilbage-knappen på telefoner: følger sidens egen tilbage-knap, så den altid ender samme sted.
  // På forsidens skærme går den ét trin op: emne -> fag -> semester -> forside.
  function niveauOp() {
    var d = location.hash.slice(1).split("-");
    if (!/^m\d$/.test(d[0])) return "";
    return "#" + (d.length > 1 ? d.slice(0, -1).join("-") : "start");
  }
  function gaaTilbage() {
    if (ER_INDEX) { location.hash = niveauOp() || "#start"; return; }
    var a = document.referrer.indexOf(ROD) === 0 && document.querySelector('.top a[href^="javascript:history"]');
    a = a || document.querySelector("a.tilbage, .solo-bar a, #el2-back, .top a");
    if (a) a.click(); else location.href = ROD + "index.html";
  }
  function tegnBar() {
    if (!bar) return;
    var sti = stiMedVis(), side = !ER_INDEX && !ER_STUDIE;
    var h = (ER_INDEX && !niveauOp() ? "" : '<button type="button" class="mn-tilbage" data-a="tilbage" aria-label="Tilbage">' + ik("tilbage") + "<span>Tilbage</span></button>") +
      '<button type="button" data-a="mere" aria-label="Studieværktøjer" aria-expanded="false">' + ik("mere") + "</button>" +
      '<button type="button" data-a="soeg" aria-label="Søg i alle noter" title="Søg i alle noter ( / )">' + ik("soeg") + '<span class="lbl">Søg</span></button>';
    if (side) {
      h += '<button type="button" data-a="fav" aria-pressed="' + erFav(sti) + '" title="Gem som favorit på forsiden">' + ik("stjerne") + '<span class="lbl">' + (erFav(sti) ? "Gemt" : "Gem") + "</span></button>";
      h += '<button type="button" data-a="laest" aria-pressed="' + erLaest(FIL) + '" title="Markér siden som læst">' + ik("flueben") + '<span class="lbl">' + (erLaest(FIL) ? "Læst" : "Markér læst") + "</span></button>";
    }
    h += '<button type="button" data-a="fejl" title="Fandt du en fejl? Skriv det her">' + ik("flag") + '<span class="lbl">Fejl?</span></button>';
    if (FIL !== "profil.html") h += '<a href="' + ROD + 'profil.html" title="Din profil: fremskridt, eksamener, quizresultater og favoritter">' + ik("person") + '<span class="lbl">Profil</span></a>';
    bar.innerHTML = h;
    var mini = (ER_LAB || innerWidth < 600) && !baraaben;
    bar.classList.toggle("mini", mini);
  }
  function lavBar() {
    if (bar) return;
    bar = document.createElement("div"); bar.className = "mn-ui mn-bar"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Studieværktøjer");
    document.body.appendChild(bar); document.body.classList.add("mn-har-bar");
    tegnBar();
    if (ER_INDEX) addEventListener("hashchange", tegnBar);
    addEventListener("resize", function () { var m = (ER_LAB || innerWidth < 600) && !baraaben; if (m !== bar.classList.contains("mini")) tegnBar(); });
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]"); if (!b) return;
      var a = b.dataset.a, sti = stiMedVis();
      if (a === "tilbage") gaaTilbage();
      else if (a === "mere") { baraaben = true; tegnBar(); var f = bar.querySelector('[data-a="soeg"]'); if (f) f.focus(); }
      else if (a === "soeg") aabnSoeg();
      else if (a === "fejl") aabnFejl();
      else if (a === "fav") { var ja = !erFav(sti); saetFav(sti, titel(), ja); toast(ja ? "Gemt som favorit. Du finder den på forsiden." : "Fjernet fra favoritter"); }
      else if (a === "laest") { var j = !erLaest(FIL); saetLaest(FIL, j); toast(j ? "Markeret som læst" : "Ikke længere markeret som læst"); }
    });
    lyttere.push(tegnBar);
  }

  /* ------------------------------------------------------------------ forsiden (index.html) */
  function SEM() { return glob("SEMESTRE") || []; }
  var DELE_ORDEN = ["eksamen", "kort", "noter", "formler", "labnoter", "simulation", "tegning", "modeller", "forstaaelse", "quiz"];
  function emneFiler(e) {
    var ud = [];
    DELE_ORDEN.concat(Object.keys(e.dele || {})).forEach(function (k) { var u = e.dele && e.dele[k]; if (u) { u = filAf(u); if (ud.indexOf(u) < 0) ud.push(u); } });
    return ud;
  }
  function emneLaest(e) { return emneFiler(e).some(erLaest); }
  function fagFremskridt(f) {
    var em = (f.emner || []).filter(function (e) { return emneFiler(e).length; });
    var l = em.filter(emneLaest).length;
    return { laest: l, antal: em.length, pct: em.length ? Math.round(100 * l / em.length) : 0 };
  }
  function barre(p) { return '<div class="mn-barre" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>'; }
  function navnPaaSti(sti) {
    var f = filAf(sti), ud = null;
    SEM().forEach(function (s) { s.fag.forEach(function (fg) { (fg.emner || []).forEach(function (e) { if (emneFiler(e).indexOf(f) >= 0 && !ud) ud = { fag: fg.navn, emne: e.navn }; }); }); });
    return ud;
  }
  function delNavn(sti) {
    var v = (String(sti).match(/[?&]vis=([a-z]+)/) || [])[1];
    return { noter: "Noter", formler: "Formler", quiz: "Quiz", test: "Quiz", forstaa: "Forståelse", sim: "Simulation" }[v] || (/-eksamen\.html/.test(sti) ? "Eksamen" : "");
  }
  var installEvt = null;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; tegnForside(); });
  function erInstalleret() { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; }
  function erIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }

  var sektion = null;
  function tegnForside() {
    if (!ER_INDEX) return;
    var L = document.getElementById("landing"); if (!L) return;
    if (!sektion) {
      sektion = document.createElement("section"); sektion.className = "mn-ui mn-studie wrap"; sektion.setAttribute("aria-label", "Dit studie");
      L.appendChild(sektion);
      sektion.addEventListener("click", function (e) {
        var b = e.target.closest("[data-a]"); if (!b) return;
        if (b.dataset.a === "soeg") aabnSoeg();
        if (b.dataset.a === "install") installer();
      });
    }
    var NU = glob("NU") || 5, sem = SEM().filter(function (s) { return s.n === NU; })[0];
    var fagMed = sem ? sem.fag.filter(function (f) { return f.emner && f.emner.length; }) : [];
    var appKnap = erInstalleret() ? "" : (installEvt || erIOS()) ? '<button type="button" data-a="install">' + ik("app") + "Installér som app</button>" : "";
    sektion.innerHTML =
      '<button type="button" class="mn-sbtn" data-a="soeg">' + ik("soeg") + 'Søg i alle noter, formler og begreber<kbd>/</kbd></button>' +
      '<div class="mn-grid">' +
      '<div class="mn-kort" id="mn-fortsaet"><h3>Fortsæt hvor du slap</h3><p class="mn-mut">Henter…</p></div>' +
      '<div class="mn-kort"><h3>Dit fremskridt · ' + NU + '. semester</h3><div class="mn-prog">' + (fagMed.length ? fagMed.map(function (f) {
        var p = fagFremskridt(f);
        return '<a href="#m' + NU + "-" + f.id + '"><div class="top"><span>' + esc(f.navn) + "</span><span>" + p.laest + " af " + p.antal + "</span></div>" + barre(p.pct) + "</a>";
      }).join("") : '<p class="mn-mut">Ingen fag endnu.</p>') + '</div><p class="mn-mut" style="margin-top:.8rem">Markér en side som læst med ' + ik("flueben").replace('width="20" height="20"', 'width="15" height="15" style="vertical-align:-2px"') + " i bunden af siden.</p></div>" +
      '<div class="mn-kort"><h3>Favoritter</h3>' + (D.fav.length ? '<ul class="mn-liste">' + D.fav.slice(0, 8).map(function (f) {
        return '<li><a href="' + esc(ROD + f.sti) + '">' + ik("stjerne").replace('width="20" height="20"', 'width="15" height="15"') + "<span>" + esc(f.titel || f.sti) + "</span><small>" + esc(delNavn(f.sti)) + "</small></a></li>";
      }).join("") + "</ul>" : '<p class="mn-mut">Tryk på stjernen i bunden af en side for at gemme den her.</p>') + "</div>" +
      '<div class="mn-kort"><h3>Øv dig</h3><div class="mn-vaerk">' +
      '<a href="' + ROD + 'studie/oev.html">' + ik("ur") + "Eksamenstilstand</a>" +
      '<a href="' + ROD + 'studie/kort.html">' + ik("kort") + "Flashcards</a>" +
      '<a href="' + ROD + 'studie/formelsamling.html">' + ik("print") + "Formelsamling</a>" +
      '<a href="' + ROD + 'studie/mine.html">' + ik("person") + "Mit studie</a>" + appKnap +
      "</div></div></div>";
    hentSidste(4).then(function (l) {
      var el = document.getElementById("mn-fortsaet"); if (!el) return;
      if (!l.length) { el.innerHTML = '<h3>Fortsæt hvor du slap</h3><p class="mn-mut">Her kommer de sider, du sidst har læst.</p>'; return; }
      var f = l[0], nv = navnPaaSti(f.sti);
      el.innerHTML = '<h3>Fortsæt hvor du slap</h3><a class="mn-fort" href="' + esc(ROD + f.sti) + '"><small>' + esc(nv ? nv.fag : "Senest") + (delNavn(f.sti) ? " · " + esc(delNavn(f.sti)) : "") + "</small><b>" + esc(f.titel.split(" · ")[0] || f.sti) + "</b></a>" +
        (l.length > 1 ? '<ul class="mn-liste">' + l.slice(1).map(function (x) { return '<li><a href="' + esc(ROD + x.sti) + '"><span>' + esc(x.titel.split(" · ")[0] || x.sti) + "</span><small>" + esc(delNavn(x.sti)) + "</small></a></li>"; }).join("") + "</ul>" : "");
    });
  }
  function installer() {
    if (installEvt) { installEvt.prompt(); installEvt.userChoice.then(function () { installEvt = null; tegnForside(); }); return; }
    var o = overlay('<header><b style="flex:1">Installér Maskinenoter</b><button class="mn-x" data-luk aria-label="Luk">' + ik("luk") + '</button></header><div class="mn-form">' +
      "<p>På iPhone og iPad: tryk på <b>Del</b>-knappen i Safari (firkanten med pilen op), og vælg <b>Føj til hjemmeskærm</b>.</p>" +
      "<p>Så ligger siden som en app, og de sider du har åbnet, kan læses uden net.</p></div>");
    return o;
  }

  // Fag- og emneskærme på forsiden: fremskridt, værktøjer og læst-markering
  function findFagEmne() {
    var h = decodeURIComponent(location.hash.slice(1)).split("-"), s = null, f = null, e = null;
    if (!/^m\d$/.test(h[0] || "")) return {};
    SEM().forEach(function (x) { if (x.n === +h[0].slice(1)) s = x; });
    if (s && h[1]) s.fag.forEach(function (x) { if (x.id === h[1]) f = x; });
    if (f && h[2]) (f.emner || []).forEach(function (x) { if (x.id === h[2]) e = x; });
    return { s: s, f: f, e: e };
  }
  function pyntSkaerm() {
    if (!ER_INDEX) return;
    var sc = document.getElementById("screen"); if (!sc || !sc.firstElementChild || sc.querySelector(".mn-fagvaerk,.mn-emneknap")) return;
    var x = findFagEmne(), h1 = sc.querySelector("h1");
    if (!x.f || !h1) return;
    var anker = sc.querySelector(".meta") || sc.querySelector(".intro") || h1;
    if (!x.e && !(x.f.emner || []).length) return;   // tomt fag (M6-M9): intet at vise fremskridt for
    if (!x.e && location.hash.slice(1).split("-").length === 2) {
      var p = fagFremskridt(x.f), fid = encodeURIComponent(x.f.id);
      var harQuiz = !!x.f.quiz;
      var div = document.createElement("div"); div.className = "mn-ui mn-fagvaerk";
      div.innerHTML = '<div><div class="mn-prog"><div class="top" style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:5px"><span>Dit fremskridt</span><span style="color:var(--mn-mut)">' + p.laest + " af " + p.antal + " emner læst</span></div>" + barre(p.pct) + "</div></div>" +
        '<div class="mn-vaerk">' +
        (harQuiz ? '<a href="' + ROD + "studie/oev.html?fag=" + fid + '">' + ik("ur") + "Eksamenstilstand på tid</a>" : "") +
        (harQuiz ? '<a href="' + ROD + "studie/oev.html?fag=" + fid + '&kun=fejl">' + ik("gentag") + "Øv dem du svarede forkert på</a>" : "") +
        '<a href="' + ROD + "studie/kort.html?fag=" + fid + '">' + ik("kort") + "Flashcards</a>" +
        '<a href="' + ROD + "studie/formelsamling.html?fag=" + fid + '">' + ik("print") + "Formelsamling til print</a>" +
        ("caches" in window ? '<button type="button" data-a="offline">' + ik("ned") + "Gem faget offline</button>" : "") +
        "</div>";
      anker.after(div);
      var ob = div.querySelector('[data-a="offline"]');
      if (ob) ob.addEventListener("click", function () { gemOffline(x.f, ob); });
      // flueben på læste emner
      sc.querySelectorAll(".tiles a.tile").forEach(function (a) {
        var id = (a.getAttribute("href") || "").split("-")[2], em = (x.f.emner || []).filter(function (e) { return e.id === id; })[0];
        if (em && emneLaest(em) && !a.querySelector(".mn-tjek")) a.insertAdjacentHTML("beforeend", '<span class="mn-tjek" title="Læst">' + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 12.5 4 4 8-9"/></svg></span>');
      });
    } else if (x.e) {
      var filer = emneFiler(x.e), favSti = "index.html#" + location.hash.slice(1);
      var d2 = document.createElement("div"); d2.className = "mn-ui mn-emneknap";
      function tegn2() {
        var l = emneLaest(x.e), fv = erFav(favSti);
        d2.innerHTML = '<button type="button" data-a="laest" aria-pressed="' + l + '">' + ik("flueben") + (l ? "Læst" : "Markér emnet som læst") + "</button>" +
          '<button type="button" data-a="fav" aria-pressed="' + fv + '">' + ik("stjerne") + (fv ? "Gemt som favorit" : "Gem som favorit") + "</button>";
      }
      tegn2();
      d2.addEventListener("click", function (e) {
        var b = e.target.closest("[data-a]"); if (!b) return;
        if (b.dataset.a === "laest") { if (emneLaest(x.e)) saetLaest(filer, false); else saetLaest(filer[0], true); }
        else saetFav(favSti, x.e.navn + " · " + x.f.navn, !erFav(favSti));
        tegn2();
      });
      anker.after(d2);
    }
  }
  function gemOffline(f, knap) {
    var urls = [ROD + "index.html", ROD + "hav.css"];
    (f.emner || []).forEach(function (e) { emneFiler(e).forEach(function (u) { urls.push(ROD + u); }); });
    urls = urls.filter(function (u, i) { return urls.indexOf(u) === i; });
    var mapper = {}; urls.forEach(function (u) { var m = u.match(/^(.*\/(?:noter|modeller)\/[^/]+\/)/); if (m) mapper[m[1]] = 1; });
    Object.keys(mapper).forEach(function (m) { if (/noter\/(el1|el2|term|stud)\/$/.test(m)) urls.push(m + "modeller.js"); if (/noter\/pa1\/$/.test(m)) { urls.push(m + "pa1.js", m + "pa1.css"); } });
    knap.disabled = true; var n = 0;
    caches.open("mn-sider").then(function (c) {
      return Promise.all(urls.map(function (u) { return fetch(u).then(function (r) { if (r.ok) { n++; knap.lastChild.textContent = "Gemmer… " + n + "/" + urls.length; return c.put(u, r); } }).catch(function () {}); }));
    }).then(function () { knap.lastChild.textContent = "Gemt offline (" + n + " filer)"; toast("Faget kan nu læses uden net"); }, function () { knap.disabled = false; knap.lastChild.textContent = "Kunne ikke gemme"; });
  }

  /* ------------------------------------------------------------------ app (PWA) */
  function app() {
    if (!document.querySelector('link[rel="manifest"]')) {
      var l = document.createElement("link"); l.rel = "manifest"; l.href = ROD + "manifest.webmanifest"; document.head.appendChild(l);
    }
    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      var a = document.createElement("link"); a.rel = "apple-touch-icon"; a.href = ROD + "studie/ikon/180.png"; document.head.appendChild(a);
    }
    if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register(ROD + "sw.js").catch(function () {});
  }

  /* ------------------------------------------------------------------ start */
  window.mnStudie = {
    ROD: ROD, ik: ik, esc: esc, lsGet: lsGet, lsSet: lsSet, medAuth: medAuth, hentJson: hentJson, toast: toast,
    D: D, erLaest: erLaest, saetLaest: saetLaest, erFav: erFav, saetFav: saetFav, hentServer: hentServer, lyt: function (fn) { lyttere.push(fn); },
    aabnSoeg: aabnSoeg, aabnFejl: aabnFejl, hentSidste: hentSidste, gemOffline: gemOffline,
    installer: installer, kanInstallere: function () { return !erInstalleret() && (!!installEvt || erIOS()); },
  };
  klar(function () {
    var st = document.createElement("style"); st.id = "mn-studie-stil"; st.textContent = CSS; document.head.appendChild(st);
    app();
    lavBar();
    husk();
    findOverskrift();
    gendanQuiz();
    hentServer();
    if (ER_INDEX) {
      tegnForside(); pyntSkaerm();
      lyttere.push(tegnForside);
      lyttere.push(function () { var sc = document.getElementById("screen"); if (sc) { sc.querySelectorAll(".mn-fagvaerk,.mn-emneknap,.mn-tjek").forEach(function (g) { g.remove(); }); } pyntSkaerm(); });
      var sc = document.getElementById("screen");
      if (sc) new MutationObserver(pyntSkaerm).observe(sc, { childList: true });
    }
    document.addEventListener("keydown", function (e) {
      var t = e.target, skriver = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (((e.key === "/" && !skriver) || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !document.querySelector(".mn-ov")) { e.preventDefault(); aabnSoeg(); }
    });
    addEventListener("online", toem);
  });
  document.dispatchEvent(new CustomEvent("mn-studie"));
})();
