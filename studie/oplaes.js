/* Maskinenoter: oplæsning af tekst med en dansk stemme.
   1. Forsøger Supabase Edge Function "oplaesning" (neural dansk stemme, nøglen ligger kun i Supabase).
   2. Virker den ikke (ikke sat op, offline, ikke logget ind), bruges browserens egen danske stemme.
   Brug: mnOplaes.laes(tekst), mnOplaes.stop(), mnOplaes.tekstFraHtml(html), mnOplaes.slaaetTil(), mnOplaes.saet(bool).
   Til/fra gemmes i localStorage (mn-s-oplaes). */
(function () {
  var NOEGLE = "mn-s-oplaes";
  var lyd = null, lydUrl = null, nr = 0, serverVirker = true;
  var cache = new Map(); // tekst -> objectURL (inden for siden)
  var lyttere = [];

  function slaaetTil() { try { return localStorage.getItem(NOEGLE) === "1"; } catch (e) { return false; } }
  function saet(til) {
    try { localStorage.setItem(NOEGLE, til ? "1" : "0"); } catch (e) {}
    if (!til) stop();
  }

  /* ---------- HTML -> tekst der lyder godt ---------- */
  var ERSTAT = [
    [/o\/min/g, " omdrejninger i minuttet"],
    [/√\s*\(?(\d+)\)?/g, " kvadratroden af $1 "],
    [/√/g, " kvadratroden af "],
    [/²/g, " i anden"], [/³/g, " i tredje"],
    [/·|×/g, " gange "],
    [/\s\/\s/g, " divideret med "],
    [/−|–(?=\s*\d)/g, " minus "],
    [/≈/g, " cirka "], [/≤/g, " mindre end eller lig med "], [/≥/g, " større end eller lig med "],
    [/</g, " mindre end "], [/>/g, " større end "], [/=/g, " lig med "],
    [/±/g, " plus minus "],
    [/°C/g, " grader celsius"], [/°/g, " grader"],
    [/\b[Cc]a\. /g, "cirka "], [/\bfx\. ?/g, "for eksempel "],
    [/\blx\b/g, "lux"], [/\blm\b/g, "lumen"], [/\bNm\b/g, "newtonmeter"],
    [/%/g, " procent"], [/‰/g, " promille"],
    [/Ω/g, " ohm"], [/φ|ϕ/g, "fi"], [/Δ|δ/g, "delta "], [/η/g, "eta"], [/π/g, "pi"],
    [/ω/g, "omega"], [/λ/g, "lambda"], [/μ|µ/g, "mikro"], [/α/g, "alfa"], [/β/g, "beta"], [/ρ/g, "rho"],
    [/\b(cos|sin|tan)\s*fi\b/g, "cosinus fi"],
    [/([A-Za-zæøå])_\{?([A-Za-z0-9]+)\}?/g, "$1 $2"],
    [/\^\{?(\d+)\}?/g, " i $1."],
    [/\s+/g, " "],
  ];
  function tekstFraHtml(html) {
    var d = document.createElement("div");
    d.innerHTML = html || "";
    d.querySelectorAll(".mn-formel").forEach(function (f) {
      f.replaceWith(document.createTextNode(" " + (f.getAttribute("data-tekst") || f.textContent) + " "));
    });
    d.querySelectorAll("math, script, style").forEach(function (m) { m.replaceWith(document.createTextNode(" " + m.textContent + " ")); });
    d.querySelectorAll("sub").forEach(function (m) { m.replaceWith(document.createTextNode(" " + m.textContent)); });
    d.querySelectorAll("sup").forEach(function (m) { m.replaceWith(document.createTextNode(" i " + m.textContent + ".")); });
    return tilTale(d.textContent);
  }
  function tilTale(t) {
    t = String(t || "");
    ERSTAT.forEach(function (r) { t = t.replace(r[0], r[1]); });
    return t.trim();
  }

  /* ---------- afspilning ---------- */
  function meld(tilstand) { lyttere.forEach(function (fn) { try { fn(tilstand); } catch (e) {} }); }
  function stop() {
    nr++;
    if (lyd) { lyd.pause(); lyd = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    meld("stop");
  }

  function hentServerLyd(tekst) {
    if (cache.has(tekst)) return Promise.resolve(cache.get(tekst));
    return new Promise(function (ok, fejl) {
      var vent = function () {
        var a = window.mnAuth;
        if (!a || !a.klient || !a.klient.functions) return fejl(new Error("ingen login"));
        a.klient.functions.invoke("oplaesning", { body: { tekst: tekst } }).then(function (r) {
          if (r.error || !(r.data instanceof Blob) || !r.data.size) return fejl(r.error || new Error("tomt svar"));
          var url = URL.createObjectURL(r.data);
          cache.set(tekst, url); ok(url);
        }, fejl);
      };
      if (window.mnAuth) vent(); else setTimeout(vent, 800);
    });
  }

  function bedsteStemme() {
    if (!window.speechSynthesis) return null;
    var st = speechSynthesis.getVoices().filter(function (v) { return /^da([-_]|$)/i.test(v.lang); });
    if (!st.length) return null;
    var point = function (v) {
      var n = v.name;
      return (/natural|neural|online/i.test(n) ? 4 : 0) + (/premium|enhanced|forbedret/i.test(n) ? 3 : 0) +
        (/google/i.test(n) ? 2 : 0) + (/christel|jeppe|sara|magnus/i.test(n) ? 1 : 0) + (v.localService ? 0 : 1);
    };
    return st.sort(function (a, b) { return point(b) - point(a); })[0];
  }
  function laesMedBrowser(tekst, mit) {
    if (!window.speechSynthesis) { meld("fejl"); return; }
    // Chrome stopper lange ytringer efter ca. 15 s, så teksten deles i sætninger
    var dele = tekst.split(/(?<=[^\d\s][.!?:])\s+/);
    var stemme = bedsteStemme();
    speechSynthesis.cancel();
    dele.forEach(function (d, i) {
      d = d.trim(); if (!d) return;
      var u = new SpeechSynthesisUtterance(d);
      u.lang = "da-DK"; u.rate = 1; if (stemme) u.voice = stemme;
      if (i === dele.length - 1) u.onend = function () { if (mit === nr) meld("slut"); };
      speechSynthesis.speak(u);
    });
  }

  function laes(tekst) {
    stop();
    var mit = ++nr;
    tekst = tilTale(tekst).slice(0, 2500);
    if (!tekst) return;
    meld("henter");
    var brugBrowser = function () { if (mit === nr) { meld("spiller"); laesMedBrowser(tekst, mit); } };
    if (!serverVirker) return brugBrowser();
    hentServerLyd(tekst).then(function (url) {
      if (mit !== nr) return;
      lyd = new Audio(url);
      lyd.onended = function () { if (mit === nr) meld("slut"); };
      lyd.play().then(function () { meld("spiller"); }, function () { brugBrowser(); });
    }, function () { serverVirker = false; brugBrowser(); });
  }

  // Stemmerne indlæses asynkront i nogle browsere
  if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () {}; }

  window.mnOplaes = {
    laes: laes, stop: stop, tekstFraHtml: tekstFraHtml, slaaetTil: slaaetTil, saet: saet,
    paaTilstand: function (fn) { lyttere.push(fn); },
  };
})();
