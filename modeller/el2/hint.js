/* Maskinenoter · EL2-simulatorer: Hint-knap ved hvert punkt i "Underviser-tjek".
   Indlæses efter simulatorens eget script. Hint viser, hvilke ledninger punktet
   kræver i vejledningens opstilling, og hvilke af dine ledninger der får punktet
   til at fejle. Ledningerne fremhæves også på bænken.

   Sådan findes ledningerne (virker i alle 8 labs uden særregler):
   1. Vejledningens opstilling (LAB.acts / ACTS) indlæses midlertidigt.
   2. Hver ledning fjernes én ad gangen. Fejler punktet uden den, hører den til punktet.
   3. Dine egne ledninger fjernes én ad gangen. Bliver punktet grønt uden den, er den forkert.
   Bagefter sættes alt tilbage, som det var. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof T === 'undefined' || !document.getElementById('checklist')) return;

  var LABKEY = (typeof GC !== 'undefined' && GC.key) || ((location.pathname.match(/lab\d/) || ['lab'])[0]);
  var ACTS_ = (typeof LAB !== 'undefined' && LAB && LAB.acts) ? LAB.acts : (typeof ACTS !== 'undefined' ? ACTS : null);
  if (!ACTS_ || typeof loadPreset !== 'function') return;

  /* ---- navne på udstyret ---- */
  var NAVN = {
    S: 'tavlen', A: 'grå modstandsbank', B: 'blå modstandsbank', D: 'blå modstandsbank', X: 'spolebank', C: 'kondensatorbank',
    W1: 'wattmeter W1', W2: 'wattmeter W2', W3: 'wattmeter W3', V1: 'multimeter V1', V2: 'multimeter V2', V3: 'multimeter V3',
    G: 'generator', P: 'DC-forsyning', M: 'motor', T: 'momentbænk', T1: 'transformer T1', T2: 'transformer T2',
    V: 'variotransformer', RI: 'R installation', MI: 'Eurotest', GS: 'styretavle (generator)', NS: 'styretavle (net)',
    SY: 'synkroniseringsfelt', CA: 'C.A 8336', FO: 'frekvensomformer'
  };
  var SAER = { lab4: { X: 'jordspyd/elektrode' }, lab5: { T: 'øvelsestransformer' } };
  var conti = (typeof LAB !== 'undefined' && LAB && LAB.conti) || (typeof CONTI_NAMES !== 'undefined' ? CONTI_NAMES : {});
  var strip = function (s) { return String(s).replace(/<[^>]+>/g, ''); };
  function udstyr(c) { var s = SAER[LABKEY] || {}; return s[c] || NAVN[c] || (conti[c] && strip(conti[c])) || c; }
  function tNavn(id) {
    var t = T[id]; if (!t) return id;
    var lab = t.label || id.split('.').slice(1).join('.');
    var suf = id.split('.')[1] || '';
    // spole-/kondensatorbanker har to bøsninger pr. fase: skeln mellem ind og ud
    if (/^L\d[io]$/.test(suf)) lab += suf.slice(-1) === 'i' ? ' (ind)' : ' (ud)';
    if (lab === '⏚') lab = '⏚ PE';
    return '<b>' + lab + '</b> på ' + udstyr(t.comp);
  }

  /* ---- tjek og topologi på tværs af lab 1 og lab 2–8 ---- */
  function kør() { return typeof allChecks === 'function' ? allChecks() : checks(); }
  function nulstilCache() { try { TPC = null; } catch (e) { } }
  function find(i, liste, tekst) {
    var c = liste.filter(function (x) { return x[0] === tekst; })[0];
    return c || liste[i] || null;
  }
  function kopi(o) { try { return structuredClone(o); } catch (e) { return null; } }
  function gendan(snap) { Object.keys(S).forEach(function (k) { delete S[k]; }); Object.assign(S, snap); nulstilCache(); }

  var CACHE = {};
  function beregn(i, tekst) {
    var act = S.act, A = ACTS_[act];
    var snap = kopi(S); if (!snap) return null;
    var wid0 = (typeof wid !== 'undefined') ? wid : 0, lastR0 = (typeof lastR !== 'undefined') ? lastR : null;
    var res = { behov: [], forkert: [], basisOk: false };
    try {
      // dine forkerte ledninger: punktet bliver grønt, hvis netop den ene fjernes
      var mine = S.wires.slice();
      var nu = find(i, kør(), tekst);
      if (nu && !nu[1]) mine.forEach(function (w) {
        S.wires = mine.filter(function (x) { return x !== w; }); nulstilCache();
        var c = find(i, kør(), tekst); if (c && c[1]) res.forkert.push([w.a, w.b]);
      });
      S.wires = mine; nulstilCache();
      // vejledningens opstilling
      var key = act + '|' + i;
      if (CACHE[key]) res.behov = CACHE[key].behov, res.basisOk = CACHE[key].basisOk, res.pf = CACHE[key].pf;
      else if (A && A.wires) {
        loadPreset(act); S.act = act;
        nulstilCache(); res.pf = topo().f;
        var alle = S.wires.slice(), base = find(i, kør(), tekst);
        res.basisOk = !!(base && base[1]);
        if (res.basisOk) alle.forEach(function (w) {
          S.wires = alle.filter(function (x) { return x !== w; }); nulstilCache();
          var c = find(i, kør(), tekst); if (!c || !c[1]) res.behov.push([w.a, w.b]);
        });
        CACHE[key] = { behov: res.behov, basisOk: res.basisOk, pf: res.pf };
      }
      // ledninger på dette punkts bøsninger, som forbinder noget vejledningen holder adskilt
      if (nu && !nu[1] && res.pf && res.behov.length) {
        var bøs = {}; res.behov.forEach(function (p) { bøs[p[0]] = bøs[p[1]] = 1; });
        mine.forEach(function (w) {
          if ((bøs[w.a] || bøs[w.b]) && res.pf(w.a) !== res.pf(w.b) &&
            !res.forkert.some(function (p) { return p[0] === w.a && p[1] === w.b; })) res.forkert.push([w.a, w.b]);
        });
      }
    } catch (e) { console.warn('hint', e); }
    finally {
      gendan(snap);
      try { wid = Math.max(wid, wid0); } catch (e) { }
      try { lastR = lastR0; } catch (e) { }
    }
    return res;
  }

  /* ---- tilstand ---- */
  var H = { open: -1, act: null, tekst: '', res: null, sig: '' };
  function sig() { return S.act + ':' + S.wires.map(function (w) { return w.a + '-' + w.b; }).join(',') + ':' + JSON.stringify([S.bankA, S.bankB, S.xl, S.dsw]); }

  /* ---- stil ---- */
  var css = document.createElement('style');
  css.textContent =
    '.checklist li.hk{grid-template-columns:20px 1fr auto}' +
    '.checklist .hbtn{font:600 11.5px/1 var(--f-display,inherit);letter-spacing:.04em;text-transform:uppercase;border:1px solid var(--line);background:var(--panel);color:var(--accent);border-radius:5px;padding:3px 7px;cursor:pointer;align-self:start}' +
    '.checklist .hbtn:hover{border-color:var(--accent)}' +
    '.checklist .hbtn[aria-expanded="true"]{background:var(--accent);color:var(--panel);border-color:var(--accent)}' +
    '.checklist .hbox{grid-column:1/-1;margin:2px 0 4px 26px;padding:8px 10px;border-radius:6px;background:var(--accent-soft);border-left:3px solid var(--accent);font-size:13px;line-height:1.45}' +
    '.checklist .hbox ol,.checklist .hbox ul{margin:4px 0 0;padding-left:20px}' +
    '.checklist .hbox li{display:list-item}' +
    '.checklist .hbox .ok{color:var(--ok)} .checklist .hbox .bad{color:var(--bad)}' +
    '.checklist .hbox .sm{opacity:.8;font-size:12px;margin-top:6px}' +
    '.hint-line{fill:none;stroke:#ff8a1f;stroke-width:4;stroke-dasharray:10 7;stroke-linecap:round;pointer-events:none}' +
    '.hint-ring{fill:none;stroke:#ff8a1f;stroke-width:3.5;pointer-events:none}' +
    '.hint-bad{fill:none;stroke:#e5333b;stroke-width:5;stroke-linecap:round;pointer-events:none}' +
    '.hint-nr{fill:#ff8a1f;stroke:#1a1208;stroke-width:1.5} .hint-nrt{fill:#1a1208;font:700 14px system-ui,sans-serif;text-anchor:middle;pointer-events:none}';
  document.head.appendChild(css);

  /* ---- tekst i hint-boksen ---- */
  function boks(li, ok) {
    var r = H.res, tp = topo(), h = '';
    if (ok) h = '<span class="ok">✓ Punktet er i orden.</span>';
    else if (!r) h = 'Hint er ikke tilgængeligt her.';
    else {
      var mangler = r.behov.filter(function (p) { return tp.f(p[0]) !== tp.f(p[1]); });
      if (r.forkert.length) h += '<div><span class="bad">Fjern</span> ' + (r.forkert.length > 1 ? 'disse ledninger' : 'denne ledning') + ' (vist med rødt på bænken):</div><ul>' +
        r.forkert.map(function (p) { return '<li>' + tNavn(p[0]) + ' – ' + tNavn(p[1]) + '</li>'; }).join('') + '</ul>';
      if (r.behov.length) {
        h += (h ? '<div style="margin-top:6px">' : '<div>') + 'Ledninger til dette punkt i vejledningens opstilling (orange og nummereret på bænken):</div><ol>' +
          r.behov.map(function (p) {
            var on = tp.f(p[0]) === tp.f(p[1]);
            return '<li>' + tNavn(p[0]) + ' → ' + tNavn(p[1]) + (on ? ' <span class="ok">✓ forbundet</span>' : '') + '</li>';
          }).join('') + '</ol>';
        if (!mangler.length && !r.forkert.length) h += '<div class="sm">Alle ledningerne er forbundet. Tjek indstillingerne, eller om en anden ledning sidder forkert.</div>';
        h += '<div class="sm">Sluk altid før du kobler om. PE (grøn/gul) sættes først.</div>';
      } else if (!r.forkert.length && !r.basisOk) {
        h += 'Hint kan ikke udregnes for dette punkt. Brug <b>Indlæs korrekt opstilling</b> for at se hele opstillingen.';
      } else if (!r.forkert.length) {
        var t = strip(H.tekst).toLowerCase();
        h += /gennemgang/.test(t) ? 'Her skal der ikke flyttes ledninger. Tryk <b>Mål gennemgang</b> på Conti Light, når alle PE-ledninger er sat.' :
          /kortslutning|jordfejl/.test(t) ? 'Find den ledning, der forbinder to forskellige faser, en fase og N eller en fase og PE, og fjern den.' :
            'Dette punkt handler ikke om ledninger, men om en indstilling (fx modstandsværdi, spoletrin eller et instrument). Læs punktets tekst og ret værdien i panelet.';
      }
    }
    var d = document.createElement('div'); d.className = 'hbox'; d.innerHTML = h; li.appendChild(d);
  }

  /* ---- sæt knapper på tjeklisten ---- */
  function pynt() {
    var ul = document.getElementById('checklist'); if (!ul) return;
    var lis = ul.children;
    if (H.act !== S.act) { H.open = -1; H.act = S.act; H.res = null; }
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i], ok = li.classList.contains('y');
      li.classList.add('hk');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'hbtn'; b.dataset.hint = i;
      b.textContent = 'Hint'; b.title = 'Vis hvor ledningerne skal sidde';
      b.setAttribute('aria-expanded', H.open === i ? 'true' : 'false');
      li.appendChild(b);
      if (H.open === i) {
        var tekst = li.children[1] ? li.children[1].innerHTML : '';
        H.tekst = tekst;
        var s = sig();
        if (!H.res || H.sig !== s) { H.res = beregn(i, tekst); H.sig = s; }
        boks(li, ok);
      }
    }
  }

  document.getElementById('checklist').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.hbtn'); if (!b) return;
    var i = +b.dataset.hint;
    H.open = H.open === i ? -1 : i; H.res = null; H.act = S.act;
    if (typeof update === 'function') update(); else render();
  });

  /* ---- tegn på bænken ---- */
  function wp(a, b) {
    if (typeof wirePath === 'function') return wirePath(a, b);
    return 'M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y;
  }
  function tegn() {
    if (H.open < 0 || !H.res || typeof svg === 'undefined' || typeof sv !== 'function') return;
    var li = document.getElementById('checklist').children[H.open];
    if (li && li.classList.contains('y')) return;
    var tp = topo(), g = sv('g', { 'pointer-events': 'none', 'class': 'hint-layer' }, svg);
    H.res.forkert.forEach(function (p) {
      var a = T[p[0]], b = T[p[1]]; if (!a || !b) return;
      sv('path', { d: wp(a, b), 'class': 'hint-bad' }, g);
    });
    var nr = {}, alleOn = {};
    H.res.behov.forEach(function (p, n) {
      var a = T[p[0]], b = T[p[1]]; if (!a || !b || a.hidden || b.hidden) return;
      var on = tp.f(p[0]) === tp.f(p[1]);
      if (!on) sv('path', { d: wp(a, b), 'class': 'hint-line' }, g);
      p.forEach(function (id) { (nr[id] = nr[id] || []).push(n + 1); alleOn[id] = (alleOn[id] !== false) && on; });
    });
    Object.keys(nr).forEach(function (id) {
      var q = T[id], on = alleOn[id], s = nr[id].join(','), w = 12 + 8 * s.length;
      sv('circle', { cx: q.x, cy: q.y, r: 15, 'class': 'hint-ring', opacity: on ? 0.45 : 1 }, g);
      sv('rect', { x: q.x + 8, y: q.y - 27, width: w, height: 20, rx: 10, 'class': 'hint-nr', opacity: on ? 0.55 : 1 }, g);
      var t = sv('text', { x: q.x + 8 + w / 2, y: q.y - 12, 'class': 'hint-nrt' }, g); t.textContent = s;
    });
  }

  /* ---- kobl ind i simulatoren ---- */
  var oRender = window.render;
  if (typeof oRender === 'function') window.render = function () { var r = oRender.apply(this, arguments); try { pynt(); tegn(); } catch (e) { console.warn('hint', e); } return r; };
  try { if (typeof update === 'function') update(); else render(); } catch (e) { }
})();

/* ?akt=N vælger aktiviteten med det samme (links fra studie/emnetraek) */
(function () {
  var n = new URLSearchParams(location.search).get('akt');
  var b = /^\d$/.test(n || '') && document.querySelector('#actsel button[data-act="' + n + '"]');
  if (b) b.click();
})();
