/* Maskinenoter: admin retter tekster, sletter bokse og opretter nye bokse direkte på siden.
   Hentes af auth/vagt.js efter login (slås fra med data-rediger="nej" på vagt.js-tagget).

   - Alle besøgende: ændringerne fra tabellen side_rettelser lægges ned over siden.
   - Admin: knappen "Rediger side" nederst i midten. I redigering klikker man på en boks
     og får en lille værktøjslinje: Ret tekst, Link, Ny boks efter, Slet / Gendan, Nulstil.

   En boks findes igen med en sti i siden (fx "#screen>div:2>a:3") og et fingeraftryk af
   den oprindelige tekst. Ændres siden senere, så teksten ikke passer, bruges ændringen
   ikke, men admin kan se den under "ikke fundet". SQL: supabase/migrationer/2026-12-08-rediger-side.sql */
(function () {
  "use strict";
  if (window.mnRediger) return;

  var mig = document.currentScript;
  var ROD = mig ? mig.src.replace(/rediger\/rediger\.js(\?.*)?$/, "") : location.origin + "/";
  var TABEL = "side_rettelser";

  var klarOk;
  window.mnRediger = { klar: new Promise(function (ok) { klarOk = ok; }) };

  var auth = window.mnAuth;
  if (!auth || !auth.klient) { klarOk(); return; }
  var k = auth.klient;

  // ---------- Sidens navn ----------
  function sti() {
    var her = location.href.split("#")[0].split("?")[0];
    var s = her.indexOf(ROD) === 0 ? her.slice(ROD.length) : location.pathname.replace(/^\//, "");
    if (s === "" || /\/$/.test(s)) s += "index.html";
    return s;
  }
  var STI = sti();
  var ER_FORSIDE = STI === "index.html";   // forsiden er én side med mange skærme (#m5, #m5-el2, ...)
  function side() { return ER_FORSIDE ? "index.html" + (location.hash || "#") : STI; }

  // ---------- Data ----------
  var rækker = [];     // alle ændringer for siden (på forsiden: alle skærme)
  var admin = false;
  var redigerer = false;

  function minRækker(type) {
    var s = side();
    return rækker.filter(function (r) { return r.side === s && (!type || r.type === type); });
  }
  function find1(noegle, type) {
    var s = side();
    for (var i = 0; i < rækker.length; i++) {
      var r = rækker[i];
      if (r.side === s && r.noegle === noegle && r.type === type) return r;
    }
    return null;
  }

  // ---------- Hjælpere ----------
  var UI_SEL = ".mnr-ui,#mnb,.mnb-aabn,.mnb-panel,.mnf-ny,.mnf-k,#mnf-admin,#mn-skjul,script,style,noscript,template,math-field,.ML__keyboard,.ML__popover,.ui-menu-container,[class^=\"ML__\"]";
  function erUI(el) { return !el || el.nodeType !== 1 || !!el.closest(UI_SEL); }
  function tæller(el) { return !erUI(el) && !(el.hasAttribute && el.hasAttribute("data-mnr-ny")); }

  function tekstAf(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }
  function fp(tekst) {                   // kort fingeraftryk af en tekst
    var h = 5381;
    for (var i = 0; i < tekst.length; i++) h = ((h << 5) + h + tekst.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36) + "." + tekst.length;
  }
  function fpEl(el) { return fp(tekstAf(el)); }
  function fpHtml(html) { var d = document.createElement("div"); d.innerHTML = html; return fp(tekstAf(d)); }

  // Stien til et element: fra nærmeste forfader med id, ellers fra body
  function noegleFor(el) {
    if (el.hasAttribute("data-mnr-ny")) return el.getAttribute("data-mnr-ny");
    var dele = [], cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.id && !/^mn/.test(cur.id) && cur !== el) { dele.unshift("#" + cur.id); return dele.join(">"); }
      var tag = cur.tagName.toLowerCase(), i = 0, s = cur.parentElement ? cur.parentElement.firstElementChild : null;
      while (s && s !== cur) { if (s.tagName === cur.tagName && tæller(s)) i++; s = s.nextElementSibling; }
      dele.unshift(tag + ":" + i);
      cur = cur.parentElement;
    }
    dele.unshift("body");
    return dele.join(">");
  }
  function rodAf(noegle) {
    var start = noegle.split(">")[0];
    return start === "body" ? document.body : document.getElementById(start.slice(1));
  }
  function findSti(noegle) {
    if (/^ny-/.test(noegle)) return document.querySelector('[data-mnr-ny="' + noegle + '"]');
    var dele = noegle.split(">"), cur = rodAf(noegle);
    for (var d = 1; cur && d < dele.length; d++) {
      var m = /^([a-z0-9-]+):(\d+)$/.exec(dele[d]);
      if (!m) return null;
      var tag = m[1].toUpperCase(), n = +m[2], c = cur.firstElementChild, fundet = null;
      while (c) {
        if (c.tagName === tag && tæller(c)) { if (n === 0) { fundet = c; break; } n--; }
        c = c.nextElementSibling;
      }
      cur = fundet;
    }
    return cur;
  }
  // Find elementet: først på stien, ellers et element af samme slags med samme oprindelige tekst
  function findEl(noegle, foer) {
    var el = findSti(noegle);
    if (!foer || /^ny-/.test(noegle)) return el;
    if (el && fpEl(el) === foer) return el;
    var sidste = noegle.split(">").pop(), m = /^([a-z0-9-]+):/.exec(sidste), rod = rodAf(noegle);
    if (!m || !rod) return null;
    var kand = rod.getElementsByTagName(m[1]);
    for (var i = 0; i < kand.length; i++) if (tæller(kand[i]) && fpEl(kand[i]) === foer) return kand[i];
    return null;
  }

  // Fjern alt farligt og alt fra redigeringen, før HTML gemmes eller vises
  function rens(html) {
    var t = document.createElement("template");
    t.innerHTML = html || "";
    t.content.querySelectorAll("script,iframe,object,embed,link,meta,style,.mnr-ui,[data-mnr-ny]").forEach(function (e) { e.remove(); });
    t.content.querySelectorAll("*").forEach(function (e) {
      Array.prototype.slice.call(e.attributes).forEach(function (a) {
        var n = a.name.toLowerCase();
        if (/^on/.test(n) || n === "contenteditable" || /^data-mnr/.test(n) ||
            ((n === "href" || n === "src" || n === "xlink:href" || n === "action") && /^\s*(javascript|vbscript|data:text)/i.test(a.value)))
          e.removeAttribute(a.name);
      });
      if (e.classList) {
        Array.prototype.slice.call(e.classList).forEach(function (c) { if (/^mnr-/.test(c)) e.classList.remove(c); });
        if (e.getAttribute("class") === "") e.removeAttribute("class");
      }
    });
    return t.innerHTML;
  }
  function sikkerHref(h) { h = (h || "").trim(); return /^\s*(javascript|vbscript|data:)/i.test(h) ? "#" : h; }

  // ---------- Læg ændringerne ned over siden ----------
  var original = new WeakMap();   // elementets oprindelige HTML (til Nulstil)
  var ikkeFundet = [];
  var anvender = false;

  function anvend() {
    if (anvender || !document.body) return;
    anvender = true;
    try {
      ikkeFundet = [];
      // 1) Nye bokse (en ny boks kan stå efter en anden ny boks, så vi tager flere runder)
      var nye = minRækker("ny").slice().sort(function (a, b) { return a.id - b.id; });
      var mangler = nye.filter(function (r) { return !findSti(r.noegle); });
      for (var runde = 0; runde < 6 && mangler.length; runde++) {
        mangler = mangler.filter(function (r) {
          var i = r.indhold || {}, anker = findEl(i.efter || "", i.efterFoer);
          if (!anker || !anker.parentNode) return true;
          anker.insertAdjacentElement("afterend", lavNy(r));
          return false;
        });
      }
      ikkeFundet = ikkeFundet.concat(mangler);
      // 2) Rettede tekster og links
      minRækker("tekst").forEach(function (r) {
        var i = r.indhold || {}, paaSti = findSti(r.noegle);
        // Allerede rettet (siden er ikke tegnet om siden sidst)
        if (paaSti && (paaSti.getAttribute("data-mnr-t") || "").split("|")[0] === String(r.id)) {
          if (paaSti.getAttribute("data-mnr-t") === r.id + "|" + r.opdateret || paaSti === aktiv) return;
        }
        var el = paaSti && (paaSti.getAttribute("data-mnr-t") || "").split("|")[0] === String(r.id) ? paaSti : findEl(r.noegle, i.foer);
        if (!el) { ikkeFundet.push(r); return; }
        if (el === aktiv) return;
        if (!original.has(el)) original.set(el, { html: el.innerHTML, href: el.getAttribute("href") });
        if (i.html != null) el.innerHTML = rens(i.html);
        if (i.href != null && el.tagName === "A") el.setAttribute("href", sikkerHref(i.href));
        el.setAttribute("data-mnr-t", r.id + "|" + r.opdateret);
      });
      // 3) Slettede bokse
      minRækker("skjul").forEach(function (r) {
        var el = findEl(r.noegle, (r.indhold || {}).foer) ||
                 (function () { var e = findSti(r.noegle); return e && (e.classList.contains("mnr-skjult") || e.classList.contains("mnr-kunadmin")) ? e : null; })();
        if (!el) { ikkeFundet.push(r); return; }
        var ka = !!(r.indhold && r.indhold.kunAdmin);
        el.classList.toggle("mnr-kunadmin", ka);
        el.classList.toggle("mnr-skjult", !ka);
      });
      if (admin) opdaterPanel();
    } finally {
      // Ændringer vi selv laver, skal ikke udløse en ny runde
      setTimeout(function () { anvender = false; }, 0);
    }
  }

  function lavNy(r) {
    var i = r.indhold || {};
    var tag = /^[a-z][a-z0-9]{0,10}$/i.test(i.tag || "") ? i.tag : "div";
    var el = document.createElement(tag);
    if (i.klasse) el.className = String(i.klasse).replace(/\bmnr-\S+/g, "").trim();
    if (tag.toLowerCase() === "a") el.setAttribute("href", sikkerHref(i.href || "#"));
    el.innerHTML = rens(i.html || "");
    el.setAttribute("data-mnr-ny", r.noegle);
    if (i.kunAdmin) el.classList.add("mnr-kunadmin");
    return el;
  }

  var planlagt = false;
  function planlæg() {
    if (planlagt || anvender) return;
    planlagt = true;
    requestAnimationFrame(function () { planlagt = false; anvend(); });
  }

  // ---------- Hent fra Supabase ----------
  function hentRækker() {
    var q = k.from(TABEL).select("id,side,noegle,type,indhold,opdateret");
    q = ER_FORSIDE ? q.like("side", "index.html%") : q.eq("side", STI);
    return q.order("id").limit(5000).then(function (r) {
      if (r.error) { console.warn("Maskinenoter: kunne ikke hente sideændringer", r.error.message); return false; }
      rækker = r.data || [];
      return true;
    });
  }

  function domKlar() {
    return document.readyState === "loading"
      ? new Promise(function (ok) { document.addEventListener("DOMContentLoaded", ok, { once: true }); })
      : Promise.resolve();
  }

  // Slettede bokse skjules for alle (admin ser dem svagt i redigering)
  var grund = document.createElement("style");
  grund.className = "mnr-ui";
  grund.textContent = "body:not(.mnr-red) .mnr-skjult{display:none!important}" +
    "body:not(.mnr-admin) .mnr-kunadmin{display:none!important}" +
    ".mn-formel{text-transform:none;letter-spacing:normal;font-weight:400;font-style:normal}" +
    ".mn-formel math{font-size:1.18em;font-family:'STIX Two Math','Cambria Math','Latin Modern Math',math}" +
    "div.mn-formel{margin:.35em 0;text-align:center;overflow:visible;max-width:100%}" +
    "div.mn-formel math{display:block;overflow:visible}";
  (document.head || document.documentElement).appendChild(grund);

  var tabelOk = false;
  Promise.all([hentRækker(), domKlar()]).then(function (res) {
    tabelOk = res[0];
    anvend();
    klarOk();
    new MutationObserver(planlæg).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("hashchange", planlæg);
    return k.rpc("er_admin");
  }).then(function (r) {
    if (r && r.data === true) { admin = true; lavAdmin(); }
  }).catch(function (e) { console.warn("Maskinenoter: redigering", e); klarOk(); });

  // =====================================================================
  //  ADMIN
  // =====================================================================
  var knap, panel, værktøj, valgt = null, aktiv = null, førRet = null, svæv = null;

  var BLOK = [
    ".tile", "h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "ul", "ol", "dl", "table", "pre", "blockquote",
    "figure", "details", "summary", "section", "article", "aside", ".intro", ".kicker", ".opg", ".spm",
    ".m", ".genkald", ".links", ".tiles", ".del", ".tekst", ".hero", "header", "nav", "main", "button", "label", "a", "img"
  ].join(",");

  function blok(t) {
    if (!t || t.nodeType !== 1) return null;
    var svg = t.closest("svg"); if (svg) t = svg.parentElement || t;
    if (erUI(t)) return null;
    var ny = t.closest("[data-mnr-ny]"); if (ny) return ny;
    var b = t.closest(BLOK);
    if (!b || b === document.body) b = t;
    return b === document.body || b === document.documentElement ? null : b;
  }
  function størreBlok(el) {
    var p = el.parentElement;
    while (p && p !== document.body) {
      if (!erUI(p) && p.matches(BLOK + ",div")) return p;
      p = p.parentElement;
    }
    return null;
  }

  function besked(tekst, fejl) {
    document.querySelectorAll(".mnr-besked").forEach(function (x) { x.remove(); });
    var b = document.createElement("div");
    b.className = "mnr-ui mnr-besked" + (fejl ? " mnr-fejl" : "");
    b.textContent = tekst;
    document.body.appendChild(b);
    setTimeout(function () { b.remove(); }, fejl ? 7000 : 2500);
  }
  function dbFejl(r) {
    if (!r.error) return false;
    var m = r.error.message || "";
    besked(/relation|does not exist|schema cache/i.test(m)
      ? "Tabellen side_rettelser findes ikke endnu. Kør SQL'en i Supabase først."
      : "Kunne ikke gemme: " + m, true);
    return true;
  }

  function lavAdmin() {
    document.body.classList.add("mnr-admin");
    var css = document.createElement("style");
    css.className = "mnr-ui";
    css.textContent = [
      ".mnr-knap{position:fixed;left:50%;transform:translateX(-50%);bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:2000;display:flex;align-items:center;gap:.6rem;background:#16222e;color:#e6edf3;border:1px solid #2d3e50;border-radius:999px;padding:.45rem .55rem .45rem 1rem;font:600 14px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.4)}",
      ".mnr-knap button{font:inherit;border:0;border-radius:999px;padding:.45rem .9rem;cursor:pointer;background:#f2b84b;color:#0a131c}",
      ".mnr-knap .mnr-info{font-weight:500;font-size:13px;color:#9fb0c0}",
      ".mnr-knap .mnr-info a{color:#f2b84b;cursor:pointer;text-decoration:underline}",
      "body.mnr-red .mnr-skjult{opacity:.35;outline:2px dashed #e5534b!important;outline-offset:2px}",
      "body.mnr-admin .mnr-kunadmin{outline:2px dashed #a78bfa!important;outline-offset:3px}",
      "body.mnr-red .mnr-hover{outline:2px dashed #f2b84b!important;outline-offset:3px;cursor:pointer}",
      "body.mnr-red .mnr-valgt{outline:2px solid #f2b84b!important;outline-offset:3px}",
      "body.mnr-red [data-mnr-ny]{box-shadow:0 0 0 1px rgba(242,184,75,.45)}",
      "body.mnr-red [contenteditable=true]{outline:2px solid #4ea1ff!important;outline-offset:3px;cursor:text;background:rgba(78,161,255,.06)}",
      ".mnr-vaerk{position:absolute;z-index:2001;display:flex;flex-wrap:wrap;gap:4px;max-width:min(560px,calc(100vw - 16px));background:#16222e;border:1px solid #2d3e50;border-radius:10px;padding:4px;box-shadow:0 6px 20px rgba(0,0,0,.45);font:500 13px/1.2 system-ui,-apple-system,Segoe UI,sans-serif}",
      ".mnr-vaerk button{font:inherit;border:0;border-radius:7px;padding:.4rem .65rem;cursor:pointer;background:#22313f;color:#e6edf3}",
      ".mnr-vaerk button:hover{background:#2d4052}",
      ".mnr-vaerk button.mnr-hoved{background:#f2b84b;color:#0a131c}",
      ".mnr-vaerk button.mnr-slet{background:#5a2326;color:#ffd7d5}",
      ".mnr-vaerk input{font:inherit;min-width:220px;border:1px solid #2d3e50;border-radius:7px;padding:.35rem .5rem;background:#0e1823;color:#e6edf3}",
      ".mnr-vaerk span{color:#9fb0c0;padding:.4rem .3rem}",
      ".mnr-panel{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(16px,env(safe-area-inset-bottom,0px)) + 56px);z-index:2000;width:min(520px,calc(100vw - 24px));max-height:50vh;overflow:auto;background:#16222e;color:#e6edf3;border:1px solid #2d3e50;border-radius:14px;padding:.8rem 1rem;font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 10px 36px rgba(0,0,0,.5)}",
      ".mnr-panel h4{margin:.1rem 0 .5rem;font-size:15px}.mnr-panel li{margin:.35rem 0}.mnr-panel button{font:inherit;font-size:12px;border:0;border-radius:6px;padding:.2rem .5rem;margin-left:.4rem;cursor:pointer;background:#5a2326;color:#ffd7d5}",
      ".mnr-besked{position:fixed;left:50%;transform:translateX(-50%);top:16px;z-index:2100;background:#1f6f43;color:#fff;border-radius:10px;padding:.55rem 1rem;font:600 14px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.4);max-width:calc(100vw - 32px)}",
      ".mnr-besked.mnr-fejl{background:#8a2a2a}",
      ".mnr-formel-bag{position:fixed;inset:0;z-index:2200;background:rgba(5,10,16,.55);display:grid;place-items:start center;padding-top:12vh}",
      ".mnr-formel-vindue{width:min(640px,calc(100vw - 24px));background:#16222e;color:#e6edf3;border:1px solid #2d3e50;border-radius:14px;padding:1rem 1.1rem;font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 14px 48px rgba(0,0,0,.55)}",
      ".mnr-formel-vindue h4{margin:0 0 .3rem;font-size:16px}.mnr-hjaelp{color:#9fb0c0;margin:0 0 .6rem;font-size:13px}",
      ".mnr-genveje{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:.6rem}",
      ".mnr-genveje button,.mnr-knapper button,.mnr-tastatur{font:inherit;border:0;border-radius:7px;padding:.35rem .55rem;min-width:2.2rem;cursor:pointer;background:#22313f;color:#e6edf3}",
      ".mnr-genveje button:hover{background:#2d4052}",
      ".mnr-felt{display:flex;gap:6px;align-items:stretch}",
      ".mnr-felt math-field{flex:1;font-size:26px;padding:.5rem .7rem;border-radius:10px;background:#fff;color:#0a131c;border:2px solid #4ea1ff;min-height:3.2rem}",
      ".mnr-blok{display:block;margin:.7rem 0;color:#c8d3dd}",
      ".mnr-knapper{display:flex;gap:6px}.mnr-knapper .mnr-hoved{background:#f2b84b;color:#0a131c}.mnr-knapper .mnr-slet{background:#5a2326;color:#ffd7d5;margin-left:auto}",
      "body.mnr-red [contenteditable=true] .mn-formel{cursor:pointer;outline:1px dashed #4ea1ff;border-radius:4px}",
      "@media print{.mnr-ui,.mnr-knap,.mnr-vaerk{display:none!important}}"
    ].join("\n");
    document.head.appendChild(css);

    knap = document.createElement("div");
    knap.className = "mnr-ui mnr-knap";
    knap.innerHTML = '<span class="mnr-info"></span><button type="button">✎ Rediger side</button>';
    knap.querySelector("button").addEventListener("click", function () { slå(!redigerer); });
    knap.querySelector(".mnr-info").addEventListener("click", function (e) { if (e.target.tagName === "A") visPanel(); });
    document.body.appendChild(knap);

    værktøj = document.createElement("div");
    værktøj.className = "mnr-ui mnr-vaerk";
    værktøj.hidden = true;
    document.body.appendChild(værktøj);

    document.addEventListener("mouseover", function (e) {
      if (!redigerer || aktiv) return;
      var b = blok(e.target);
      if (svæv && svæv !== b) svæv.classList.remove("mnr-hover");
      svæv = b;
      if (b && b !== valgt) b.classList.add("mnr-hover");
    }, true);
    // I redigering må klik ikke følge links eller trykke på sidens knapper
    ["click", "submit", "auxclick"].forEach(function (type) {
      document.addEventListener(type, function (e) {
        if (!redigerer || erUI(e.target)) return;
        if (aktiv && aktiv.contains(e.target)) {
          if (type === "click") {
            e.preventDefault();
            var f = e.target.closest(".mn-formel");
            if (f) formel(f);
          }
          return;
        }
        e.preventDefault(); e.stopPropagation();
        if (aktiv) return;   // gem eller annullér først
        if (type === "click") vælg(blok(e.target));
      }, true);
    });
    document.addEventListener("keydown", function (e) {
      if (!redigerer) return;
      if (erUI(e.target)) return;   // formelvinduet styrer selv sine taster
      if (e.key === "Escape") { if (aktiv) annuller(); else vælg(null); }
      if (aktiv && (e.ctrlKey || e.metaKey) && e.key === "Enter") gem();
    }, true);
    window.addEventListener("scroll", placer, { passive: true });
    window.addEventListener("resize", placer);
    window.addEventListener("hashchange", function () { if (aktiv) annuller(); vælg(null); });
    opdaterPanel();
  }

  function slå(til) {
    if (!til && aktiv) annuller();
    redigerer = til;
    document.body.classList.toggle("mnr-red", til);
    knap.querySelector("button").textContent = til ? "✓ Færdig" : "✎ Rediger side";
    if (!til) { vælg(null); if (svæv) svæv.classList.remove("mnr-hover"); if (panel) panel.remove(), panel = null; }
    else if (!tabelOk) besked("Tabellen side_rettelser kunne ikke hentes. Har du kørt SQL'en i Supabase?", true);
    opdaterPanel();
  }

  function opdaterPanel() {
    if (!knap) return;
    var n = minRækker().length, info = knap.querySelector(".mnr-info");
    if (!redigerer) { info.textContent = n ? n + " ændring" + (n === 1 ? "" : "er") : ""; return; }
    info.innerHTML = "Klik på en boks · " + n + " ændring" + (n === 1 ? "" : "er") +
      (ikkeFundet.length ? ' · <a>' + ikkeFundet.length + " ikke fundet</a>" : "");
    if (panel) visPanel();
  }

  // Ændringer der ikke længere passer til siden (siden er blevet ændret siden)
  function visPanel() {
    if (!panel) { panel = document.createElement("div"); panel.className = "mnr-ui mnr-panel"; document.body.appendChild(panel); }
    if (!ikkeFundet.length) { panel.remove(); panel = null; return; }
    var navn = { tekst: "Rettet tekst", skjul: "Slettet boks", ny: "Ny boks" };
    panel.innerHTML = "<h4>Ændringer der ikke passer til siden længere</h4><p style=\"margin:0 0 .4rem;color:#9fb0c0\">Siden er ændret, så boksen ikke kan findes. Slet ændringen, og lav den igen.</p><ul></ul>";
    var ul = panel.querySelector("ul");
    ikkeFundet.forEach(function (r) {
      var li = document.createElement("li"), d = document.createElement("div");
      d.innerHTML = rens((r.indhold || {}).html || "");
      li.textContent = navn[r.type] + ": " + (tekstAf(d) || (r.indhold || {}).tekst || r.noegle).slice(0, 90);
      var b = document.createElement("button"); b.type = "button"; b.textContent = "Slet ændringen";
      b.addEventListener("click", function () {
        k.from(TABEL).delete().eq("id", r.id).then(function (x) {
          if (dbFejl(x)) return;
          rækker = rækker.filter(function (y) { return y.id !== r.id; });
          anvend(); opdaterPanel();
        });
      });
      li.appendChild(b); ul.appendChild(li);
    });
  }

  // ---------- Vælg en boks og vis værktøjslinjen ----------
  function vælg(el) {
    if (valgt) valgt.classList.remove("mnr-valgt");
    valgt = el;
    if (!el) { værktøj.hidden = true; return; }
    el.classList.remove("mnr-hover");
    el.classList.add("mnr-valgt");
    knapper();
  }

  function knap1(tekst, fn, klasse) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = tekst; if (klasse) b.className = klasse;
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); fn(); });
    værktøj.appendChild(b);
    return b;
  }

  function knapper() {
    værktøj.innerHTML = "";
    var el = valgt;
    if (!el) { værktøj.hidden = true; return; }
    var nøgle = noegleFor(el), erNy = el.hasAttribute("data-mnr-ny");
    var skjult = el.classList.contains("mnr-skjult");
    if (aktiv) {
      knap1("Gem", gem, "mnr-hoved");
      knap1("∑ Formel", function () { formel(null); }).addEventListener("mousedown", function (e) { e.preventDefault(); });
      knap1("Annullér", annuller);
      var s = document.createElement("span"); s.textContent = "Ctrl+Enter gemmer · Esc annullerer"; værktøj.appendChild(s);
    } else if (skjult) {
      knap1("Gendan boksen", gendan, "mnr-hoved");
    } else {
      knap1("✎ Ret tekst", ret, "mnr-hoved");
      if (el.tagName === "A") knap1("🔗 Link", link);
      knap1("+ Ny boks efter", nyEfter);
      var større = størreBlok(el);
      if (større) knap1("⤢ Større boks", function () { vælg(større); });
      var ka = el.classList.contains("mnr-kunadmin");
      knap1(ka ? "🔓 Vis for alle" : "🔒 Skjul for andre end admin", function () { kunAdmin(!ka); });
      knap1(erNy ? "🗑 Slet den nye boks" : "🗑 Slet boks", slet, "mnr-slet");
      if (!erNy && find1(nøgle, "tekst")) knap1("↺ Nulstil til original", nulstil);
    }
    værktøj.hidden = false;
    placer();
  }

  function placer() {
    if (!valgt || værktøj.hidden) return;
    if (!document.body.contains(valgt)) { vælg(null); return; }
    var r = valgt.getBoundingClientRect(), h = værktøj.offsetHeight || 40;
    var top = r.top + window.scrollY - h - 8;
    if (r.top - h - 8 < 0) top = r.bottom + window.scrollY + 8;
    var venstre = Math.max(8, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - værktøj.offsetWidth - 8));
    værktøj.style.top = top + "px";
    værktøj.style.left = venstre + "px";
  }

  // ---------- Gem i Supabase ----------
  function gemRække(række) {
    var eks = rækker.filter(function (r) { return r.side === række.side && r.noegle === række.noegle && r.type === række.type; })[0];
    var kald = eks
      ? k.from(TABEL).update({ indhold: række.indhold }).eq("id", eks.id).select("id,side,noegle,type,indhold,opdateret").single()
      : k.from(TABEL).insert(række).select("id,side,noegle,type,indhold,opdateret").single();
    return kald.then(function (r) {
      if (dbFejl(r)) return null;
      rækker = rækker.filter(function (x) { return x.id !== r.data.id; }).concat([r.data]);
      return r.data;
    });
  }
  function sletRække(r) {
    return k.from(TABEL).delete().eq("id", r.id).then(function (x) {
      if (dbFejl(x)) return false;
      rækker = rækker.filter(function (y) { return y.id !== r.id; });
      return true;
    });
  }

  // ---------- Ret tekst ----------
  function ret() {
    var el = valgt;
    if (!el) return;
    if (el.classList.contains("tiles") || el.matches("main,.tekst,.hero,header,nav") ) {
      if (!confirm("Det er en stor boks med meget indhold. Vil du rette hele den på én gang?")) return;
    }
    aktiv = el;
    førRet = { html: el.innerHTML, foer: fpEl(el) };
    el.setAttribute("contenteditable", "true");
    låsFormler(el);
    sidsteRange = null;
    el.addEventListener("paste", indsætTekst);
    el.focus();
    knapper();
  }
  function indsætTekst(e) {
    var t = (e.clipboardData || window.clipboardData).getData("text/plain");
    if (t == null) return;
    e.preventDefault();
    document.execCommand("insertText", false, t);
  }
  function slutRet() {
    if (!aktiv) return;
    aktiv.removeAttribute("contenteditable");
    aktiv.removeEventListener("paste", indsætTekst);
    aktiv = null;
  }
  function annuller() {
    if (!aktiv) return;
    var el = aktiv;
    el.innerHTML = førRet.html;
    slutRet();
    vælg(el);
  }
  function gem() {
    if (!aktiv) return;
    var el = aktiv, html = rens(el.innerHTML), før = førRet;
    slutRet();
    var p;
    if (el.hasAttribute("data-mnr-ny")) {
      var r = find1(el.getAttribute("data-mnr-ny"), "ny");
      if (!r) return;
      var ind = Object.assign({}, r.indhold, { html: html });
      p = gemRække({ side: side(), noegle: r.noegle, type: "ny", indhold: ind });
    } else {
      var nøgle = noegleFor(el), eks = find1(nøgle, "tekst");
      if (!original.has(el)) original.set(el, { html: før.html, href: el.getAttribute("href") });
      var foer = eks && eks.indhold && eks.indhold.foer ? eks.indhold.foer : før.foer;
      var ind2 = Object.assign({}, eks ? eks.indhold : {}, { foer: foer, html: html, tekst: tekstAf(el).slice(0, 120) });
      p = gemRække({ side: side(), noegle: nøgle, type: "tekst", indhold: ind2 });
    }
    p.then(function (r) {
      if (!r) { el.innerHTML = før.html; vælg(el); return; }
      if (r.type === "tekst") el.setAttribute("data-mnr-t", r.id + "|" + r.opdateret);
      besked("Gemt. Alle kan nu se ændringen.");
      vælg(el); opdaterPanel();
    });
  }

  // ---------- Link (på bokse der er links, fx fliserne på forsiden) ----------
  function link() {
    var el = valgt;
    værktøj.innerHTML = "";
    var inp = document.createElement("input");
    inp.value = el.getAttribute("href") || "";
    inp.placeholder = "#m5-el2 eller noter/el2/trefaset.html eller https://…";
    værktøj.appendChild(inp);
    knap1("Gem link", function () {
      var href = sikkerHref(inp.value);
      var p;
      if (el.hasAttribute("data-mnr-ny")) {
        var r = find1(el.getAttribute("data-mnr-ny"), "ny");
        p = gemRække({ side: side(), noegle: r.noegle, type: "ny", indhold: Object.assign({}, r.indhold, { href: href }) });
      } else {
        var nøgle = noegleFor(el), eks = find1(nøgle, "tekst");
        if (!original.has(el)) original.set(el, { html: el.innerHTML, href: el.getAttribute("href") });
        var ind = Object.assign({}, eks ? eks.indhold : { foer: fpEl(el) }, { href: href, tekst: tekstAf(el).slice(0, 120) });
        p = gemRække({ side: side(), noegle: nøgle, type: "tekst", indhold: ind });
      }
      p.then(function (r) {
        if (!r) return;
        el.setAttribute("href", href);
        if (r.type === "tekst") el.setAttribute("data-mnr-t", r.id + "|" + r.opdateret);
        besked("Linket er gemt.");
        knapper(); opdaterPanel();
      });
    }, "mnr-hoved");
    knap1("Annullér", knapper);
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); værktøj.querySelector(".mnr-hoved").click(); } });
    inp.focus();
    placer();
  }

  // ---------- Ny boks efter den valgte (samme udseende) ----------
  function nyEfter() {
    var el = valgt;
    var tag = el.tagName.toLowerCase(), klasse = (el.getAttribute("class") || "").replace(/\bmnr-\S+/g, "").replace(/\boff\b/, "").trim();
    var html;
    var kopi = el.cloneNode(true);
    var navn = kopi.querySelector(".name");
    if (navn) { navn.textContent = "Ny boks"; html = rens(kopi.innerHTML); }
    else if (/^(ul|ol)$/.test(tag)) html = "<li>Nyt punkt</li>";
    else if (/^(table|pre|img|figure|svg|button|input|select|textarea|tiles)$/.test(tag) || el.classList.contains("tiles")) { tag = "p"; klasse = ""; html = "Ny tekst"; }
    else if (/^(section|article|aside|details|main|div|header|nav)$/.test(tag) && el.children.length > 1) html = "<h3>Ny boks</h3><p>Skriv teksten her.</p>";
    else html = /^h\d$/.test(tag) ? "Ny overskrift" : "Ny tekst";
    if (el.tagName === "A" && el.classList.contains("tile")) { /* flise: behold a-tag */ }
    else if (tag === "a") { tag = "p"; klasse = ""; }
    if (tag === "div" && el.classList.contains("tile")) { tag = "a"; }   // en slukket flise bliver en rigtig flise

    var efter = noegleFor(el);
    var nøgle = "ny-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    var indhold = { efter: efter, efterFoer: /^ny-/.test(efter) ? null : fpEl(el), tag: tag, klasse: klasse, html: html };
    if (tag === "a") indhold.href = "#";
    gemRække({ side: side(), noegle: nøgle, type: "ny", indhold: indhold }).then(function (r) {
      if (!r) return;
      var ny = lavNy(r);
      el.insertAdjacentElement("afterend", ny);
      vælg(ny);
      ret();
      // Markér teksten, så man bare kan skrive
      var mål = ny.querySelector(".name") || ny.querySelector("h3") || ny.querySelector("li") || ny;
      var sel = window.getSelection(), rng = document.createRange();
      rng.selectNodeContents(mål); sel.removeAllRanges(); sel.addRange(rng);
      besked("Ny boks oprettet. Skriv teksten, og tryk Gem." + (tag === "a" ? " Husk at sætte et link." : ""));
      opdaterPanel();
    });
  }

  // ---------- Slet / gendan / nulstil ----------
  function slet() {
    var el = valgt;
    værktøj.innerHTML = "";
    var s = document.createElement("span"); s.textContent = "Slet boksen for alle?"; værktøj.appendChild(s);
    knap1("Ja, slet", function () {
      if (el.hasAttribute("data-mnr-ny")) {
        var r = find1(el.getAttribute("data-mnr-ny"), "ny");
        if (!r) return;
        // Nye bokse der stod efter denne, flyttes op efter dens forgænger
        var efterMig = minRækker("ny").filter(function (x) { return x.indhold && x.indhold.efter === r.noegle; });
        Promise.all(efterMig.map(function (x) {
          return gemRække({ side: x.side, noegle: x.noegle, type: "ny",
            indhold: Object.assign({}, x.indhold, { efter: r.indhold.efter, efterFoer: r.indhold.efterFoer }) });
        })).then(function () { return sletRække(r); }).then(function (ok) {
          if (!ok) return;
          vælg(null); el.remove(); besked("Den nye boks er slettet."); opdaterPanel();
        });
      } else {
        gemRække({ side: side(), noegle: noegleFor(el), type: "skjul", indhold: { foer: fpEl(el), tekst: tekstAf(el).slice(0, 120) } })
          .then(function (r) {
            if (!r) return;
            el.classList.remove("mnr-kunadmin");
            el.classList.add("mnr-skjult");
            besked("Boksen er slettet for alle. Du kan gendanne den, mens du redigerer.");
            vælg(el); opdaterPanel();
          });
      }
    }, "mnr-slet");
    knap1("Nej", knapper);
    placer();
  }
  // Kun admin kan se boksen (en kladde, eller noget der ikke skal vises endnu)
  function kunAdmin(til) {
    var el = valgt, p;
    if (el.hasAttribute("data-mnr-ny")) {
      var r = find1(el.getAttribute("data-mnr-ny"), "ny");
      if (!r) return;
      p = gemRække({ side: side(), noegle: r.noegle, type: "ny", indhold: Object.assign({}, r.indhold, { kunAdmin: til }) });
    } else {
      var eks = find1(noegleFor(el), "skjul");
      p = til ? gemRække({ side: side(), noegle: noegleFor(el), type: "skjul", indhold: { foer: fpEl(el), tekst: tekstAf(el).slice(0, 120), kunAdmin: true } })
              : eks ? sletRække(eks) : Promise.resolve(true);
    }
    p.then(function (ok) {
      if (!ok) return;
      el.classList.toggle("mnr-kunadmin", til);
      besked(til ? "Boksen er nu skjult for alle andre end admin (lilla stiplet kant)." : "Boksen vises nu for alle.");
      vælg(el); opdaterPanel();
    });
  }

  function gendan() {
    var el = valgt, r = find1(noegleFor(el), "skjul");
    var færdig = function () { el.classList.remove("mnr-skjult"); besked("Boksen er gendannet."); vælg(el); opdaterPanel(); };
    if (!r) { færdig(); return; }
    sletRække(r).then(function (ok) { if (ok) færdig(); });
  }
  function nulstil() {
    var el = valgt, r = find1(noegleFor(el), "tekst");
    if (!r) return;
    sletRække(r).then(function (ok) {
      if (!ok) return;
      var o = original.get(el);
      el.removeAttribute("data-mnr-t");
      if (o) {
        el.innerHTML = o.html;
        if (el.tagName === "A") { if (o.href == null) el.removeAttribute("href"); else el.setAttribute("href", o.href); }
        besked("Den oprindelige tekst er tilbage.");
        vælg(el); opdaterPanel();
      } else location.reload();
    });
  }

  // =====================================================================
  //  FORMLER (som WordMat): skriv formlen pænt i en formel-editor (MathLive).
  //  Formlen gemmes som MathML, som alle browsere selv viser, med LaTeX i
  //  data-latex, så den kan rettes igen. MathLive hentes kun for admin.
  // =====================================================================
  // Hvor markøren sidst stod i teksten, der rettes (et klik på værktøjslinjen må ikke flytte den)
  var sidsteRange = null, frys = 0;
  document.addEventListener("selectionchange", function () {
    if (!aktiv || Date.now() < frys) return;
    var sel = window.getSelection();
    if (sel.rangeCount && aktiv.contains(sel.getRangeAt(0).commonAncestorContainer)) sidsteRange = sel.getRangeAt(0).cloneRange();
  });
  document.addEventListener("mousedown", function (e) {
    if (aktiv && e.target.closest && e.target.closest(".mnr-vaerk,.mnr-formel-bag")) frys = Date.now() + 400;
  }, true);

  function låsFormler(el) { el.querySelectorAll(".mn-formel").forEach(function (f) { f.setAttribute("contenteditable", "false"); }); }

  var mathlive = null;
  function hentMathLive() {
    if (mathlive) return mathlive;
    mathlive = new Promise(function (ok, fejl) {
      if (window.MathLive) return ok(window.MathLive);
      var s = document.createElement("script");
      s.src = ROD + "rediger/mathlive/mathlive.min.js";
      s.onload = function () {
        var ML = window.MathLive;
        ML.MathfieldElement.fontsDirectory = ROD + "rediger/mathlive/fonts";
        ML.MathfieldElement.soundsDirectory = null;
        ML.MathfieldElement.decimalSeparator = ",";
        ok(ML);
      };
      s.onerror = function () { mathlive = null; fejl(new Error("MathLive kunne ikke hentes")); };
      document.head.appendChild(s);
    });
    return mathlive;
  }

  var GENVEJE = [
    ["a/b", "\\frac{#@}{#?}", "Brøk"], ["x²", "#@^{#?}", "Potens"], ["xₙ", "#@_{#?}", "Indeks"],
    ["√", "\\sqrt{#0}", "Kvadratrod"], ["ⁿ√", "\\sqrt[#?]{#0}", "n'te rod"], ["·", "\\cdot", "Gange"],
    ["√3", "\\sqrt{3}", "√3"], ["±", "\\pm", "Plus/minus"], ["≈", "\\approx", "Cirka"], ["≠", "\\ne", "Forskellig fra"],
    ["≤", "\\le", "Mindre end eller lig"], ["≥", "\\ge", "Større end eller lig"], ["°", "^{\\circ}", "Grader"],
    ["φ", "\\varphi", "phi"], ["Δ", "\\Delta", "Delta"], ["ω", "\\omega", "omega"], ["π", "\\pi", "pi"],
    ["η", "\\eta", "eta"], ["Ω", "\\Omega", "Ohm"], ["μ", "\\mu", "my"], ["α", "\\alpha", "alfa"],
    ["cos", "\\cos(#0)", "cos"], ["sin", "\\sin(#0)", "sin"], ["tan", "\\tan(#0)", "tan"], ["ln", "\\ln(#0)", "ln"],
    ["Σ", "\\sum_{#?}^{#?}", "Sum"], ["∫", "\\int_{#?}^{#?}", "Integral"], ["( )", "\\left(#0\\right)", "Parentes"],
    ["→", "\\rightarrow", "Pil"], ["⃗", "\\vec{#0}", "Vektor"], ["x̄", "\\overline{#0}", "Streg over"]
  ];

  // Råt ^ (den døde ^-tast på dansk tastatur kan give et tegn i stedet for en potens) laves om til en rigtig potens
  function retLatex(l) {
    return String(l || "").replace(/\\char\s*"5E\s*|\\textasciicircum\s*(\{\})?|\\\^\{\}|\\mathrm\{\^\}/g, "^");
  }

  function formel(eksisterende) {
    if (!aktiv) return;
    var mål = aktiv;
    var sel = window.getSelection();
    var gemtRange = sidsteRange && mål.contains(sidsteRange.commonAncestorContainer) ? sidsteRange.cloneRange()
      : sel.rangeCount && mål.contains(sel.getRangeAt(0).commonAncestorContainer) ? sel.getRangeAt(0).cloneRange() : null;

    var bag = document.createElement("div");
    bag.className = "mnr-ui mnr-formel-bag";
    bag.innerHTML =
      '<div class="mnr-formel-vindue" role="dialog" aria-label="Formel">' +
      '<h4>' + (eksisterende ? "Ret formel" : "Indsæt formel") + '</h4>' +
      '<p class="mnr-hjaelp">Skriv som i WordMat: <b>/</b> giver brøk, <b>^</b> potens, <b>_</b> indeks, <b>sqrt</b> kvadratrod, <b>*</b> gangeprik. Piletasterne flytter rundt.</p>' +
      '<div class="mnr-genveje"></div>' +
      '<div class="mnr-felt"><span class="mnr-hjaelp">Henter formel-editoren…</span></div>' +
      '<label class="mnr-blok"><input type="checkbox"> Formlen på sin egen linje (centreret)</label>' +
      '<div class="mnr-knapper"><button type="button" class="mnr-hoved">Indsæt</button><button type="button">Annullér</button>' +
      (eksisterende ? '<button type="button" class="mnr-slet">Fjern formlen</button>' : "") + '</div></div>';
    document.body.appendChild(bag);
    var boks = bag.querySelector("input[type=checkbox]");
    boks.checked = !!(eksisterende && eksisterende.tagName === "DIV");
    var [indsæt, annul, fjern] = bag.querySelectorAll(".mnr-knapper button");
    var mf = null;

    function luk() {
      bag.remove();
      if (window.mathVirtualKeyboard) try { window.mathVirtualKeyboard.hide(); } catch (e) {}
      mål.focus();
      if (gemtRange) { sel.removeAllRanges(); sel.addRange(gemtRange); }
    }
    annul.addEventListener("click", luk);
    bag.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); luk(); } });
    if (fjern) fjern.addEventListener("click", function () { eksisterende.remove(); luk(); });

    indsæt.addEventListener("click", function () {
      if (!mf) return;
      var latex = retLatex(mf.getValue("latex")).trim();
      if (!latex) { luk(); return; }
      var blok = boks.checked;
      var ny = document.createElement(blok ? "div" : "span");
      ny.className = "mn-formel";
      ny.setAttribute("data-latex", latex);
      ny.setAttribute("contenteditable", "false");
      var mml = window.MathLive.convertLatexToMathMl(latex);
      // Står der stadig et råt ^ eller _ (fx fra en død tast på dansk tastatur), så læs formlen igen som tekst
      if (/>\s*[\^_]\s*</.test(mml)) {
        try { latex = window.MathLive.convertAsciiMathToLatex(mf.getValue("ascii-math")); mml = window.MathLive.convertLatexToMathMl(latex); } catch (e) {}
        ny.setAttribute("data-latex", latex);
      }
      ny.innerHTML = '<math xmlns="http://www.w3.org/1998/Math/MathML" display="' + (blok ? "block" : "inline") + '">' + mml + "</math>";
      bag.remove();
      if (window.mathVirtualKeyboard) try { window.mathVirtualKeyboard.hide(); } catch (e) {}
      if (eksisterende) { eksisterende.replaceWith(ny); }
      else {
        var r = gemtRange;
        if (!r) { r = document.createRange(); r.selectNodeContents(mål); r.collapse(false); }
        r.deleteContents();
        r.insertNode(ny);
        if (!blok) ny.after(document.createTextNode(" "));
        r = document.createRange(); r.setStartAfter(blok ? ny : (ny.nextSibling || ny)); r.collapse(true);
        gemtRange = r;
      }
      sidsteRange = gemtRange ? gemtRange.cloneRange() : null;
      mål.focus();
      if (gemtRange) { sel.removeAllRanges(); sel.addRange(gemtRange); }
      besked("Formlen er sat ind. Husk at trykke Gem.");
    });

    hentMathLive().then(function (ML) {
      mf = new ML.MathfieldElement();
      mf.mathVirtualKeyboardPolicy = "manual";
      mf.style.background = "#fff"; mf.style.color = "#0a131c";
      mf.style.setProperty("--caret-color", "#0a131c");
      mf.smartFence = true;
      mf.smartSuperscript = true;
      mf.value = eksisterende ? eksisterende.getAttribute("data-latex") || "" : "";
      var felt = bag.querySelector(".mnr-felt");
      felt.innerHTML = "";
      felt.appendChild(mf);
      var tastatur = document.createElement("button");
      tastatur.type = "button"; tastatur.className = "mnr-tastatur"; tastatur.textContent = "⌨";
      tastatur.title = "Vis/skjul formeltastatur";
      tastatur.addEventListener("click", function () {
        mf.focus();
        var vk = window.mathVirtualKeyboard;
        if (vk) vk.visible ? vk.hide() : vk.show();
      });
      felt.appendChild(tastatur);
      var g = bag.querySelector(".mnr-genveje");
      GENVEJE.forEach(function (x) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = x[0]; b.title = x[2];
        b.addEventListener("mousedown", function (e) { e.preventDefault(); });
        b.addEventListener("click", function () { mf.executeCommand(["insert", x[1], { selectionMode: "placeholder" }]); mf.focus(); });
        g.appendChild(b);
      });
      mf.addEventListener("input", function () {
        var l = mf.getValue("latex"), r = retLatex(l);
        if (r !== l) { mf.value = r; mf.position = mf.lastOffset; }
      });
      mf.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey || !e.shiftKey)) { e.preventDefault(); indsæt.click(); }
      });
      setTimeout(function () { mf.focus(); }, 30);
    }).catch(function () {
      bag.querySelector(".mnr-felt").innerHTML = '<span class="mnr-hjaelp">Formel-editoren kunne ikke hentes. Prøv at genindlæse siden.</span>';
    });
  }
})();
