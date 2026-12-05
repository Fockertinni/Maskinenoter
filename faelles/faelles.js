/* Maskinenoter: fællesskab.
   Hentes automatisk af auth/vagt.js, når man er logget ind. Gør tre ting:
   1. Nyhedsbanner nederst på alle sider (nyheder skrives på admin-faelles.html).
   2. "Spørgsmål og kommentarer" nederst på alle sider under noter/.
   3. For admin: et link "Fællesskab" med antal nye ting på forsiden og admin.html.
   Kræver supabase/migrationer/2026-11-30-faellesskab.sql. Er den ikke kørt, sker der bare ingenting. */
(function () {
  "use strict";
  if (window.mnFaelles) return;
  window.mnFaelles = true;

  var mig = document.currentScript;
  var ROD = mig ? mig.src.replace(/faelles\/faelles\.js(\?.*)?$/, "") : location.origin + "/";
  var her = location.href.split("#")[0].split("?")[0];
  var STI = her.indexOf(ROD) === 0 ? (her.slice(ROD.length) || "index.html") : location.pathname.replace(/^\//, "");
  if (/\/$/.test(STI) || STI === "") STI += "index.html";

  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function gem(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function hent(k, std) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? std : v; } catch (e) { return std; } }
  function siden(t) {
    var s = (Date.now() - new Date(t).getTime()) / 1000;
    if (s < 60) return "lige nu";
    if (s < 3600) return Math.floor(s / 60) + " min. siden";
    if (s < 86400) return Math.floor(s / 3600) + " t. siden";
    if (s < 86400 * 7) { var d = Math.floor(s / 86400); return d + (d === 1 ? " dag" : " dage") + " siden"; }
    return new Date(t).toLocaleDateString("da-DK", { day: "numeric", month: "short", year: "numeric" });
  }
  // Links i nyheder: relative stier regnes fra sidens rod; kun http(s) og relative stier tillades
  function url(l) {
    if (!l) return "";
    if (/^https?:\/\//i.test(l)) return l;
    if (/^[a-z]+:/i.test(l)) return "";
    return ROD + l.replace(/^\/+/, "");
  }

  var CSS = [
    ".mnf{--f-bg:var(--surface,#122130);--f-fg:var(--fg,#eef2f6);--f-mu:var(--muted,#9aa7b4);--f-li:var(--line,#23354a);--f-ac:var(--accent,#f08a35);--f-ho:var(--hover,#182a3c);font-family:var(--sans,-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,Roboto,Arial,sans-serif);color:var(--f-fg)}",
    ".mnf *{box-sizing:border-box}",
    ".mnf button,.mnf textarea{font:inherit;color:inherit}",
    ".mnf-knap{background:var(--f-ac);color:#0a131c!important;border:0;border-radius:10px;padding:.5rem 1rem;font-weight:650!important;cursor:pointer}",
    ".mnf-knap:disabled{opacity:.5;cursor:default}",
    ".mnf-stille{background:none;border:0;color:var(--f-mu);padding:.2rem .4rem;border-radius:6px;cursor:pointer;font-size:.85rem!important}",
    ".mnf-stille:hover{color:var(--f-fg);background:var(--f-ho)}",
    /* kommentarer */
    ".mnf-k{max-width:820px;margin:3.5rem auto 0;padding:2rem 0 0;border-top:1px solid var(--f-li)}",
    ".mnf-k.mnf-los{padding:2rem 16px 4rem}",
    ".mnf-k h2{margin:0 0 .3rem;font-size:1.35rem;letter-spacing:-.02em}",
    ".mnf-k .mnf-under{margin:0 0 1.2rem;color:var(--f-mu);font-size:.95rem}",
    ".mnf-k .mnf-under a{color:var(--f-ac)}",
    ".mnf-felt{background:var(--f-bg);border:1px solid var(--f-li);border-radius:14px;padding:.8rem}",
    ".mnf-felt textarea{width:100%;min-height:5.5rem;resize:vertical;background:transparent;border:0;outline:0;font-size:1rem;line-height:1.5}",
    ".mnf-felt .mnf-rk{display:flex;justify-content:space-between;align-items:center;gap:.6rem;flex-wrap:wrap;margin-top:.4rem}",
    ".mnf-felt .mnf-tael{color:var(--f-mu);font-size:.82rem}",
    ".mnf-felt:focus-within{border-color:var(--f-ac)}",
    ".mnf-liste{list-style:none;margin:1.4rem 0 0;padding:0;display:grid;gap:1rem}",
    ".mnf-kom{background:var(--f-bg);border:1px solid var(--f-li);border-radius:14px;padding:.9rem 1rem}",
    ".mnf-kom .mnf-hoved{display:flex;gap:.5rem;align-items:baseline;flex-wrap:wrap;font-size:.9rem}",
    ".mnf-kom .mnf-hoved b{font-weight:650}",
    ".mnf-kom .mnf-tid{color:var(--f-mu)}",
    ".mnf-maerke{font-size:.72rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#0a131c;background:var(--f-ac);border-radius:999px;padding:.05rem .5rem}",
    ".mnf-kom p{margin:.35rem 0 0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55}",
    ".mnf-kom .mnf-handl{margin-top:.4rem;display:flex;gap:.2rem;margin-left:-.4rem}",
    ".mnf-svar{list-style:none;margin:.8rem 0 0;padding:0 0 0 1rem;border-left:2px solid var(--f-li);display:grid;gap:.8rem}",
    ".mnf-svar .mnf-kom{background:none;border:0;padding:0}",
    ".mnf-svar .mnf-felt{margin-top:.2rem}",
    ".mnf-tom{color:var(--f-mu);margin:1.2rem 0 0}",
    ".mnf-fejl{color:#ff8a7a;font-size:.9rem}",
    /* nyhedsbanner */
    ".mnf-ny{position:fixed;z-index:60;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));max-width:min(420px,calc(100vw - 32px));",
    "  background:var(--f-bg);border:1px solid var(--f-li);border-left:4px solid var(--f-ac);border-radius:14px;padding:.85rem 2.6rem .9rem 1rem;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:mnf-ind .35s ease-out}",
    ".mnf-ny small{display:block;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--f-ac)}",
    ".mnf-ny b{display:block;font-size:1rem;line-height:1.3;margin-top:.15rem}",
    ".mnf-ny p{margin:.3rem 0 0;color:var(--f-mu);font-size:.9rem;line-height:1.45}",
    ".mnf-ny a{display:inline-block;margin-top:.45rem;color:var(--f-ac);font-weight:650;font-size:.92rem}",
    ".mnf-ny .mnf-luk{position:absolute;top:.4rem;right:.4rem;font-size:1.2rem!important;line-height:1;padding:.3rem .55rem}",
    "@keyframes mnf-ind{from{opacity:0;transform:translateY(12px)}}",
    "@media (prefers-reduced-motion:reduce){.mnf-ny{animation:none}}",
    "@media print{.mnf-ny,.mnf-k{display:none!important}}",
  ].join("\n");

  function start(auth) {
    var k = auth.klient;
    var stil = document.createElement("style");
    stil.textContent = CSS;
    document.head.appendChild(stil);

    k.rpc("er_admin").then(function (r) {
      var admin = r.data === true;
      nyheder(k);
      if (/^noter\/.+\.html$/.test(STI)) kommentarer(k, auth, admin);
      if (admin && (STI === "index.html" || STI === "admin.html")) adminLink(k);
    });
  }

  // ---------- 1. Nyhedsbanner ----------
  function nyheder(k) {
    var idag = new Date().toISOString().slice(0, 10);
    k.from("nyheder").select("id,titel,tekst,link,vis_til,oprettet").eq("aktiv", true)
      .or("vis_til.is.null,vis_til.gte." + idag).order("oprettet", { ascending: false }).limit(5)
      .then(function (r) {
        if (r.error || !r.data) return;
        var set = hent("mn-nyheder-set", []);
        var n = r.data.filter(function (x) { return set.indexOf(x.id) < 0; })[0];
        if (!n) return;
        var boks = document.createElement("aside");
        boks.className = "mnf mnf-ny";
        boks.setAttribute("aria-label", "Nyhed");
        var u = url(n.link);
        boks.innerHTML = "<small>Nyt på Maskinenoter</small><b>" + esc(n.titel) + "</b>" + (n.tekst ? "<p>" + esc(n.tekst) + "</p>" : "") +
          (u ? '<a href="' + esc(u) + '">Se det her</a>' : "") +
          '<button type="button" class="mnf-stille mnf-luk" aria-label="Luk nyheden">×</button>';
        function luk() { set.push(n.id); gem("mn-nyheder-set", set.slice(-100)); boks.remove(); }
        boks.querySelector(".mnf-luk").onclick = luk;
        var a = boks.querySelector("a"); if (a) a.addEventListener("click", luk);
        document.body.appendChild(boks);
      });
  }

  // ---------- 2. Kommentarer ----------
  function kommentarer(k, auth, admin) {
    var sek = document.createElement("section");
    sek.className = "mnf mnf-k";
    sek.id = "kommentarer";
    var titel = (document.querySelector("h1") || {}).textContent || document.title;
    var forslagUrl = ROD + "foreslaa.html?side=" + encodeURIComponent(STI) + "&titel=" + encodeURIComponent(titel.trim());
    sek.innerHTML =
      "<h2>Spørgsmål og kommentarer</h2>" +
      '<p class="mnf-under">Spørg om noget du ikke forstår, eller hjælp en medstuderende. Har du fundet en fejl eller har du selv noter? <a href="' + esc(forslagUrl) + '">Foreslå en rettelse eller ny note</a>.</p>' +
      '<div class="mnf-ny-k"></div><p class="mnf-fejl" hidden></p><ul class="mnf-liste"></ul>';
    var plads = document.querySelector("main") || document.querySelector(".wrap");
    if (!plads) { plads = document.body; sek.classList.add("mnf-los"); }
    plads.appendChild(sek);
    var liste = sek.querySelector(".mnf-liste");
    var fejlEl = sek.querySelector(".mnf-fejl");
    function fejl(t) { fejlEl.textContent = t; fejlEl.hidden = !t; }

    sek.querySelector(".mnf-ny-k").appendChild(felt("Skriv et spørgsmål eller en kommentar …", "Send", null));

    function felt(pladsholder, knaptekst, svarTil, annuller) {
      var f = document.createElement("form");
      f.className = "mnf-felt";
      f.innerHTML = '<textarea maxlength="2000" required aria-label="' + esc(pladsholder) + '" placeholder="' + esc(pladsholder) + '"></textarea>' +
        '<div class="mnf-rk"><span class="mnf-tael">Du skriver som ' + esc(auth.navn) + "</span><span>" +
        (annuller ? '<button type="button" class="mnf-stille">Annuller</button> ' : "") +
        '<button class="mnf-knap" type="submit">' + knaptekst + "</button></span></div>";
      var ta = f.querySelector("textarea"), knap = f.querySelector(".mnf-knap");
      if (annuller) f.querySelector(".mnf-stille").onclick = annuller;
      ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) f.requestSubmit(); });
      f.onsubmit = function (e) {
        e.preventDefault();
        var t = ta.value.trim();
        if (!t) return;
        knap.disabled = true; fejl("");
        k.from("kommentarer").insert({ side: STI, tekst: t, svar_til: svarTil }).then(function (r) {
          knap.disabled = false;
          if (r.error) return fejl("Kunne ikke gemme: " + r.error.message);
          ta.value = "";
          if (annuller) annuller();
          indlaes();
        });
      };
      return f;
    }

    function kort(c) {
      var li = document.createElement("li");
      li.innerHTML = '<div class="mnf-kom"><div class="mnf-hoved"><b>' + esc(c.navn || "Studerende") + "</b>" +
        (c.fra_admin ? '<span class="mnf-maerke">Forfatter</span>' : "") +
        '<span class="mnf-tid" title="' + esc(new Date(c.oprettet).toLocaleString("da-DK")) + '">' + siden(c.oprettet) + "</span></div>" +
        "<p>" + esc(c.tekst) + '</p><div class="mnf-handl"></div></div>';
      var handl = li.querySelector(".mnf-handl");
      if (c.bruger_id === auth.bruger.id || admin) {
        var slet = document.createElement("button");
        slet.type = "button"; slet.className = "mnf-stille"; slet.textContent = "Slet";
        slet.onclick = function () {
          if (slet.dataset.sikker !== "ja") { slet.dataset.sikker = "ja"; slet.textContent = "Tryk igen for at slette"; return; }
          k.from("kommentarer").delete().eq("id", c.id).then(function (r) { if (r.error) fejl("Kunne ikke slette: " + r.error.message); indlaes(); });
        };
        handl.appendChild(slet);
      }
      return li;
    }

    function indlaes() {
      k.from("kommentarer").select("id,bruger_id,navn,fra_admin,svar_til,tekst,oprettet").eq("side", STI).order("oprettet").limit(500)
        .then(function (r) {
          if (r.error) {
            // Tabellen findes ikke endnu (migrationen er ikke kørt): skjul hele sektionen
            if (/does not exist|schema cache|relation/i.test(r.error.message)) sek.remove(); else fejl(r.error.message);
            return;
          }
          var top = r.data.filter(function (c) { return !c.svar_til; }).reverse();   // nyeste spørgsmål øverst
          var svar = {};
          r.data.forEach(function (c) { if (c.svar_til) (svar[c.svar_til] = svar[c.svar_til] || []).push(c); });
          liste.innerHTML = "";
          if (!top.length) { liste.innerHTML = '<li class="mnf-tom">Ingen spørgsmål endnu. Vær den første.</li>'; return; }
          top.forEach(function (c) {
            var li = kort(c);
            var under = document.createElement("ul");
            under.className = "mnf-svar";
            (svar[c.id] || []).forEach(function (s) { under.appendChild(kort(s)); });
            var svarKnap = document.createElement("button");
            svarKnap.type = "button"; svarKnap.className = "mnf-stille";
            svarKnap.textContent = (svar[c.id] || []).length ? "Svar (" + svar[c.id].length + ")" : "Svar";
            svarKnap.onclick = function () {
              if (under.querySelector("form")) return under.querySelector("textarea").focus();
              var fli = document.createElement("li");
              fli.appendChild(felt("Skriv et svar …", "Svar", c.id, function () { fli.remove(); }));
              under.appendChild(fli);
              fli.querySelector("textarea").focus();
            };
            li.querySelector(".mnf-handl").prepend(svarKnap);
            li.querySelector(".mnf-kom").appendChild(under);
            liste.appendChild(li);
          });
          if (location.hash === "#kommentarer" && !sek.dataset.rullet) { sek.dataset.rullet = "1"; sek.scrollIntoView(); }
        });
    }
    indlaes();
  }

  // ---------- 3. Admin-link ----------
  function adminLink(k) {
    var ved = document.getElementById("konto-admin") || document.querySelector("header > div");
    if (!ved || document.getElementById("mnf-admin")) return;
    var a = document.createElement("a");
    a.id = "mnf-admin";
    a.href = ROD + "admin-faelles.html";
    a.textContent = "Fællesskab";
    if (ved.id === "konto-admin") ved.insertAdjacentElement("afterend", a);
    else ved.insertBefore(document.createTextNode(" · "), ved.firstChild), ved.insertBefore(a, ved.firstChild);
    k.rpc("admin_faelles_nyt").then(function (r) {
      var o = r.data && r.data[0];
      if (o && o.forslag_afventer > 0) a.textContent = "Fællesskab (" + o.forslag_afventer + ")";
      if (o) a.title = o.forslag_afventer + " forslag venter, " + o.kommentarer_7d + " kommentarer de sidste 7 dage";
    });
    // Undervisning (undervisere og dokumenter der venter). Vises kun, når migrationen er kørt.
    k.rpc("admin_undervisning_nyt").then(function (r) {
      if (r.error || document.getElementById("mnf-undervisning")) return;
      var o = (r.data && r.data[0]) || {};
      var n = (o.undervisere_afventer || 0) + (o.dokumenter_afventer || 0);
      var u = document.createElement("a");
      u.id = "mnf-undervisning";
      u.href = ROD + "admin-undervisning.html";
      u.textContent = "Undervisning" + (n ? " (" + n + ")" : "");
      u.title = (o.undervisere_afventer || 0) + " undervisere og " + (o.dokumenter_afventer || 0) + " dokumenter venter";
      if (a.parentNode && a.parentNode.id === "konto") a.insertAdjacentElement("afterend", u);
      else a.parentNode.insertBefore(document.createTextNode(" · "), a.nextSibling), a.parentNode.insertBefore(u, a.nextSibling.nextSibling);
    });
  }

  if (window.mnAuth) start(window.mnAuth);
  else document.addEventListener("mn-auth", function (e) { start(e.detail); });
})();
