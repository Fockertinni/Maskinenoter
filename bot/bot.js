/* Maskinenoter: Maskinmester-botten.
   Hentes automatisk af auth/vagt.js, når man er logget ind.
   Viser en knap "Spørg botten" nederst til højre på alle fagsider (noter/<fag>/ og modeller/el2/)
   og på forsiden (index.html), når man har klikket ind på et fag (#m5-el2, #m5-el2-trefaset osv.).
   Spørgsmålet sendes til Supabase Edge Function'en "maskinmester-botten", som spørger Claude
   ud fra fagets noter (bot/kontekst/<fag>.md). API-nøglen ligger kun i Supabase.
   En side kan slå botten fra med data-bot="nej" på vagt.js-tagget. */
(function () {
  "use strict";
  if (window.mnBot) return;
  window.mnBot = true;

  var mig = document.currentScript;
  var ROD = mig ? mig.src.replace(/bot\/bot\.js(\?.*)?$/, "") : location.origin + "/";
  var her = location.href.split("#")[0].split("?")[0];
  var STI = her.indexOf(ROD) === 0 ? her.slice(ROD.length) : location.pathname.replace(/^\//, "");

  var FAG = {
    el1: "Elektroteknik 1", term: "Termodynamik", stud: "Studiekompetence",
    el2: "Elektroteknik 2", pa1: "Procesanalyse og automation 1", forb: "Forbrændingsmotoranlæg", drift: "Driftsøkonomi",
  };
  var FORSIDE = STI === "" || STI === "index.html";
  var m = STI.match(/^noter\/([a-z0-9]+)\//);
  var fag = m ? m[1] : (/^modeller\/el2\//.test(STI) ? "el2" : null);
  // Forsiden: faget læses af adressen (#m5-el2). Uden fag i adressen er knappen skjult.
  function fagFraHash() {
    var h = decodeURIComponent(location.hash.slice(1)).split("-");
    return /^m\d$/.test(h[0]) && FAG[h[1]] ? h[1] : null;
  }
  if (FORSIDE) fag = fagFraHash();
  else if (!fag || !FAG[fag]) return;

  function NOEGLE() { return "mn-bot-" + fag; }
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function gemt() { try { return JSON.parse(sessionStorage.getItem(NOEGLE())) || []; } catch (e) { return []; } }
  function gem(h) { try { sessionStorage.setItem(NOEGLE(), JSON.stringify(h.slice(-30))); } catch (e) {} }

  // Lille, sikker markdown: fed, kursiv, `kode`, links til sider på Maskinenoter.dk og https, lister og afsnit
  function inline(t) {
    t = esc(t);
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    t = t.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, "$1<i>$2</i>");
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (hel, tekst, url) {
      url = url.replace(/&amp;/g, "&");
      var ok = /^https:\/\/[^\s"'<>]+$/.test(url) ? url : /^\/?(noter|modeller)\/[A-Za-z0-9_.\/#?=-]+$/.test(url) ? ROD + url.replace(/^\//, "") : null;
      return ok ? '<a href="' + esc(ok) + '">' + tekst + "</a>" : tekst;
    });
    return t;
  }
  function md(tekst) {
    var ud = [], liste = null;
    function luk() { if (liste) { ud.push("</" + liste + ">"); liste = null; } }
    String(tekst).split(/\n/).forEach(function (l) {
      var p = l.match(/^\s*[-*•]\s+(.*)$/), n = l.match(/^\s*\d+[.)]\s+(.*)$/);
      if (p || n) {
        var type = p ? "ul" : "ol";
        if (liste !== type) { luk(); ud.push("<" + type + ">"); liste = type; }
        ud.push("<li>" + inline((p || n)[1]) + "</li>");
      } else if (!l.trim()) { luk(); }
      else {
        luk();
        var h = l.match(/^#{1,6}\s+(.*)$/);
        ud.push("<p>" + (h ? "<b>" + inline(h[1]) + "</b>" : inline(l)) + "</p>");
      }
    });
    luk();
    return ud.join("");
  }

  var CSS = [
    ".mnb{--b-bg:var(--surface,#122130);--b-fg:var(--fg,#eef2f6);--b-mu:var(--muted,#9aa7b4);--b-li:var(--line,#23354a);--b-ac:var(--accent,#f08a35);--b-ho:var(--hover,#182a3c);--b-bund:var(--bg,#0a131c);font-family:var(--sans,-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,Roboto,Arial,sans-serif);color:var(--b-fg);font-size:15px;line-height:1.5}",
    ".mnb *{box-sizing:border-box}",
    ".mnb [hidden]{display:none!important}",
    ".mnb button,.mnb textarea{font:inherit;color:inherit}",
    ".mnb-aabn{position:fixed;right:18px;bottom:18px;z-index:950;display:flex;align-items:center;gap:.5rem;background:var(--b-ac);color:#0a131c;border:0;border-radius:999px;padding:.7rem 1.1rem .7rem .9rem;font-weight:650!important;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35)}",
    ".mnb-aabn svg{width:20px;height:20px}",
    ".mnb-aabn:hover{filter:brightness(1.06)}",
    ".mnb-panel{position:fixed;right:18px;bottom:18px;z-index:960;width:min(420px,calc(100vw - 24px));height:min(640px,calc(100vh - 36px));display:flex;flex-direction:column;background:var(--b-bund);border:1px solid var(--b-li);border-radius:18px;box-shadow:0 12px 48px rgba(0,0,0,.5);overflow:hidden}",
    ".mnb-top{display:flex;align-items:center;gap:.6rem;padding:.75rem .9rem;border-bottom:1px solid var(--b-li);background:var(--b-bg)}",
    ".mnb-top .mnb-titel{flex:1;min-width:0}",
    ".mnb-top b{display:block;font-size:1rem}",
    ".mnb-top small{color:var(--b-mu);font-size:.8rem}",
    ".mnb-ikon{background:none;border:0;color:var(--b-mu);border-radius:8px;padding:.35rem .5rem;cursor:pointer;font-size:.85rem!important}",
    ".mnb-ikon:hover{background:var(--b-ho);color:var(--b-fg)}",
    ".mnb-log{flex:1;overflow-y:auto;padding:1rem .9rem;display:flex;flex-direction:column;gap:.7rem}",
    ".mnb-b{max-width:88%;padding:.6rem .8rem;border-radius:14px;overflow-wrap:anywhere}",
    ".mnb-b p{margin:0}",
    ".mnb-b p+p,.mnb-b ul+p,.mnb-b ol+p{margin-top:.45rem}",
    ".mnb-b ul,.mnb-b ol{margin:.3rem 0;padding-left:1.3rem}",
    ".mnb-b code{background:rgba(255,255,255,.08);padding:0 .25rem;border-radius:4px;font-size:.92em}",
    ".mnb-b a{color:var(--b-ac)}",
    ".mnb-bruger{align-self:flex-end;background:var(--b-ac);color:#0a131c;border-bottom-right-radius:4px;white-space:pre-wrap}",
    ".mnb-bot{align-self:flex-start;background:var(--b-bg);border:1px solid var(--b-li);border-bottom-left-radius:4px}",
    ".mnb-fejl{align-self:center;color:#ff8a7a;font-size:.88rem;text-align:center;max-width:95%}",
    ".mnb-tænker{color:var(--b-mu)}",
    ".mnb-tænker span{display:inline-block;animation:mnb-p 1.2s infinite}",
    ".mnb-tænker span:nth-child(2){animation-delay:.2s}.mnb-tænker span:nth-child(3){animation-delay:.4s}",
    "@keyframes mnb-p{0%,80%,100%{opacity:.2}40%{opacity:1}}",
    ".mnb-forslag{display:flex;flex-wrap:wrap;gap:.4rem}",
    ".mnb-forslag button{background:none;border:1px solid var(--b-li);border-radius:999px;padding:.3rem .7rem;font-size:.85rem!important;color:var(--b-mu);cursor:pointer;text-align:left}",
    ".mnb-forslag button:hover{color:var(--b-fg);border-color:var(--b-ac)}",
    ".mnb-form{border-top:1px solid var(--b-li);padding:.6rem .7rem .5rem;background:var(--b-bg)}",
    ".mnb-felt{display:flex;gap:.5rem;align-items:flex-end}",
    ".mnb-felt textarea{flex:1;resize:none;min-height:2.6rem;max-height:9rem;background:var(--b-bund);border:1px solid var(--b-li);border-radius:12px;padding:.55rem .7rem;outline:0;font-size:15px!important}",
    ".mnb-felt textarea:focus{border-color:var(--b-ac)}",
    ".mnb-send{background:var(--b-ac);color:#0a131c!important;border:0;border-radius:12px;padding:.6rem .9rem;font-weight:650!important;cursor:pointer}",
    ".mnb-send:disabled{opacity:.5;cursor:default}",
    ".mnb-info{display:flex;justify-content:space-between;gap:.5rem;color:var(--b-mu);font-size:.75rem;margin-top:.35rem}",
    "@media (max-width:560px),(max-height:500px){.mnb-panel{right:0;bottom:0;width:100%;height:100dvh;border-radius:0;border:0;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}" +
      // Rund knap uden tekst på mobil, så den ikke dækker for noterne
      ".mnb-aabn{right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));width:50px;height:50px;padding:0;justify-content:center}.mnb-aabn span{display:none}.mnb-aabn svg{width:23px;height:23px}" +
      ".mnb-ikon{min-width:44px;min-height:44px}.mnb-send{min-height:44px}.mnb-forslag button{padding:.55rem .8rem}.mnb-felt textarea{font-size:16px!important}}",
    "@media print{.mnb{display:none!important}}",
  ].join("\n");

  var FORSLAG = {
    el1: ["Forklar forskellen på effektiv værdi og spidsværdi", "Hvordan regner jeg en RLC-kreds?"],
    term: ["Hvad er forskellen på cp og cv?", "Forklar en Carnot-proces kort"],
    stud: ["Hvordan skriver jeg en god problemformulering?", "Hvad er forskellen på kvalitativ og kvantitativ metode?"],
    el2: ["Forklar stjerne og trekant", "Hvordan synkroniserer man en generator?"],
    pa1: ["Hvad er forskellen på XIC og XIO?", "Forklar SPU-metoden"],
    forb: ["Hvordan virker en turbolader?", "Forklar en totakts krydshovedmotor"],
    drift: ["Hvad er dækningsbidrag?", "Hvordan regner jeg nutidsværdi?"],
  };

  function start(auth) {
    if (document.getElementById("mnb")) return;
    var stil = document.createElement("style");
    stil.textContent = CSS;
    document.head.appendChild(stil);

    var rod = document.createElement("div");
    rod.className = "mnb";
    rod.id = "mnb";
    rod.innerHTML =
      '<button type="button" class="mnb-aabn" aria-haspopup="dialog" aria-label="Spørg botten">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>' +
        "<span>Spørg botten</span></button>" +
      '<section class="mnb-panel" role="dialog" aria-label="Maskinmester-botten" hidden>' +
        '<div class="mnb-top"><div class="mnb-titel"><b>Maskinmester-botten</b><small data-undertitel></small></div>' +
          '<button type="button" class="mnb-ikon" data-ny title="Start en ny samtale">Ny samtale</button>' +
          '<button type="button" class="mnb-ikon" data-luk aria-label="Luk">✕</button></div>' +
        '<div class="mnb-log" aria-live="polite"></div>' +
        '<form class="mnb-form"><div class="mnb-felt">' +
          '<textarea rows="1" maxlength="1500" placeholder="Skriv dit spørgsmål …" aria-label="Dit spørgsmål"></textarea>' +
          '<button type="submit" class="mnb-send">Send</button></div>' +
          '<div class="mnb-info"><span>Botten kan tage fejl. Tjek altid med noterne.</span><span data-tael></span></div>' +
        "</form>" +
      "</section>";
    document.body.appendChild(rod);

    var knap = rod.querySelector(".mnb-aabn"), panel = rod.querySelector(".mnb-panel"), log = rod.querySelector(".mnb-log");
    var form = rod.querySelector("form"), felt = rod.querySelector("textarea"), send = rod.querySelector(".mnb-send"), tael = rod.querySelector("[data-tael]");
    var historik = gemt(), venter = false;

    function vis(t) { tael.textContent = t; }
    function opdaterTael(brugt, loft) { if (loft && loft < 100000) vis(brugt + " af " + loft + " i dag"); else vis(""); }

    function boble(rolle, tekst) {
      var d = document.createElement("div");
      d.className = "mnb-b mnb-" + rolle;
      if (rolle === "bot") d.innerHTML = md(tekst); else d.textContent = tekst;
      log.appendChild(d);
      return d;
    }
    function tegn() {
      log.innerHTML = "";
      var hej = boble("bot", "Hej! Jeg er **Maskinmester-botten**. Spørg mig om " + FAG[fag] + ", så svarer jeg ud fra noterne på siden og linker til emnerne.");
      if (!historik.length) {
        var f = document.createElement("div");
        f.className = "mnb-forslag";
        (FORSLAG[fag] || []).forEach(function (s) {
          var b = document.createElement("button");
          b.type = "button"; b.textContent = s;
          b.onclick = function () { felt.value = s; spoerg(); };
          f.appendChild(b);
        });
        hej.insertAdjacentElement("afterend", f);
      }
      historik.forEach(function (h) { boble(h.rolle, h.tekst); });
      log.scrollTop = log.scrollHeight;
    }

    var undertitel = rod.querySelector("[data-undertitel]");
    // Vis knappen kun når der er et fag (på forsiden skifter det, når man klikker rundt)
    function skiftFag(nyt) {
      if (!FAG[nyt]) { fag = null; panel.hidden = true; knap.hidden = true; return; }
      if (nyt !== fag) {
        fag = nyt; historik = gemt();
        undertitel.textContent = "Svarer ud fra noterne til " + FAG[fag];
        if (!panel.hidden) tegn();
      }
      if (panel.hidden) knap.hidden = false;
    }
    var start0 = fag; fag = null; skiftFag(start0);
    if (FORSIDE) window.addEventListener("hashchange", function () { if (!venter) skiftFag(fagFraHash()); });

    function aabn() {
      panel.hidden = false; knap.hidden = true;
      tegn(); felt.focus();
      auth.klient.rpc("bot_status").then(function (r) {
        var s = r.data && r.data[0];
        if (s) opdaterTael(s.brugt_i_dag, s.loft_pr_bruger);
        if (s && !s.slaaet_til) vis("Botten holder pause");
      });
    }
    function luk() { panel.hidden = true; knap.hidden = false; knap.focus(); }

    function fejlBesked(r) {
      var e = r.error, ctx = e && e.context;
      if (ctx && typeof ctx.json === "function") {
        return ctx.json().then(function (d) {
          if (d && d.loft) opdaterTael(d.brugt, d.loft);
          return (d && d.fejl) || "Botten kunne ikke svare lige nu.";
        }, function () { return "Botten kunne ikke svare lige nu."; });
      }
      return Promise.resolve(/fetch|network/i.test(e && e.message || "") ? "Ingen forbindelse til botten. Tjek dit net." : "Botten er ikke klar endnu. Prøv igen senere.");
    }

    function spoerg() {
      var q = felt.value.trim();
      if (!q || venter) return;
      venter = true; send.disabled = true;
      felt.value = ""; felt.style.height = "";
      var forslag = log.querySelector(".mnb-forslag"); if (forslag) forslag.remove();
      boble("bruger", q);
      var t = boble("bot", "");
      t.classList.add("mnb-tænker");
      t.innerHTML = "Tænker<span>.</span><span>.</span><span>.</span>";
      log.scrollTop = log.scrollHeight;
      var tidligere = historik.slice(-8);
      auth.klient.functions.invoke("maskinmester-botten", {
        body: { fag: fag, sti: STI, spoergsmaal: q, historik: tidligere },
      }).then(function (r) {
        if (r.error || !r.data || !r.data.svar) {
          return fejlBesked(r).then(function (besked) {
            t.remove();
            var f = document.createElement("div");
            f.className = "mnb-fejl"; f.textContent = besked;
            log.appendChild(f);
            felt.value = q;
          });
        }
        t.classList.remove("mnb-tænker");
        t.innerHTML = md(r.data.svar);
        historik.push({ rolle: "bruger", tekst: q }, { rolle: "bot", tekst: r.data.svar });
        gem(historik);
        opdaterTael(r.data.brugt, r.data.loft);
      }).catch(function () {
        t.remove();
        var f = document.createElement("div");
        f.className = "mnb-fejl"; f.textContent = "Ingen forbindelse til botten. Prøv igen.";
        log.appendChild(f);
        felt.value = q;
      }).then(function () {
        venter = false; send.disabled = false;
        log.scrollTop = log.scrollHeight;
        felt.focus();
      });
    }

    knap.addEventListener("click", aabn);
    rod.querySelector("[data-luk]").addEventListener("click", luk);
    rod.querySelector("[data-ny]").addEventListener("click", function () { historik = []; gem(historik); tegn(); felt.focus(); });
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") luk(); });
    form.addEventListener("submit", function (e) { e.preventDefault(); spoerg(); });
    felt.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); spoerg(); } });
    felt.addEventListener("input", function () { felt.style.height = ""; felt.style.height = Math.min(felt.scrollHeight, 144) + "px"; });
  }

  if (window.mnAuth) start(window.mnAuth);
  else document.addEventListener("mn-auth", function (e) { start(e.detail); });
})();
