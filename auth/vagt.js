/* Maskinenoter: login-vagt.
   Ligger øverst i <head> på alle sider: <script src="(sti)/auth/vagt.js"></script>
   1. Skjuler siden, indtil vi ved om du er logget ind.
   2. Ikke logget ind -> sendes til login.html (og tilbage bagefter).
   3. Logget ind -> siden vises, og visningen gemmes i tabellen sidevisninger.
   Formålet er at se hvem der bruger siden. Filerne er stadig offentlige på GitHub. */
(function () {
  "use strict";
  var mig = document.currentScript;
  var ROD = mig.src.replace(/auth\/vagt\.js(\?.*)?$/, "");   // sidens rod, fx https://maskinenoter.dk/
  var STIL_ID = "mn-skjul";

  // Studieværktøjer (søg, favoritter, læst, fejlknap, tema, app): studie/studie.js
  var studie = document.createElement("script");
  studie.src = ROD + "studie/studie.js";
  document.head.appendChild(studie);

  // Fælles mobiltilpasning for alle sider (gælder kun telefoner, se mobil.css)
  var mobil = document.createElement("link");
  mobil.rel = "stylesheet"; mobil.href = ROD + "mobil.css";
  document.head.appendChild(mobil);

  // Skjul siden med det samme (før noget tegnes)
  var stil = document.createElement("style");
  stil.id = STIL_ID;
  stil.textContent = "html{visibility:hidden!important;background:#0a131c}";
  document.head.appendChild(stil);
  function vis() { var s = document.getElementById(STIL_ID); if (s) s.remove(); }

  // Nødudgang: hvis noget hænger (fx ingen net til Supabase), vises siden efter 8 s
  var nød = setTimeout(vis, 8000);

  function hent(src) {
    return new Promise(function (ok, fejl) {
      var s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = fejl;
      document.head.appendChild(s);
    });
  }

  var påVej = false;
  function tilLogin() {
    if (påVej) return;
    påVej = true;
    location.replace(ROD + "login.html?til=" + encodeURIComponent(location.href));
  }

  // Sti relativt til sidens rod, fx "noter/el2/trefaset.html?vis=quiz#m5"
  function sti() {
    var her = location.href;
    return her.indexOf(ROD) === 0 ? her.slice(ROD.length) || "index.html" : location.pathname + location.search + location.hash;
  }

  // Sider med data-log="nej" på script-tagget (fx admin.html) tæller ikke med i statistikken
  var LOG = mig.getAttribute("data-log") !== "nej";

  var sidst = null;
  function log(klient, bruger) {
    if (!LOG) return;
    var s = sti();
    if (s === sidst) return;          // samme side to gange i træk tæller kun én gang
    sidst = s;
    klient.from("sidevisninger").insert({ bruger_id: bruger.id, sti: s.slice(0, 500), titel: (document.title || "").slice(0, 200) })
      .then(function (r) { if (r.error) console.warn("Maskinenoter: kunne ikke gemme sidevisning", r.error.message); });
  }

  hent(ROD + "auth/config.js").then(function () {
    var cfg = window.MN_AUTH || {};
    if (!cfg.url || !cfg.anonKey) { clearTimeout(nød); vis(); return; }  // login ikke sat op endnu
    return (window.supabase ? Promise.resolve() : hent(ROD + "auth/supabase.js")).then(function () {
      var klient = window.supabase.createClient(cfg.url, cfg.anonKey);
      return klient.auth.getSession().then(function (r) {
        var session = r.data && r.data.session;
        if (!session && !navigator.onLine) { clearTimeout(nød); vis(); return; }  // offline (installeret app): vis den gemte side
        if (!session) { tilLogin(); return; }
        clearTimeout(nød);
        var bruger = session.user;
        window.mnAuth = {
          klient: klient,
          bruger: bruger,
          navn: (bruger.user_metadata && bruger.user_metadata.navn) || bruger.email,
          logUd: function () { return klient.auth.signOut().then(tilLogin); },
        };
        // Admins rettelser af tekster og bokse (rediger/rediger.js) lægges på, før siden vises.
        // Højst 1,5 s ventetid. Slås fra med data-rediger="nej".
        var rettelser = mig.getAttribute("data-rediger") === "nej" ? Promise.resolve()
          : hent(ROD + "rediger/rediger.js").then(function () { return window.mnRediger && window.mnRediger.klar; });
        Promise.race([rettelser.catch(function () {}), new Promise(function (ok) { setTimeout(ok, 1500); })]).then(vis);
        log(klient, bruger);
        // Ryk automatisk til næste semester, når alle eksamener i dit semester er overstået (én gang pr. besøg)
        try {
          if (!sessionStorage.getItem("mn-semtjek")) {
            sessionStorage.setItem("mn-semtjek", "1");
            klient.rpc("tjek_semester").then(function (r) {
              if (r.error || !r.data) return;
              try { localStorage.setItem("mn-nyt-semester", r.data); } catch (e) {}
              var t = r.data === "Færdig" ? "Tillykke! Du er færdig med uddannelsen." : "Tillykke med eksamen! Du er rykket til " + r.data + ".";
              if (window.mnStudie && window.mnStudie.toast) window.mnStudie.toast(t);
            });
          }
        } catch (e) {}
        window.addEventListener("hashchange", function () { log(klient, bruger); });
        klient.auth.onAuthStateChange(function (hændelse) { if (hændelse === "SIGNED_OUT") tilLogin(); });
        document.dispatchEvent(new CustomEvent("mn-auth", { detail: window.mnAuth }));
        // Fællesskab (nyheder, kommentarer): slås fra på en side med data-faelles="nej"
        if (mig.getAttribute("data-faelles") !== "nej") hent(ROD + "faelles/faelles.js").catch(function () {});
        // Besked om privatlivspolitikken, hvis man ikke har set den nyeste version
        hent(ROD + "auth/privatliv.js").catch(function () {});
        // Maskinmester-botten (AI-chat på alle sider undtagen forsiden): slås fra på en side med data-bot="nej"
        if (mig.getAttribute("data-bot") !== "nej") hent(ROD + "bot/bot.js").catch(function () {});
      });
    });
  }).catch(function (e) {
    console.warn("Maskinenoter: login kunne ikke indlæses", e);
    clearTimeout(nød); vis();
  });
})();
