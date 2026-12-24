/* Maskinenoter: tegneværktøj til funktionsdiagrammer og styrestrømsskemaer (plc/tegning.html).
   Alt gemmes i localStorage (nøgle mn-tegning-v1) som en liste af projekter.
   Et projekt = { navn, styr: { moduler, komp }, funk: { diagrammer, aktiv } }.
   Styrestrømsskemaet tegnes med samme mål, farver og konventioner som skolens skabelon:
   24 V øverst, 0 V nederst, PLC-kassen med In-række (grøn), PLC (grå) og Out-række (rosa). */
(function () {
  "use strict";
  var S = window.STYR_SYM, esc = S.esc;
  var NOEGLE = "mn-tegning-v1";
  var $ = function (id) { return document.getElementById(id); };

  /* ================================================================ data */
  var uid = function () { return Math.random().toString(36).slice(2, 9); };
  function nytModul(type) {
    return { id: uid(), type: type, navn: type === "plc" ? "PLC" : type === "ind" ? "Inputkort" : "Outputkort",
             ind: { pre: "In", start: 0, antal: 12 }, ud: { pre: "Out", start: 0, antal: 12 } };
  }
  function nytDiagram(n) {
    return { navn: "Diagram " + n, titel: "", gitter: true, retur: false,
             ind: [], ud: [], steps: [{ navn: "Hvile", felter: 8, trans: "" }, { navn: "", felter: 8, trans: "" }, { navn: "", felter: 8, trans: "" }] };
  }
  function nytProjekt(navn) {
    return { navn: navn, styr: { moduler: [nytModul("plc")], komp: {} }, funk: { diagrammer: [nytDiagram(1)], aktiv: 0 } };
  }
  var LAGER = (function () {
    try { var d = JSON.parse(localStorage.getItem(NOEGLE)); if (d && d.projekter && d.projekter.length) return d; } catch (e) {}
    return { projekter: [nytProjekt("Mit første projekt")], aktiv: 0, fane: "styr", zoom: { funk: 1, styr: 1 } };
  })();
  LAGER.zoom = LAGER.zoom || { funk: 1, styr: 1 };
  function P() { return LAGER.projekter[LAGER.aktiv] || LAGER.projekter[0]; }
  function D() { var f = P().funk; f.aktiv = Math.min(f.aktiv || 0, f.diagrammer.length - 1); return f.diagrammer[f.aktiv]; }
  var gemTimer;
  function gem() {
    clearTimeout(gemTimer);
    gemTimer = setTimeout(function () { try { localStorage.setItem(NOEGLE, JSON.stringify(LAGER)); } catch (e) { status("Kunne ikke gemme i browseren: " + e.message, true); } }, 150);
  }

  /* ================================================================ fortryd / gentag */
  var fortrydStak = [], gentagStak = [], ventende = null;
  function snap() { return JSON.stringify(P()); }
  function aendr(fn) {
    fortrydStak.push(ventende || snap()); ventende = null;
    if (fortrydStak.length > 100) fortrydStak.shift();
    gentagStak.length = 0;
    fn(); gem(); tegnAlt();
  }
  // Til tekstfelter: tag et øjebliksbillede ved fokus, læg det på stakken ved første ændring
  function feltStart() { ventende = snap(); }
  function feltAendr(fn, panel) {
    if (ventende) { fortrydStak.push(ventende); ventende = null; gentagStak.length = 0; }
    fn(); gem(); if (panel) tegnAlt(); else tegnFlade();
  }
  function fortryd() { if (!fortrydStak.length) return; gentagStak.push(snap()); LAGER.projekter[LAGER.aktiv] = JSON.parse(fortrydStak.pop()); valgtKomp = null; gem(); tegnAlt(); }
  function gentag() { if (!gentagStak.length) return; fortrydStak.push(snap()); LAGER.projekter[LAGER.aktiv] = JSON.parse(gentagStak.pop()); valgtKomp = null; gem(); tegnAlt(); }

  var statusTimer;
  function status(t, fejl) {
    var el = $("status"); el.textContent = t || ""; el.className = "status" + (fejl ? " fejl" : "") + (t ? " vis" : "");
    clearTimeout(statusTimer); if (t) statusTimer = setTimeout(function () { el.className = "status"; }, 4500);
  }

  /* ================================================================ STYRESTRØMSSKEMA */
  // Mål taget fra skolens skabelon (px ved 100 %)
  var M = { skinneX: 42, skinne24: 55, boksX: 102, boksTop: 234, rInd: 34, rMidt: 50, rUd: 33, skinne0: 548, hoejde: 583,
            celle: (1163 - 102) / 12, mellemrum: 40, skinneEkstra: 25, kant: 34 };
  M.boksBund = M.boksTop + M.rInd + M.rMidt + M.rUd;
  var SK = 1.4;   // symbolernes størrelse i skemaet
  var valgtSym = null, valgtKomp = null;

  function harInd(m) { return m.type !== "ud"; }
  function harUd(m) { return m.type !== "ind"; }
  function adr(m, side, i) { var r = side === "i" ? m.ind : m.ud; return (r.pre || "") + (Number(r.start || 0) + i); }
  function noegle(m, side, i) { return m.id + ":" + side + ":" + i; }
  function findModul(id) { return P().styr.moduler.filter(function (m) { return m.id === id; })[0]; }
  function kompInfo(k) {
    var d = k.split(":"), m = findModul(d[0]); if (!m) return null;
    return { modul: m, side: d[1], i: +d[2], adr: adr(m, d[1], +d[2]) };
  }
  // Komponenter, hvis modul/klemme ikke findes mere, ryddes væk
  function rydForaeldreloese() {
    var komp = P().styr.komp;
    Object.keys(komp).forEach(function (k) {
      var inf = kompInfo(k);
      if (!inf || (inf.side === "i" && (!harInd(inf.modul) || inf.i >= inf.modul.ind.antal)) || (inf.side === "o" && (!harUd(inf.modul) || inf.i >= inf.modul.ud.antal))) delete komp[k];
    });
  }

  function layoutStyr() {
    var x = M.boksX, ud = [];
    P().styr.moduler.forEach(function (m) {
      var nI = harInd(m) ? Math.max(0, m.ind.antal | 0) : 0, nO = harUd(m) ? Math.max(0, m.ud.antal | 0) : 0;
      var n = Math.max(nI, nO, 1), b = n * M.celle;
      ud.push({ m: m, x: x, b: b, nI: nI, nO: nO });
      x += b + M.mellemrum;
    });
    var slut = (ud.length ? x - M.mellemrum : M.boksX + 12 * M.celle) + M.skinneEkstra;
    return { moduler: ud, skinneSlut: slut, bredde: slut + M.kant };
  }

  function tekst(x, y, t, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + ' font-size="' + (o.size || 13) + '"' +
      (o.italic === false ? '' : ' font-style="italic"') + (o.weight ? ' font-weight="' + o.weight + '"' : '') + ' fill="' + (o.fill || "#000") + '">' + esc(t) + '</text>';
  }

  function svgStyr(eksport) {
    var L = layoutStyr(), p = P(), komp = p.styr.komp, ud = [];
    var W = L.bredde, Hh = M.hoejde;
    ud.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W.toFixed(1) + ' ' + Hh + '" width="' + (W * (eksport ? 1 : LAGER.zoom.styr)).toFixed(0) + '" height="' + (Hh * (eksport ? 1 : LAGER.zoom.styr)).toFixed(0) +
      '" font-family="Calibri, Carlito, \'Segoe UI\', Arial, sans-serif" class="styr-svg">');
    ud.push('<rect width="100%" height="100%" fill="#fff"/>');
    // Skinner
    ud.push(tekst(50, 47, "24 V", { size: 11 }));
    ud.push('<line x1="' + M.skinneX + '" y1="' + M.skinne24 + '" x2="' + L.skinneSlut.toFixed(1) + '" y2="' + M.skinne24 + '" stroke="' + S.BLAA + '" stroke-width="1.5"/>');
    ud.push(tekst(50, 540, "0 V", { size: 11 }));
    ud.push('<line x1="' + M.skinneX + '" y1="' + M.skinne0 + '" x2="' + L.skinneSlut.toFixed(1) + '" y2="' + M.skinne0 + '" stroke="' + S.BLAA + '" stroke-width="1.5"/>');

    L.moduler.forEach(function (lm, mi) {
      var m = lm.m, x = lm.x, b = lm.b, y = M.boksTop;
      var hI = harInd(m) ? M.rInd : 0, hO = harUd(m) ? M.rUd : 0;
      var top = harInd(m) ? M.boksTop : M.boksTop + M.rInd, bund = top + hI + M.rMidt + hO;
      // Forsyningsmærker ved PLC'en (som i skabelonen står de til venstre for første modul)
      if (mi === 0) {
        ud.push(tekst(50, top + 2, "0 V", { size: 11 }));
        ud.push(tekst(50, bund + 9, "24 V", { size: 11 }));
      }
      y = top;
      if (hI) { ud.push('<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + b.toFixed(1) + '" height="' + hI + '" fill="#E2EFDA" stroke="#41719C" stroke-width="1.5"/>'); y += hI; }
      ud.push('<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + b.toFixed(1) + '" height="' + M.rMidt + '" fill="#F2F2F2" stroke="#41719C" stroke-width="1.5"/>');
      ud.push(tekst(x + b / 2, y + M.rMidt / 2 + 5.5, m.navn, { anchor: "middle", size: 16 }));
      y += M.rMidt;
      if (hO) ud.push('<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + b.toFixed(1) + '" height="' + hO + '" fill="#FBE5D6" stroke="#41719C" stroke-width="1.5"/>');

      function klemmer(side, n, rTop, rH) {
        var c = b / n;
        for (var i = 0; i < n; i++) {
          var cx = x + c * (i + .5), k = noegle(m, side, i), kp = komp[k];
          ud.push(tekst(cx, rTop + rH / 2 + 4.5, adr(m, side, i), { anchor: "middle", size: 13 }));
          var zTop = side === "i" ? M.skinne24 : bund, zBund = side === "i" ? top : M.skinne0;
          if (kp) ud.push(tegnKomp(kp, cx, zTop, zBund, side, k));
          if (!eksport) {
            ud.push('<rect class="zone' + (kp ? ' optaget' : '') + (valgtKomp === k ? ' valgt' : '') + '" data-zone="' + k + '" data-side="' + side + '" x="' + (cx - c / 2 + 1).toFixed(1) + '" y="' + (zTop + 3) + '" width="' + (c - 2).toFixed(1) + '" height="' + (zBund - zTop - 6) + '"/>');
            ud.push('<rect class="klemme" data-zone="' + k + '" data-side="' + side + '" x="' + (cx - c / 2).toFixed(1) + '" y="' + rTop + '" width="' + c.toFixed(1) + '" height="' + rH + '"/>');
          }
        }
      }
      if (hI && lm.nI) klemmer("i", lm.nI, top, hI);
      if (hO && lm.nO) klemmer("o", lm.nO, top + hI + M.rMidt, hO);
    });
    ud.push('</svg>');
    return ud.join("");
  }

  function tegnKomp(kp, cx, zTop, zBund, side, k) {
    // Indgange: symbolet sidder nederst (tæt på In-klemmen), teksten øverst til højre for ledningen,
    // så betjeningen til venstre for kniven aldrig rammer naboens tekst. Udgange: symbol i midten, tekst til højre.
    var h = S.H * SK, ind = side === "i", s = S.SYM[kp.sym] || {};
    var sTop = ind ? zBund - 16 - h : (zTop + zBund) / 2 - 4 - h / 2, sBund = sTop + h, ud = [];
    ud.push('<g class="komp" data-komp="' + k + '">');
    ud.push('<path d="M' + cx.toFixed(1) + ' ' + zTop + 'V' + sTop.toFixed(1) + 'M' + cx.toFixed(1) + ' ' + sBund.toFixed(1) + 'V' + zBund + '" stroke="' + S.BLAA + '" stroke-width="1.3" fill="none"/>');
    ud.push(S.tegn(kp.sym, kp, +cx.toFixed(1), +sTop.toFixed(1), SK));
    var tx = ind ? cx + 6 : cx + 23 + (kp.sym === "ventil" ? 13 : 0), ty = ind ? zTop + 26 : (sTop + sBund) / 2 - 3;
    var max = ind ? 14 : kp.sym === "ventil" ? 9 : 12;
    if (kp.tag) ud.push(tekst(tx, ty, kp.tag, { size: 12, weight: 600 }));
    if (kp.tekst) brydTekst(kp.tekst, max).slice(0, 3).forEach(function (l, j) { ud.push(tekst(tx, ty + 14 + j * 11, l, { size: 9.5 })); });
    ud.push('</g>');
    return ud.join("");
  }
  function brydTekst(t, max) {
    var ord = String(t).split(/\s+/), linjer = [], l = "";
    ord = [].concat.apply([], ord.map(function (o) { var d = []; while (o.length > max + 1) { d.push(o.slice(0, max - 1) + "-"); o = o.slice(max - 1); } d.push(o); return d; }));
    ord.forEach(function (o) { if ((l + " " + o).trim().length > max && l) { linjer.push(l); l = o; } else l = (l + " " + o).trim(); });
    if (l) linjer.push(l);
    return linjer;
  }

  /* --- sidepanel: moduler */
  function tegnModuler() {
    var mod = P().styr.moduler, el = $("liste-moduler");
    el.innerHTML = mod.map(function (m, i) {
      var r = function (side, navn, o) {
        return '<div class="mod-r"><span>' + navn + '</span>' +
          '<input data-m="' + m.id + '" data-f="' + side + '.pre" value="' + esc(o.pre) + '" aria-label="Navn på ' + navn + '-klemmer" spellcheck="false">' +
          '<input data-m="' + m.id + '" data-f="' + side + '.start" type="number" min="0" max="999" value="' + o.start + '" aria-label="Første nummer">' +
          '<input data-m="' + m.id + '" data-f="' + side + '.antal" type="number" min="1" max="64" value="' + o.antal + '" aria-label="Antal klemmer"></div>';
      };
      return '<div class="modul">' +
        '<div class="mod-hoved"><span class="mod-type ' + m.type + '">' + (m.type === "plc" ? "PLC" : m.type === "ind" ? "IND" : "UD") + '</span>' +
        '<input data-m="' + m.id + '" data-f="navn" value="' + esc(m.navn) + '" aria-label="Modulets navn" spellcheck="false">' +
        '<button type="button" data-mflyt="-1" data-m="' + m.id + '" title="Flyt til venstre"' + (i ? '' : ' disabled') + '>←</button>' +
        '<button type="button" data-mflyt="1" data-m="' + m.id + '" title="Flyt til højre"' + (i < mod.length - 1 ? '' : ' disabled') + '>→</button>' +
        '<button type="button" data-mslet data-m="' + m.id + '" title="Slet modulet">×</button></div>' +
        (harInd(m) ? r("ind", "ind", m.ind) : "") + (harUd(m) ? r("ud", "ud", m.ud) : "") +
        '</div>';
    }).join("") + (mod.length ? '<p class="lille">Felterne er: navn, første nummer og antal klemmer.</p>' : '<p class="lille">Ingen moduler. Tilføj et herunder.</p>');
  }
  $("liste-moduler").addEventListener("focusin", function (e) { if (e.target.matches("input")) feltStart(); });
  $("liste-moduler").addEventListener("input", function (e) {
    var t = e.target; if (!t.dataset.f) return;
    var m = findModul(t.dataset.m); if (!m) return;
    feltAendr(function () {
      var f = t.dataset.f.split(".");
      if (f.length === 1) m[f[0]] = t.value;
      else if (f[1] === "pre") m[f[0]].pre = t.value;
      else { var v = parseInt(t.value, 10); if (isNaN(v)) return; m[f[0]][f[1]] = f[1] === "antal" ? Math.max(1, Math.min(64, v)) : Math.max(0, Math.min(999, v)); }
    });
  });
  // Ved færre klemmer forsvinder komponenter på de klemmer, der ikke findes mere (fortryd får dem tilbage).
  // Panelet tegnes ikke om her, så et klik på en anden knap lige efter ikke går tabt.
  $("liste-moduler").addEventListener("change", function () {
    var n = Object.keys(P().styr.komp).length; rydForaeldreloese();
    if (Object.keys(P().styr.komp).length !== n) { if (valgtKomp && !P().styr.komp[valgtKomp]) { valgtKomp = null; tegnValgt(); } gem(); tegnFlade(); }
  });
  $("liste-moduler").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var mod = P().styr.moduler, i = mod.indexOf(findModul(b.dataset.m)); if (i < 0) return;
    if (b.dataset.mflyt) { var j = i + Number(b.dataset.mflyt); if (j < 0 || j >= mod.length) return; aendr(function () { var t = mod[i]; mod[i] = mod[j]; mod[j] = t; }); }
    else if (b.hasAttribute("data-mslet")) {
      var n = Object.keys(P().styr.komp).filter(function (k) { return k.indexOf(mod[i].id + ":") === 0; }).length;
      if (n && !confirm("Modulet har " + n + " komponent" + (n === 1 ? "" : "er") + " tilsluttet. Slet alligevel?")) return;
      aendr(function () { mod.splice(i, 1); rydForaeldreloese(); valgtKomp = null; });
    }
  });
  document.querySelectorAll("[data-modul]").forEach(function (b) {
    b.addEventListener("click", function () { aendr(function () { P().styr.moduler.push(nytModul(b.dataset.modul)); }); });
  });

  /* --- sidepanel: palet */
  function tegnPalet() {
    $("palet").innerHTML = S.GRUPPER.map(function (g) {
      var typer = Object.keys(S.SYM).filter(function (t) { return S.SYM[t].gruppe === g[0]; });
      return '<h3>' + g[1] + '</h3><div class="palet-gr">' + typer.map(function (t) {
        return '<button type="button" class="sym' + (valgtSym === t ? ' valgt' : '') + '" data-sym="' + t + '" draggable="true" title="' + esc(S.SYM[t].navn) + '">' + S.ikon(t) + '<span>' + esc(S.SYM[t].navn) + '</span></button>';
      }).join("") + '</div>';
    }).join("");
    var h = $("palet-hjaelp");
    h.innerHTML = valgtSym ? '<b>' + esc(S.SYM[valgtSym].navn) + '</b> er valgt. Klik på ' + (S.SYM[valgtSym].ind ? 'en <b>indgang</b> (grøn række)' : 'en <b>udgang</b> (rosa række)') + ' i skemaet. Esc fravælger.'
      : 'Vælg et symbol og klik på en ind- eller udgang i skemaet. Du kan også trække symbolet derhen.';
    h.classList.toggle("aktiv", !!valgtSym);
    $("flade").classList.toggle("placerer", !!valgtSym);
    $("flade").dataset.placerer = valgtSym ? (S.SYM[valgtSym].ind ? "i" : "o") : "";
  }
  $("palet").addEventListener("click", function (e) {
    var b = e.target.closest("[data-sym]"); if (!b) return;
    valgtSym = valgtSym === b.dataset.sym ? null : b.dataset.sym; tegnPalet();
    // På mobil ligger skemaet under paletten: hop ned til det, når et symbol er valgt
    if (valgtSym && matchMedia("(max-width:900px)").matches) $("flade").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("palet").addEventListener("dragstart", function (e) {
    var b = e.target.closest("[data-sym]"); if (!b) return;
    e.dataTransfer.setData("text/plain", "sym:" + b.dataset.sym); e.dataTransfer.effectAllowed = "copy";
    $("flade").dataset.placerer = S.SYM[b.dataset.sym].ind ? "i" : "o";
  });
  $("palet").addEventListener("dragend", function () { $("flade").dataset.placerer = valgtSym ? (S.SYM[valgtSym].ind ? "i" : "o") : ""; });

  function naesteTag(sym) {
    var bog = { rk: "K", drej: "S", afb: "S", tryk: "S", endestop: "B", naer: "B", reed: "B", niveau: "B", termo: "B", presso: "B", optisk: "B", sensor: "B",
                rele: "K", ventil: "Y", lampe: "H", aktor: "M" }[sym] || "X";
    var brugt = {};
    Object.keys(P().styr.komp).forEach(function (k) { var t = P().styr.komp[k].tag || ""; var m = t.match(/^([A-Z]+)(\d+)$/); if (m && m[1] === bog) brugt[m[2]] = 1; });
    var n = 1; while (brugt[n]) n++;
    return bog + n;
  }
  function placer(sym, k) {
    var s = S.SYM[sym], inf = kompInfo(k); if (!s || !inf) return false;
    if ((inf.side === "i") !== !!s.ind) { status(s.navn + (s.ind ? " er en indgang. Sæt den på en In-klemme." : " er en udgang. Sæt den på en Out-klemme."), true); return false; }
    aendr(function () {
      var gl = P().styr.komp[k];
      P().styr.komp[k] = { sym: sym, nc: gl && s.ind ? !!gl.nc : false, kode: s.fri ? (gl && gl.kode) || "" : undefined,
                           tag: gl ? gl.tag : naesteTag(sym), tekst: gl ? gl.tekst : (s.fri ? "" : s.kort || s.navn) };
      valgtKomp = k;
    });
    return true;
  }

  /* --- sidepanel: valgt komponent */
  function tegnValgt() {
    var kort = $("valgt-kort"), kp = valgtKomp && P().styr.komp[valgtKomp], inf = kp && kompInfo(valgtKomp);
    kort.hidden = !kp;
    if (!kp) return;
    var s = S.SYM[kp.sym];
    $("valgt-adr").textContent = inf.adr + " · " + inf.modul.navn;
    var muligt = Object.keys(S.SYM).filter(function (t) { return !!S.SYM[t].ind === !!s.ind; });
    $("valgt").innerHTML =
      '<label class="felt"><span>Symbol</span><select data-k="sym">' + muligt.map(function (t) { return '<option value="' + t + '"' + (t === kp.sym ? ' selected' : '') + '>' + esc(S.SYM[t].navn) + '</option>'; }).join("") + '</select></label>' +
      '<div class="to"><label class="felt"><span>Betegnelse</span><input data-k="tag" value="' + esc(kp.tag || "") + '" placeholder="Fx S1" spellcheck="false"></label>' +
      (s.fri ? '<label class="felt"><span>Kode i symbolet</span><input data-k="kode" maxlength="4" value="' + esc(kp.kode || "") + '" placeholder="??" spellcheck="false"></label>' : '') + '</div>' +
      '<label class="felt"><span>Beskrivelse</span><input data-k="tekst" value="' + esc(kp.tekst || "") + '" placeholder="Fx Start"></label>' +
      (s.ind ? '<div class="nonc" role="radiogroup" aria-label="Kontakttype"><button type="button" data-nc="0" class="' + (kp.nc ? '' : 'til') + '">Sluttekontakt (NO)</button><button type="button" data-nc="1" class="' + (kp.nc ? 'til' : '') + '">Brydekontakt (NC)</button></div>' : '') +
      '<div class="knaprk"><button type="button" class="fare" id="valgt-slet">Slet komponent</button></div>';
  }
  $("valgt").addEventListener("focusin", function (e) { if (e.target.matches("input")) feltStart(); });
  $("valgt").addEventListener("input", function (e) {
    var t = e.target, kp = P().styr.komp[valgtKomp]; if (!kp || !t.dataset.k || t.tagName === "SELECT") return;
    feltAendr(function () { kp[t.dataset.k] = t.value; });
  });
  $("valgt").addEventListener("change", function (e) {
    var t = e.target, kp = P().styr.komp[valgtKomp]; if (!kp || t.dataset.k !== "sym") return;
    aendr(function () {
      var s = S.SYM[t.value], gl = S.SYM[kp.sym];
      if (!kp.tekst || kp.tekst === gl.navn || kp.tekst === gl.kort) kp.tekst = s.fri ? "" : s.kort || s.navn;
      kp.sym = t.value; if (s.fri && kp.kode == null) kp.kode = "";
    });
  });
  $("valgt").addEventListener("click", function (e) {
    var kp = P().styr.komp[valgtKomp]; if (!kp) return;
    var nc = e.target.closest("[data-nc]");
    if (nc) aendr(function () { kp.nc = nc.dataset.nc === "1"; });
    if (e.target.id === "valgt-slet") sletValgt();
  });
  function sletValgt() {
    if (fane() !== "styr" || !valgtKomp || !P().styr.komp[valgtKomp]) return;
    aendr(function () { delete P().styr.komp[valgtKomp]; valgtKomp = null; });
  }

  /* --- interaktion på skemaet */
  var traek = null;   // flytning af en placeret komponent
  function zoneVed(x, y) {
    var el = document.elementFromPoint(x, y);
    return el && el.closest && el.closest("[data-zone]");
  }
  function markerZone(z, side) {
    document.querySelectorAll(".styr-svg .zone.hover").forEach(function (r) { r.classList.remove("hover", "nej"); });
    if (!z) return;
    var r = document.querySelector('.styr-svg .zone[data-zone="' + z.dataset.zone + '"]');
    if (r) { r.classList.add("hover"); if (side && z.dataset.side !== side) r.classList.add("nej"); }
  }
  function styrPointerDown(e) {
    if (e.button) return;
    var g = e.target.closest("[data-komp]"), z = e.target.closest("[data-zone]");
    if (valgtSym && z) {
      if (e.pointerType === "touch") return;   // sættes ved click i stedet, så man kan rulle tegningen med fingeren
      placer(valgtSym, z.dataset.zone); return;
    }
    var k = g ? g.dataset.komp : z && P().styr.komp[z.dataset.zone] ? z.dataset.zone : null;
    if (k) {
      // Vælg komponenten; trækkes der, flyttes den til en anden klemme
      valgtKomp = k; tegnValgt(); markerValgt();
      traek = { fra: k, side: k.split(":")[1], x: e.clientX, y: e.clientY, flyttet: false };
      e.preventDefault();
      return;
    }
    if (z) { status("Vælg først et symbol i paletten til venstre. Klik så her for at sætte det på " + kompInfo(z.dataset.zone).adr + "."); }
    if (valgtKomp) { valgtKomp = null; tegnValgt(); markerValgt(); }
  }
  function markerValgt() {
    document.querySelectorAll(".styr-svg .zone").forEach(function (r) { r.classList.toggle("valgt", r.dataset.zone === valgtKomp); });
  }
  document.addEventListener("pointermove", function (e) {
    if (!traek) return;
    if (!traek.flyttet && Math.hypot(e.clientX - traek.x, e.clientY - traek.y) < 5) return;
    traek.flyttet = true; $("flade").classList.add("flytter");
    markerZone(zoneVed(e.clientX, e.clientY), traek.side);
  });
  document.addEventListener("pointerup", function (e) {
    if (!traek) return;
    var t = traek; traek = null; $("flade").classList.remove("flytter"); markerZone(null);
    if (!t.flyttet) return;
    var z = zoneVed(e.clientX, e.clientY); if (!z || z.dataset.zone === t.fra) return;
    if (z.dataset.side !== t.side) { status(t.side === "i" ? "En indgang kan kun flyttes til en anden In-klemme." : "En udgang kan kun flyttes til en anden Out-klemme.", true); return; }
    aendr(function () {
      var komp = P().styr.komp, a = komp[t.fra], b = komp[z.dataset.zone];
      komp[z.dataset.zone] = a; if (b) komp[t.fra] = b; else delete komp[t.fra];
      valgtKomp = z.dataset.zone;
    });
  });
  $("flade").addEventListener("dragover", function (e) {
    if (fane() !== "styr") return;
    var z = zoneVed(e.clientX, e.clientY); if (!z) { markerZone(null); return; }
    e.preventDefault(); markerZone(z, $("flade").dataset.placerer);
  });
  $("flade").addEventListener("dragleave", function (e) { if (!$("flade").contains(e.relatedTarget)) markerZone(null); });
  $("flade").addEventListener("drop", function (e) {
    var d = e.dataTransfer.getData("text/plain"); markerZone(null);
    if (fane() !== "styr" || d.indexOf("sym:") !== 0) return;
    var z = zoneVed(e.clientX, e.clientY); if (!z) return;
    e.preventDefault(); placer(d.slice(4), z.dataset.zone);
  });

  /* ================================================================ FUNKTIONSDIAGRAM */
  var F = { venstre: 190, celle: 22, top: 30, trinH: 50, raekke: 36, sekt: 24, bund: 44 };
  var FARVE = { ind: "#2f6fd6", ud: "#d2571a", trin: "#14958f" };

  function felter(d) { return d.steps.reduce(function (s, t) { return s + Math.max(1, t.felter | 0); }, 0); }
  function tilpasSignaler(d) {
    var n = felter(d);
    d.ind.concat(d.ud).forEach(function (r) { r.sig = (r.sig || []).slice(0, n); while (r.sig.length < n) r.sig.push(0); });
  }
  function trinStart(d) { var s = [], x = 0; d.steps.forEach(function (t) { s.push(x); x += Math.max(1, t.felter | 0); }); s.push(x); return s; }

  function svgFunk(eksport) {
    var d = D(); tilpasSignaler(d);
    var n = felter(d), c = F.celle, X0 = F.venstre, W = X0 + n * c + 130;
    var rk = [];
    if (d.ind.length) { rk.push({ sekt: "Indgange", art: "ind" }); d.ind.forEach(function (r, i) { rk.push({ r: r, art: "ind", i: i }); }); }
    if (d.ud.length) { rk.push({ sekt: "Udgange", art: "ud" }); d.ud.forEach(function (r, i) { rk.push({ r: r, art: "ud", i: i }); }); }
    var titelH = d.titel ? 34 : 0;
    var y = F.top + titelH + F.trinH + 8, pos = [];
    rk.forEach(function (x) { pos.push(y); y += x.sekt ? F.sekt : F.raekke; });
    if (!rk.length) y += 70;
    var Hh = y + F.bund, yT = F.top + titelH, yR0 = yT + F.trinH;
    var ts = trinStart(d), ud = [];
    var z = eksport ? 1 : LAGER.zoom.funk;
    ud.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + Math.round(W * z) + '" height="' + Math.round(Hh * z) + '" font-family="system-ui, -apple-system, \'Segoe UI\', Roboto, sans-serif" class="funk-svg">');
    ud.push('<rect width="100%" height="100%" fill="#fff"/>');
    if (d.titel) ud.push('<text x="20" y="' + (F.top + 16) + '" font-size="18" font-weight="700" fill="#1b1f24">' + esc(d.titel) + '</text>');
    // Gitter
    if (d.gitter) {
      var g = [];
      for (var i = 0; i <= n; i++) g.push('M' + (X0 + i * c) + ' ' + yR0 + 'V' + (y + 4));
      ud.push('<path d="' + g.join("") + '" stroke="#e3e8ef" stroke-width="1"/>');
      ud.push('<g font-size="8.5" fill="#9aa4b1" text-anchor="middle">');
      for (i = 0; i < n; i++) if (n <= 60 || i % 5 === 0) ud.push('<text x="' + (X0 + i * c + c / 2) + '" y="' + (y + 16) + '">' + (i + 1) + '</text>');
      ud.push('</g>');
    }
    // Steps (bånd øverst)
    d.steps.forEach(function (t, j) {
      var x1 = X0 + ts[j] * c, x2 = X0 + ts[j + 1] * c;
      ud.push('<g class="trin-baand" data-trin="' + j + '"><rect x="' + x1 + '" y="' + (yT + 6) + '" width="' + (x2 - x1) + '" height="' + (F.trinH - 14) + '" rx="3" fill="' + (j % 2 ? "#e4f4f2" : "#d2eeea") + '" stroke="' + FARVE.trin + '" stroke-width="1"/>' +
        '<text x="' + ((x1 + x2) / 2) + '" y="' + (yT + 6 + (t.navn ? 14 : 22)) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#0b5f5b">Step' + j + '</text>' +
        (t.navn ? '<text x="' + ((x1 + x2) / 2) + '" y="' + (yT + 6 + 28) + '" text-anchor="middle" font-size="10.5" fill="#0b5f5b">' + esc(kort(t.navn, Math.floor((x2 - x1) / 6))) + '</text>' : '') + '</g>');
    });
    // Transitioner: lodrette streger med betingelse
    d.steps.forEach(function (t, j) {
      var sidst = j === d.steps.length - 1;
      if (sidst && !d.retur && !t.trans) return;
      var x = X0 + ts[j + 1] * c;
      ud.push('<line x1="' + x + '" y1="' + (yT + 2) + '" x2="' + x + '" y2="' + (y + 4) + '" stroke="#c0392b" stroke-width="1.4" stroke-dasharray="5 3"/>');
      var lab = (t.trans || "") + (sidst && d.retur ? "  ↺ Step0" : "");
      ud.push('<text x="' + (x + 4) + '" y="' + (yT - 2) + '" font-size="10.5" fill="#c0392b" font-weight="600">' + esc(lab ? "T" + j + (t.trans ? ": " : "") + lab : "T" + j) + '</text>');
    });
    // Rækker
    rk.forEach(function (x, k) {
      var y0 = pos[k];
      if (x.sekt) {
        ud.push('<text x="14" y="' + (y0 + 16) + '" font-size="10" font-weight="700" letter-spacing="1.2" fill="' + FARVE[x.art] + '">' + x.sekt.toUpperCase() + '</text>');
        ud.push('<line x1="14" y1="' + (y0 + 21) + '" x2="' + (X0 + n * c) + '" y2="' + (y0 + 21) + '" stroke="' + FARVE[x.art] + '" stroke-opacity=".35"/>');
        return;
      }
      var r = x.r, hi = y0 + 7, lo = y0 + F.raekke - 7;
      ud.push('<rect x="14" y="' + (y0 + 5) + '" width="4" height="' + (F.raekke - 10) + '" rx="2" fill="' + FARVE[x.art] + '"/>');
      ud.push('<text x="26" y="' + (y0 + (r.tekst ? 15 : 22)) + '" font-size="13" font-weight="700" fill="#1b1f24">' + esc(kort(r.navn || "?", 22)) + '</text>');
      if (r.tekst) ud.push('<text x="26" y="' + (y0 + 29) + '" font-size="10.5" fill="#5b6470">' + esc(kort(r.tekst, 28)) + '</text>');
      // Signalet
      var p = "M" + X0 + " " + (r.sig[0] ? hi : lo), fyld = [];
      for (var i = 0; i < n; i++) {
        var v = r.sig[i], xa = X0 + i * c, xb = xa + c;
        if (i && v !== r.sig[i - 1]) p += "V" + (v ? hi : lo);
        p += "H" + xb;
        if (v) fyld.push('M' + xa + ' ' + hi + 'H' + xb + 'V' + lo + 'H' + xa + 'Z');
      }
      if (fyld.length) ud.push('<path d="' + fyld.join("") + '" fill="' + FARVE[x.art] + '" fill-opacity=".14"/>');
      ud.push('<line x1="' + X0 + '" y1="' + lo + '" x2="' + (X0 + n * c) + '" y2="' + lo + '" stroke="#c9d1db" stroke-width="1"/>');
      ud.push('<path d="' + p + '" fill="none" stroke="' + FARVE[x.art] + '" stroke-width="2.4" stroke-linejoin="miter"/>');
      ud.push('<g font-size="8.5" fill="#8a94a1"><text x="' + (X0 - 12) + '" y="' + (hi + 4) + '">1</text><text x="' + (X0 - 12) + '" y="' + (lo + 3) + '">0</text></g>');
      if (!eksport) ud.push('<rect class="sig-zone" data-raekke="' + x.art + ':' + x.i + '" x="' + X0 + '" y="' + y0 + '" width="' + (n * c) + '" height="' + F.raekke + '"/>');
    });
    if (!rk.length) ud.push('<text x="' + (X0 + n * c / 2) + '" y="' + (yR0 + 44) + '" text-anchor="middle" font-size="13" fill="#8a94a1">Tilføj indgange og udgange til venstre, eller hent dem fra styrestrømsskemaet.</text>');
    ud.push('</svg>');
    return ud.join("");
  }
  function kort(t, n) { t = String(t); return t.length > n ? t.slice(0, Math.max(1, n - 1)) + "…" : t; }

  /* --- male signaler */
  var mal = null, sidsteKlik = null;
  function funkCelle(e, zone) {
    var svg = zone.ownerSVGElement, pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    var lp = pt.matrixTransform(svg.getScreenCTM().inverse());
    return Math.max(0, Math.min(felter(D()) - 1, Math.floor((lp.x - F.venstre) / F.celle)));
  }
  function raekke(id) { var d = id.split(":"); return D()[d[0]][+d[1]]; }
  // Touch: et tryk er et click. Et strøg ruller tegningen og ændrer ingenting.
  var finger = false;
  $("flade").addEventListener("pointerdown", function (e) { finger = e.pointerType === "touch"; }, true);
  $("flade").addEventListener("click", function (e) {
    if (!finger) return;
    if (fane() !== "styr") { funkPointerDown(e, true); mal = null; return; }
    var z = e.target.closest("[data-zone]"); if (valgtSym && z) placer(valgtSym, z.dataset.zone);
  });
  // En komponent, der allerede sidder på tegningen, kan trækkes uden at siden ruller
  $("flade").addEventListener("touchstart", function (e) {
    if (fane() !== "styr" || valgtSym) return;
    var z = e.target.closest("[data-zone]");
    if (e.target.closest("[data-komp]") || (z && P().styr.komp[z.dataset.zone])) e.preventDefault();
  }, { passive: false });
  function funkPointerDown(e, tryk) {
    if (e.pointerType === "touch" && !tryk) return;
    var z = e.target.closest("[data-raekke]"); if (!z || e.button) return;
    var r = raekke(z.dataset.raekke), i = funkCelle(e, z), nu = Date.now();
    // Dobbeltklik (to klik i samme felt): hele steppet får den værdi, det første klik satte
    if (sidsteKlik && nu - sidsteKlik.t < 400 && sidsteKlik.id === z.dataset.raekke && sidsteKlik.i === i) {
      var d = D(), ts = trinStart(d), j = 0, v = sidsteKlik.v;
      while (j < d.steps.length - 1 && ts[j + 1] <= i) j++;
      for (var k = ts[j]; k < ts[j + 1]; k++) r.sig[k] = v;
      sidsteKlik = null; gem(); tegnFlade(); e.preventDefault(); return;
    }
    ventende = snap();
    mal = { id: z.dataset.raekke, v: r.sig[i] ? 0 : 1, sidst: i };
    if (ventende) { fortrydStak.push(ventende); ventende = null; gentagStak.length = 0; }
    r.sig[i] = mal.v; sidsteKlik = { t: nu, id: mal.id, i: i, v: mal.v }; gem(); tegnFlade();
    e.preventDefault();
  }
  document.addEventListener("pointermove", function (e) {
    if (!mal) return;
    var z = document.querySelector('.funk-svg [data-raekke="' + mal.id + '"]'); if (!z) return;
    var i = funkCelle(e, z); if (i === mal.sidst) return;
    var r = raekke(mal.id), a = Math.min(i, mal.sidst), b = Math.max(i, mal.sidst);
    for (var k = a; k <= b; k++) r.sig[k] = mal.v;
    mal.sidst = i; sidsteKlik = null; gem(); tegnFlade();
  });
  document.addEventListener("pointerup", function () { mal = null; });
  /* --- sidepanel: funktionsdiagram */
  function tegnFunkPanel() {
    var f = P().funk, d = D();
    $("diagram-chips").innerHTML = f.diagrammer.map(function (x, i) {
      return '<button type="button" class="chip' + (i === f.aktiv ? ' aktiv' : '') + '" data-diag="' + i + '">' + esc(x.navn) + '</button>';
    }).join("") + '<button type="button" class="chip ny" id="diag-ny" title="Nyt diagram">+</button>' +
      (f.diagrammer.length > 1 ? '<button type="button" class="chip slet" id="diag-slet" title="Slet dette diagram">Slet</button>' : '');
    $("funk-titel").value = d.titel || "";
    $("funk-retur").checked = !!d.retur;
    $("vt-gitter").setAttribute("aria-pressed", d.gitter ? "true" : "false");
    ["ind", "ud"].forEach(function (art) {
      $("antal-" + art).textContent = d[art].length || "";
      $("liste-" + art).innerHTML = d[art].map(function (r, i) {
        return '<div class="sig-r"><input data-art="' + art + '" data-i="' + i + '" data-f="navn" value="' + esc(r.navn || "") + '" placeholder="' + (art === "ind" ? "S1" : "K1") + '" aria-label="Navn" spellcheck="false">' +
          '<input data-art="' + art + '" data-i="' + i + '" data-f="tekst" value="' + esc(r.tekst || "") + '" placeholder="Beskrivelse" aria-label="Beskrivelse">' +
          '<button type="button" data-op="' + art + ':' + i + '" title="Flyt op"' + (i ? '' : ' disabled') + '>↑</button>' +
          '<button type="button" data-slet="' + art + ':' + i + '" title="Slet">×</button></div>';
      }).join("") || '<p class="lille tom">Ingen endnu.</p>';
    });
    var ts = trinStart(d);
    $("liste-trin").innerHTML = d.steps.map(function (t, j) {
      var sidst = j === d.steps.length - 1;
      return '<div class="trin-r"><span class="trin-nr">Step' + j + '</span>' +
        '<input data-trin="' + j + '" data-f="navn" value="' + esc(t.navn || "") + '" placeholder="Navn, fx Fyld tank" aria-label="Navn på Step' + j + '">' +
        '<label class="felter" title="Antal tidsfelter"><input data-trin="' + j + '" data-f="felter" type="number" min="1" max="200" value="' + t.felter + '" aria-label="Tidsfelter i Step' + j + '"><small>felter</small></label>' +
        (d.steps.length > 1 ? '<button type="button" data-tslet="' + j + '" title="Slet Step' + j + '">×</button>' : '<span></span>') +
        '<label class="trans"><span>T' + j + (sidst ? (d.retur ? " → Step0" : "") : " → Step" + (j + 1)) + '</span><input data-trin="' + j + '" data-f="trans" value="' + esc(t.trans || "") + '" placeholder="' + (sidst && !d.retur ? "(ingen)" : "Betingelse, fx S1") + '" spellcheck="false"></label></div>';
    }).join("") + '<p class="lille">I alt <span id="trin-sum">' + ts[ts.length - 1] + '</span> tidsfelter.</p>';
  }
  $("diagram-chips").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var f = P().funk;
    if (b.dataset.diag) { f.aktiv = +b.dataset.diag; gem(); tegnAlt(); }
    else if (b.id === "diag-ny") aendr(function () { var n = 1; while (f.diagrammer.some(function (x) { return x.navn === "Diagram " + n; })) n++; f.diagrammer.push(nytDiagram(n)); f.aktiv = f.diagrammer.length - 1; });
    else if (b.id === "diag-slet" && confirm("Slet " + D().navn + "?")) aendr(function () { f.diagrammer.splice(f.aktiv, 1); f.aktiv = Math.max(0, f.aktiv - 1); });
  });
  $("diagram-chips").addEventListener("dblclick", function (e) {
    var b = e.target.closest("[data-diag]"); if (!b) return;
    var d = P().funk.diagrammer[+b.dataset.diag], n = prompt("Nyt navn til diagrammet:", d.navn);
    if (n && n.trim()) aendr(function () { d.navn = n.trim(); });
  });
  $("funk-titel").addEventListener("focus", feltStart);
  $("funk-titel").addEventListener("input", function () { var v = this.value; feltAendr(function () { D().titel = v; }); });
  $("funk-retur").addEventListener("change", function () { var v = this.checked; aendr(function () { D().retur = v; }); });
  ["liste-ind", "liste-ud", "liste-trin"].forEach(function (id) {
    var el = $(id);
    el.addEventListener("focusin", function (e) { if (e.target.matches("input")) feltStart(); });
    el.addEventListener("input", function (e) {
      var t = e.target, d = D();
      if (t.dataset.art) feltAendr(function () { d[t.dataset.art][+t.dataset.i][t.dataset.f] = t.value; });
      else if (t.dataset.trin) {
        var st = d.steps[+t.dataset.trin];
        if (t.dataset.f === "felter") { var v = parseInt(t.value, 10); if (isNaN(v)) return; feltAendr(function () { st.felter = Math.max(1, Math.min(200, v)); tilpasSignaler(d); }); $("trin-sum").textContent = felter(d); }
        else feltAendr(function () { st[t.dataset.f] = t.value; });
      }
    });
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var d = D();
      if (b.dataset.slet) { var s = b.dataset.slet.split(":"); aendr(function () { d[s[0]].splice(+s[1], 1); }); }
      else if (b.dataset.op) { var o = b.dataset.op.split(":"), a = d[o[0]], i = +o[1]; aendr(function () { var t = a[i]; a[i] = a[i - 1]; a[i - 1] = t; }); }
      else if (b.dataset.tslet) aendr(function () { d.steps.splice(+b.dataset.tslet, 1); tilpasSignaler(d); });
    });
  });
  document.querySelectorAll("[data-tilfoej]").forEach(function (b) {
    b.addEventListener("click", function () {
      var art = b.dataset.tilfoej;
      aendr(function () { var d = D(); d[art].push({ navn: "", tekst: "", sig: [] }); tilpasSignaler(d); });
      var inp = document.querySelectorAll("#liste-" + art + " input[data-f=navn]"); if (inp.length) inp[inp.length - 1].focus();
    });
  });
  $("trin-tilfoej").addEventListener("click", function () {
    aendr(function () { var d = D(), sidst = d.steps[d.steps.length - 1]; d.steps.push({ navn: "", felter: Math.max(1, sidst ? sidst.felter | 0 : 8), trans: "" }); tilpasSignaler(d); });
  });
  $("funk-fordel").addEventListener("click", function () {
    var d = D(), n = felter(d), k = d.steps.length;
    aendr(function () {
      var ny = d.steps.map(function (t, j) { return Math.max(1, Math.floor(n / k) + (j < n % k ? 1 : 0)); });
      // Signalerne skaleres med, så hvert step beholder sit mønster
      var ts = trinStart(d);
      d.ind.concat(d.ud).forEach(function (r) {
        var s = [];
        d.steps.forEach(function (t, j) { var a = ts[j], gl = ts[j + 1] - a; for (var i = 0; i < ny[j]; i++) s.push(r.sig[a + Math.floor(i * gl / ny[j])] || 0); });
        r.sig = s;
      });
      d.steps.forEach(function (t, j) { t.felter = ny[j]; });
    });
  });
  $("funk-import").addEventListener("click", function () {
    var komp = P().styr.komp, d = D(), ind = [], ud = [];
    var orden = [];
    layoutStyr().moduler.forEach(function (lm) {
      ["i", "o"].forEach(function (side) {
        var n = side === "i" ? lm.nI : lm.nO;
        for (var i = 0; i < n; i++) { var k = noegle(lm.m, side, i); if (komp[k]) orden.push({ k: k, side: side, a: adr(lm.m, side, i) }); }
      });
    });
    orden.forEach(function (o) {
      var kp = komp[o.k], navn = kp.tag || o.a, tekst = (kp.tekst || S.SYM[kp.sym].navn) + " (" + o.a + (o.side === "i" && kp.nc ? ", NC" : "") + ")";
      (o.side === "i" ? ind : ud).push({ navn: navn, tekst: tekst });
    });
    if (!orden.length) { $("funk-import-info").textContent = "Styrestrømsskemaet har ingen komponenter endnu. Sæt symboler på ind- og udgangene først."; return; }
    var nye = 0, opd = 0;
    aendr(function () {
      [["ind", ind], ["ud", ud]].forEach(function (p) {
        p[1].forEach(function (x) {
          var fandt = d[p[0]].filter(function (r) { return r.navn === x.navn; })[0];
          if (fandt) { fandt.tekst = x.tekst; opd++; }
          else { d[p[0]].push({ navn: x.navn, tekst: x.tekst, sig: [] }); nye++; }
        });
      });
      tilpasSignaler(d);
    });
    $("funk-import-info").textContent = nye + " nye signaler hentet" + (opd ? ", " + opd + " opdateret" : "") + ". Signaler, du har tegnet, er bevaret.";
  });
  $("vt-ryd").addEventListener("click", function () {
    var d = D(); if (!d.ind.concat(d.ud).some(function (r) { return r.sig.some(Boolean); })) return;
    aendr(function () { d.ind.concat(d.ud).forEach(function (r) { r.sig = r.sig.map(function () { return 0; }); }); });
  });
  $("vt-gitter").addEventListener("click", function () { aendr(function () { D().gitter = !D().gitter; }); });

  /* ================================================================ fælles: faner, projekter, zoom, billede */
  function fane() { return LAGER.fane === "funk" ? "funk" : "styr"; }
  document.querySelectorAll("[data-fane]").forEach(function (b) {
    b.addEventListener("click", function () { LAGER.fane = b.dataset.fane; valgtSym = null; gem(); tegnAlt(); });
  });

  function tegnFlade() {
    var f = fane();
    $("flade").innerHTML = '<div class="papir">' + (f === "styr" ? svgStyr(false) : svgFunk(false)) + '</div>';
    $("zoom-tal").textContent = Math.round(LAGER.zoom[f] * 100) + " %";
    if (f === "styr") markerValgt();
  }
  function tegnAlt() {
    var f = fane();
    document.querySelectorAll("[data-fane]").forEach(function (b) { var a = b.dataset.fane === f; b.classList.toggle("aktiv", a); b.setAttribute("aria-selected", a); });
    document.querySelectorAll(".tg-side").forEach(function (s) { s.hidden = s.dataset.side !== f; });
    document.querySelectorAll("[data-kun]").forEach(function (s) { s.hidden = s.dataset.kun !== f; });
    $("flade").className = "flade " + f + (valgtSym && f === "styr" ? " placerer" : "");
    var p = P();
    $("vindue-navn").innerHTML = esc(p.navn) + ' · <b>' + (f === "styr" ? "Styrestrømsskema" : esc(D().navn)) + '</b>';
    $("projekt-valg").innerHTML = LAGER.projekter.map(function (x, i) { return '<option value="' + i + '"' + (i === LAGER.aktiv ? ' selected' : '') + '>' + esc(x.navn) + '</option>'; }).join("");
    $("projekt-slet").disabled = LAGER.projekter.length < 2;
    $("vt-fortryd").disabled = !fortrydStak.length; $("vt-gentag").disabled = !gentagStak.length;
    if (f === "styr") { if (valgtKomp && !p.styr.komp[valgtKomp]) valgtKomp = null; tegnModuler(); tegnPalet(); tegnValgt(); }
    else tegnFunkPanel();
    tegnFlade();
  }

  $("flade").addEventListener("pointerdown", function (e) { if (fane() === "styr") styrPointerDown(e); else funkPointerDown(e); });

  // Projekter
  function skiftProjekt(i) { LAGER.aktiv = i; fortrydStak.length = 0; gentagStak.length = 0; valgtKomp = null; gem(); tegnAlt(); }
  $("projekt-valg").addEventListener("change", function () { skiftProjekt(+this.value); });
  $("projekt-ny").addEventListener("click", function () {
    var n = prompt("Navn på det nye projekt:", "Projekt " + (LAGER.projekter.length + 1)); if (!n || !n.trim()) return;
    LAGER.projekter.push(nytProjekt(n.trim())); skiftProjekt(LAGER.projekter.length - 1);
  });
  $("projekt-omdoeb").addEventListener("click", function () {
    var n = prompt("Nyt navn til projektet:", P().navn); if (!n || !n.trim()) return;
    aendr(function () { P().navn = n.trim(); });
  });
  $("projekt-slet").addEventListener("click", function () {
    if (LAGER.projekter.length < 2 || !confirm("Slet projektet \"" + P().navn + "\"? Det kan ikke fortrydes.")) return;
    LAGER.projekter.splice(LAGER.aktiv, 1); skiftProjekt(Math.max(0, LAGER.aktiv - 1));
  });
  function filnavn(ext) { return (P().navn || "tegning").replace(/[^\wæøåÆØÅ -]+/g, "").trim().replace(/\s+/g, "-") + ext; }
  $("projekt-gem").addEventListener("click", function () {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ maskinenoterTegning: 1, projekt: P() }, null, 1)], { type: "application/json" }));
    a.download = filnavn(".json"); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });
  $("projekt-aabn").addEventListener("click", function () { $("projekt-fil").click(); });
  $("projekt-fil").addEventListener("change", function () {
    var fil = this.files[0]; this.value = ""; if (!fil) return;
    fil.text().then(function (t) {
      var d = JSON.parse(t), p = d && d.projekt;
      if (!p || !p.styr || !p.funk || !Array.isArray(p.styr.moduler) || !Array.isArray(p.funk.diagrammer) || !p.funk.diagrammer.length) throw new Error("Filen er ikke et projekt fra tegneværktøjet.");
      p.navn = String(p.navn || fil.name.replace(/\.json$/i, ""));
      LAGER.projekter.push(p); skiftProjekt(LAGER.projekter.length - 1);
      status("Åbnede " + p.navn + ".");
    }).catch(function (e) { status("Kunne ikke åbne filen: " + e.message, true); });
  });

  // Zoom
  function zoom(f) { var k = fane(); LAGER.zoom[k] = Math.max(.4, Math.min(2.5, Math.round(LAGER.zoom[k] * f * 10) / 10)); gem(); tegnFlade(); }
  $("zoom-ind").addEventListener("click", function () { zoom(1.15); });
  $("zoom-ud").addEventListener("click", function () { zoom(1 / 1.15); });

  $("vt-fortryd").addEventListener("click", fortryd);
  $("vt-gentag").addEventListener("click", gentag);
  $("vt-slet").addEventListener("click", sletValgt);

  // Billede
  var billedeUrl = null, billedeBlob = null;
  function eksportSvg() { return fane() === "styr" ? svgStyr(true) : svgFunk(true); }
  $("vt-billede").addEventListener("click", function () {
    var kilde = eksportSvg(), svgUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(kilde);
    var img = new Image();
    img.onload = function () {
      var sk = 2, cv = document.createElement("canvas");
      cv.width = img.width * sk; cv.height = img.height * sk;
      var cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.scale(sk, sk); cx.drawImage(img, 0, 0);
      cv.toBlob(function (b) {
        if (billedeUrl) URL.revokeObjectURL(billedeUrl);
        billedeBlob = b; billedeUrl = URL.createObjectURL(b);
        $("billede-img").onload = function () { $("billede-bag").hidden = false; $("billede-luk").focus(); };
        $("billede-img").src = billedeUrl;
        $("billede-png").href = billedeUrl; $("billede-png").download = filnavn(fane() === "styr" ? "-styrestroem.png" : "-funktionsdiagram.png");
        $("billede-svg").href = svgUrl; $("billede-svg").download = filnavn(fane() === "styr" ? "-styrestroem.svg" : "-funktionsdiagram.svg");
        $("billede-info").textContent = ""; $("billede-kopier").hidden = !(navigator.clipboard && window.ClipboardItem);
      }, "image/png");
    };
    img.onerror = function () { status("Billedet kunne ikke laves i denne browser.", true); };
    img.src = svgUrl;
  });
  function lukBillede() { $("billede-bag").hidden = true; }
  $("billede-luk").addEventListener("click", lukBillede);
  $("billede-bag").addEventListener("click", function (e) { if (e.target === this) lukBillede(); });
  $("billede-kopier").addEventListener("click", function () {
    navigator.clipboard.write([new ClipboardItem({ "image/png": billedeBlob })])
      .then(function () { $("billede-info").textContent = "Kopieret. Sæt det ind i Word eller din rapport med Ctrl+V."; })
      .catch(function () { $("billede-info").textContent = "Browseren tillod ikke at kopiere. Brug Hent PNG."; });
  });
  $("vt-print").addEventListener("click", function () { window.print(); });

  // Tastatur
  document.addEventListener("keydown", function (e) {
    var iFelt = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName);
    if (e.key === "Escape") { if (!$("billede-bag").hidden) { lukBillede(); return; } if (valgtSym) { valgtSym = null; tegnPalet(); } else if (valgtKomp) { valgtKomp = null; tegnValgt(); markerValgt(); } return; }
    if (iFelt) return;
    var mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === "z" && !e.shiftKey) { e.preventDefault(); fortryd(); }
    else if (mod && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) { e.preventDefault(); gentag(); }
    else if ((e.key === "Delete" || e.key === "Backspace") && valgtKomp) { e.preventDefault(); sletValgt(); }
  });

  // ?fane=funk|styr i adressen vælger fanen
  var q = new URLSearchParams(location.search).get("fane");
  if (q === "funk" || q === "styr") LAGER.fane = q;
  tegnAlt();
})();
