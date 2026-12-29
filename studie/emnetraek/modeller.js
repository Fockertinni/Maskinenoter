/* Maskinenoter: tegninger til emnetrækket i Forbrændingsmotoranlæg .
   Hver model hører til et underspørgsmål og har 1 rigtig og 2 forkerte tegninger med forklaring.
   Indholdet følger svarene i noter/kilde/forb/14-eksamen2026.md. Rettes noget dér, så ret også tegningen her. */
(function () {
  "use strict";
  const C = { linje: "#cfd8e3", svag: "#6f8296", tekst: "#eef2f6", roed: "#ff7b6e", blaa: "#5ea2ff", gul: "#f2c14e", groen: "#5cc884", orange: "#f08a5a", graa: "#9aa7b4", flade: "#1a2d40" };
  const W = 320, H = 220;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const r1 = v => Math.round(v * 10) / 10;

  /* ---------- byggeklodser ---------- */
  const S = (ind, w = W, h = H) => `<svg viewBox="0 0 ${w} ${h}" role="img" font-family="inherit" fill="none" stroke-linecap="round" stroke-linejoin="round">${ind}</svg>`;
  // T: tekst, "|" giver ny linje. a: start/middle/end
  const T = (x, y, t, o = {}) => {
    const s = o.s || 11, l = String(t).split("|"), y0 = o.midt ? y - (l.length - 1) * s * .58 + s * .35 : y;
    return `<text x="${x}" y="${r1(y0)}" font-size="${s}" fill="${o.c || C.tekst}" text-anchor="${o.a || "start"}"${o.b ? ' font-weight="700"' : ""}>${l.map((d, i) => `<tspan x="${x}" dy="${i ? r1(s * 1.16) : 0}">${esc(d)}</tspan>`).join("")}</text>`;
  };
  const hoved = (x1, y1, x2, y2, c, n = 6) => {
    const v = Math.atan2(y2 - y1, x2 - x1), p = d => `${r1(x2 - n * 1.5 * Math.cos(v + d))},${r1(y2 - n * 1.5 * Math.sin(v + d))}`;
    return `<polygon points="${x2},${y2} ${p(.42)} ${p(-.42)}" fill="${c}"/>`;
  };
  // L: linje gennem punkter [x,y,x,y,...]; pil: 1 = spids i enden, 2 = i begge ender
  const L = (p, c = C.linje, o = {}) => {
    const n = p.length; let u = "";
    for (let i = 0; i < n; i += 2) u += `${r1(p[i])},${r1(p[i + 1])} `;
    return `<polyline points="${u.trim()}" stroke="${c}" stroke-width="${o.w || 1.8}"${o.d ? ` stroke-dasharray="${o.d === 1 ? "5 4" : o.d}"` : ""}/>` +
      (o.pil ? hoved(p[n - 4], p[n - 3], p[n - 2], p[n - 1], c, o.n) : "") + (o.pil === 2 ? hoved(p[2], p[3], p[0], p[1], c, o.n) : "");
  };
  const R = (x, y, w, h, o = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.r == null ? 0 : o.r}" fill="${o.f || "none"}"${o.op ? ` fill-opacity="${o.op}"` : ""} stroke="${o.c || C.linje}" stroke-width="${o.w == null ? 1.8 : o.w}"/>`;
  const O = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f || "none"}" stroke="${o.c || C.linje}" stroke-width="${o.w == null ? 1.8 : o.w}"/>`;
  const D = (d, c = C.linje, o = {}) => `<path d="${d}" stroke="${c}" stroke-width="${o.w || 1.8}" fill="${o.f || "none"}"${o.op ? ` fill-opacity="${o.op}"` : ""}${o.d ? ' stroke-dasharray="5 4"' : ""}/>`;
  // B: boks med navn. Navnet kan gemmes væk og sættes på igen (øvelsen "Sæt navne på")
  const B = (x, y, w, h, navn, o = {}) => `<g class="nb" data-n="${esc(navn.replace(/-\|/g, "").replace(/\|/g, " "))}" data-r="${x},${y},${w},${h}">${R(x, y, w, h, { r: 7, f: C.flade, c: o.c || C.svag, w: 1.5 })}${T(x + w / 2, y + h / 2, navn, { a: "middle", midt: 1, s: o.s || 11 })}</g>`;
  const akser = (xn, yn, o = {}) => L([40, 14, 40, 190], C.linje) + L([40, 190, 310, 190], C.linje) + hoved(40, 40, 40, 10, C.linje) + hoved(200, 190, 313, 190, C.linje) +
    T(310, 208, xn, { a: "end", c: C.graa }) + T(o.yx || 48, 18, yn, { c: C.graa });
  // kurve: fn(t) -> [x,y] for t i 0..1
  const kurve = (fn, c, o = {}) => { const p = []; const n = o.n || 40; for (let i = 0; i <= n; i++) p.push(...fn(i / n)); return L(p, c, { w: 2.4, ...o, n: undefined }); };
  // E: vises først, når man har svaret (ellers røber teksten, hvad der er rigtigt)
  const E = s => `<g class="efter">${s}</g>`;
  // Måler: rund føler med bogstav
  const M = (x, y, t, c = C.gul) => O(x, y, 11, { f: "#0a131c", c }) + T(x, y, t, { a: "middle", midt: 1, s: t.length > 2 ? 8 : 10, c, b: 1 });
  // Kæde af bokse i slangeform. retur: [fra, til, tekst]
  const kaede = (navne, o = {}) => {
    const k = o.kol || 3, w = o.w || 88, h = o.h || 38, dx = k > 1 ? (W - 16 - w) / (k - 1) : 0, raekker = Math.ceil(navne.length / k);
    const dy = o.dy || Math.min(74, (H - 30 - h) / Math.max(1, raekker - 1)), y0 = o.y0 || (H - (raekker - 1) * dy - h) / 2;
    const pos = navne.map((_, i) => { const r = Math.floor(i / k), j = i % k; return [8 + (r % 2 ? k - 1 - j : j) * dx, y0 + r * dy, r]; });
    let u = "";
    pos.forEach((p, i) => {
      const n = pos[i + 1]; if (!n) return;
      if (n[2] === p[2]) u += n[0] > p[0] ? L([p[0] + w, p[1] + h / 2, n[0] - 1, n[1] + h / 2], C.blaa, { pil: 1, n: 5 }) : L([p[0], p[1] + h / 2, n[0] + w + 1, n[1] + h / 2], C.blaa, { pil: 1, n: 5 });
      else u += L([p[0] + w / 2, p[1] + h, n[0] + w / 2, n[1] - 1], C.blaa, { pil: 1, n: 5 });
    });
    if (o.retur) {
      const [a, b, t] = o.retur, p = pos[a], q = pos[b], yb = Math.min(H - 6, p[1] + h + 18);
      // returledning under/uden om boksene
      if (q[2] === p[2]) u += L([p[0] + w / 2, p[1] + h, p[0] + w / 2, yb, q[0] + w / 2, yb, q[0] + w / 2, q[1] + h + 1], C.orange, { pil: 1, d: 1, n: 5 });
      else u += o.returVej ? L(o.returVej(p, q, w, h), C.orange, { pil: 1, d: 1, n: 5 }) : L([p[0] + w / 2, p[1], p[0] + w / 2, q[1] + h + 1], C.orange, { pil: 1, d: 1, n: 5 });
      if (t) u += T(...(o.returTekst || [W / 2, yb + 12]), t, { a: "middle", c: C.orange, s: 10 });
    }
    return S(u + pos.map((p, i) => B(p[0], p[1], w, h, navne[i], { s: o.s, c: o.farve && o.farve[i] })).join("") + (o.ekstra || ""));
  };

  /* ---------- tegninger med varianter ---------- */
  function volumen(v) {
    const top = 24, od = 52, nd = 178;
    const kl = (x, y1, y2, t, c, hoejre) => L([x, y1, x, y2], c, { pil: 2, n: 4 }) + T(x + (hoejre ? 8 : -8), (y1 + y2) / 2, t, { a: hoejre ? "start" : "end", midt: 1, c, b: 1, s: 12 });
    let u = L([110, 200, 110, top, 210, top, 210, 200], C.linje, { w: 3 }) + R(112, od, 96, 26, { f: C.flade, c: C.graa }) +
      L([90, od, 230, od], C.svag, { d: 1 }) + L([90, nd, 230, nd], C.svag, { d: 1 }) + T(160, od + 16, "stempel i OD", { a: "middle", s: 10, c: C.graa }) +
      T(86, od + 4, "OD", { a: "end", c: C.graa }) + T(86, nd + 4, "ND", { a: "end", c: C.graa });
    if (v === 0) u += kl(240, top, od, "Vc = 0,1 m³", C.gul, 1) + kl(240, od, nd, "Vs = 1 m³", C.blaa, 1);
    if (v === 1) u += kl(240, top, od, "Vs = 1 m³", C.blaa, 1) + kl(240, od, nd, "Vc = 0,1 m³", C.gul, 1);
    if (v === 2) u += kl(240, top, nd, "Vs = 1 m³", C.blaa, 1) + kl(60, top, od, "", C.gul) + T(50, 42, "Vc", { a: "end", c: C.gul, b: 1, s: 12 });
    return S(u);
  }
  const etaEps = v => S(akser("kompressionsforhold ε", "ηt") + (v === 0 ? kurve(t => { const e = 1 + t * 21; return [40 + t * 255, 190 - 235 * (1 - Math.pow(e, -.4))]; }, C.groen)
    : v === 1 ? kurve(t => [40 + t * 255, 50 + 125 * t * t * .9 + t * 10], C.groen) : L([40, 110, 295, 110], C.groen, { w: 2.4 })));

  function cetan(v) {
    const komp = "M44 180 C95 172 120 128 160 118 C200 128 225 172 300 180";
    const kort = "M136 128 C150 112 160 78 178 72 C205 74 235 160 300 172", lang = "M162 118 C170 116 170 34 182 30 C205 34 232 158 300 172";
    const ens = "M150 121 C160 112 165 58 178 52 C205 56 235 158 300 172";
    let u = akser("krumtapvinkel", "tryk") + D(komp, C.svag, { d: 1 }) + L([122, 186, 122, 60], C.graa, { d: 1, w: 1.2 }) + T(122, 54, "indsprøjtning", { a: "middle", s: 9.5, c: C.graa });
    if (v === 2) u += D(ens, C.blaa, { w: 2.4 }) + T(206, 62, "højt og lavt cetantal ens", { s: 10, c: C.blaa });
    else {
      const [a, b] = v === 0 ? ["højt cetantal", "lavt cetantal"] : ["lavt cetantal", "højt cetantal"];
      u += D(kort, C.blaa, { w: 2.4 }) + D(lang, C.roed, { w: 2.4 }) + T(192, 34, b, { c: C.roed }) + T(312, 100, a, { a: "end", c: C.blaa });
    }
    return S(u);
  }
  function rumfang(v) {
    const f = [1.94, .52, 2.31][v], h = f * 62;
    return S(L([20, 190, 300, 190]) + R(50, 190 - 62, 80, 62, { f: C.orange, op: .35, c: C.orange }) + T(90, 120, "1 m³ HFO", { a: "middle", b: 1 }) + T(90, 206, "41.160 MJ", { a: "middle", c: C.graa, s: 10 }) +
      R(190, 190 - h, 80, h, { f: C.blaa, op: .35, c: C.blaa }) + T(230, 182 - h, String(f).replace(".", ",") + " m³ metan", { a: "middle", b: 1 }) + T(230, 206, "flydende", { a: "middle", c: C.graa, s: 10 }));
  }
  function braendvaerdi(v) {
    const n = (x, h, t, ekstra) => R(x, 185 - h, 76, h, { f: C.orange, op: .35, c: C.orange }) + (ekstra ? R(x, 185 - h - 30, 76, 30, { f: C.blaa, op: .4, c: C.blaa }) + T(x + 38, 170 - h, "damp|kondenserer", { a: "middle", midt: 1, s: 9.5 }) : "") + T(x + 38, 203, t, { a: "middle", b: 1 });
    const navne = v === 1 ? ["øvre", "nedre"] : ["nedre", "øvre"];
    return S(L([30, 185, 290, 185]) + n(60, 110, navne[0], false) + n(180, 110, navne[1], v !== 2) + T(98, 136, "varme fra|forbrænding", { a: "middle", s: 9.5 }) + T(218, 136, "varme fra|forbrænding", { a: "middle", s: 9.5 }));
  }
  function forskydning(v) {
    let u = R(40, 34, 220, 16, { f: C.flade }) + R(40, 172, 220, 16, { f: C.flade }) + T(150, 204, "stillestående flade", { a: "middle", c: C.graa }) + L([262, 42, 304, 42], C.orange, { pil: 1, w: 2.4 }) + T(282, 32, "F, v", { a: "middle", c: C.orange, b: 1 });
    for (let i = 0; i <= 6; i++) {
      const y = 56 + i * 18.5, t = v === 0 ? 1 - i / 6 : v === 1 ? .7 : i / 6, l = 8 + 130 * t;
      if (l > 14) u += L([80, y, 80 + l, y], C.blaa, { pil: 1, n: 4 });
    }
    u += L([80, 50, 80, 172], C.svag, { d: 1 }) + (v === 0 ? L([218, 56, 88, 167], C.gul) : v === 1 ? L([179, 56, 179, 167], C.gul) : L([88, 56, 218, 167], C.gul)) + T(22, 112, "olie", { c: C.graa });
    return S(u);
  }
  function ilt(v) {
    const x = l => 40 + (l - 1) * 85, y = o => 190 - o * 7;
    return S(akser("luftoverskud λ", "O₂ i røggas [%]") + L([40, y(21), 300, y(21)], C.svag, { d: 1, w: 1.2 }) + T(300, y(21) - 5, "21 % (ren luft)", { a: "end", s: 10, c: C.graa }) +
      [1, 2, 3].map(l => T(x(l), 204, l, { a: "middle", s: 10, c: C.graa })).join("") +
      (v === 0 ? kurve(t => { const l = 1 + 3 * t; return [x(l), y(21 * (1 - 1 / l))]; }, C.groen) : v === 1 ? kurve(t => { const l = 1 + 3 * t; return [x(l), y(21 / l)]; }, C.groen) : L([40, 190, x(2.15), y(24)], C.groen, { w: 2.4 })));
  }
  function krydshoved(v) {
    const cx = 110; let u = L([80, 70, 80, 12, 140, 12, 140, 70], C.linje, { w: 3 }) + O(cx, 186, 24, { c: C.svag });
    const lab = (y, x, t) => L([x, y, 178, y], C.svag, { w: 1 }) + B(178, y - 11, 134, 22, t);
    u += R(83, 34, 54, 20, { f: C.flade, c: C.orange });
    if (v === 1) { u += L([cx, 48, 126, 170], C.blaa, { w: 5 }) + lab(44, 137, "Stempel") + lab(110, 118, "Plejlstang") + lab(172, 128, "Krumtap") + E(T(178, 78, "sidekraft på foringen", { s: 10, c: C.roed })); }
    else {
      const [a, b] = v === 0 ? [[cx, 54, cx, 104], [cx, 116, 126, 170]] : [[cx, 54, 96, 104], [cx, 116, cx, 164]];
      u += L([82, 92, 82, 136], C.linje, { w: 4 }) + L([138, 92, 138, 136], C.linje, { w: 4 }) + L(a, C.gul, { w: 5 }) + L(b, C.blaa, { w: 5 }) + R(86, 104, 48, 16, { f: C.flade, c: C.groen });
      u += lab(40, 137, "Stempel") + lab(76, v ? 104 : 112, v ? "Plejlstang" : "Stempelstang") + lab(112, 138, "Krydshoved") + lab(146, v ? 112 : 120, v ? "Stempelstang" : "Plejlstang") + lab(182, 133, "Krumtap");
    }
    return S(u + O(v === 2 ? cx : 126, v === 2 ? 164 : 170, 5, { f: C.linje }));
  }
  function kamhjul(v) {
    const [r, R2, t] = [[30, 60, "n/2"], [44, 44, "n"], [60, 30, "2 · n"]][v], x1 = 40 + r, x2 = x1 + r + R2;
    const f = 160 - (x1 - r + x2 + R2) / 2;
    const h = (x, rr, c) => O(x, 100, rr, { c, w: 3 }) + O(x, 100, rr - 5, { c, w: 1 }) + O(x, 100, 4, { f: c, c });
    return S(h(x1 + f, r, C.orange) + h(x2 + f, R2, C.blaa) + T(x1 + f, 186, "krumtap|350 o/min", { a: "middle", c: C.orange, b: 1 }) + T(x2 + f, 186, "kamaksel|" + ["175", "350", "700"][v] + " o/min", { a: "middle", c: C.blaa, b: 1 }) + T(160, 22, "kamaksel = " + t, { a: "middle", c: C.graa }));
  }
  function ventildiagram(v) {
    const cx = 130, cy = 112, p = (a, r) => { const q = (a - 90) * Math.PI / 180; return [r1(cx + r * Math.cos(q)), r1(cy + r * Math.sin(q))]; };
    const bue = (a, b, r, c) => { const [x, y] = p(a, r), [x2, y2] = p(b, r); return `<path d="M${x} ${y}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x2} ${y2}" stroke="${c}" stroke-width="11" stroke-linecap="butt"/>` + L([cx, cy, x, y], c, { w: 1, d: 1 }) + L([cx, cy, x2, y2], c, { w: 1, d: 1 }); };
    const [ua, ub, sa, sb] = [[115, 260, 140, 220], [140, 220, 115, 245], [290, 430, 140, 220]][v];
    return S(O(cx, cy, 84, { c: C.svag }) + bue(ua, ub, 76, C.roed) + bue(sa, sb, 56, C.blaa) + L([cx, 22, cx, 202], C.svag, { w: 1 }) + T(cx, 16, "OD", { a: "middle", b: 1 }) + T(cx, 215, "ND", { a: "middle", b: 1 }) +
      `<path d="M150 44A72 72 0 0 1 184 66" stroke="${C.graa}" stroke-width="1.5"/>` + hoved(174, 56, 185, 68, C.graa) +
      R(232, 60, 12, 12, { f: C.roed, w: 0 }) + T(250, 70, "udstøds-|ventil åben") + R(232, 100, 12, 12, { f: C.blaa, w: 0 }) + T(250, 110, "skylleporte|åbne"));
  }

  /* pV-diagrammer: Seiliger-form, V fra 1 (OD) til 13,9 (ND) */
  const SEI = { eps: 13.9, p1: 3.5, p2: 33, p3: 43, r: 1.9 };
  const vx = V => 40 + V * 18.6, py = p => 190 - p * 3.7;
  function sei(k = 1, o = {}) {   // k: tryk ganges med; o.top: kun toptryk; o.dx: forskydning
    const n = 1.32, a = o.top || 1, dx = o.dx || 0, br = o.br == null ? 1 : o.br, p = [];
    const pk = V => SEI.p1 * k * Math.pow(SEI.eps / V, .87), p3 = (pk(1) + (SEI.p3 * k - pk(1)) * br) * a, r = 1 + (SEI.r - 1) * br;
    for (let i = 0; i <= 30; i++) { const V = SEI.eps + (1 - SEI.eps) * i / 30; p.push(vx(V) + dx, py(pk(V))); }
    p.push(vx(1) + dx, py(p3), vx(r) + dx, py(p3));
    const slut = SEI.p1 * k * (1 + .55 * br), m = Math.log(p3 / slut) / Math.log(SEI.eps / r);
    for (let i = 1; i <= 30; i++) { const V = r + (SEI.eps - r) * i / 30; p.push(vx(V) + dx, py(p3 * Math.pow(r / V, m))); }
    p.push(vx(SEI.eps) + dx, py(SEI.p1 * k));
    return p;
  }
  const poly = (p, c, o) => { let u = ""; for (let i = 0; i < p.length; i += 2) u += `${r1(p[i])},${r1(p[i + 1])} `; return `<polygon points="${u}" fill="${c}" fill-opacity="${(o && o.op) || .18}" stroke="${c}" stroke-width="2"${o && o.d ? ' stroke-dasharray="5 4"' : ""}/>`; };
  const areal = p => { let a = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length; a += p[i] * p[j + 1] - p[j] * p[i + 1]; } return Math.abs(a / 2); };
  function middeltryk(v) {
    const p = sei(), l = vx(SEI.eps) - vx(1), h = areal(p) / l, x = vx(1), top = 190 - py(SEI.p3);
    const [w, hh] = [[l, h], [l, top], [l / 2, h]][v];
    return S(akser("V", "p") + poly(p, C.blaa) + R(x, 190 - hh, w, hh, { f: C.orange, op: .25, c: C.orange, w: 2.4 }) + T(x + w - 4, 190 - hh - 6, "pi", { a: "end", c: C.orange, b: 1 }) +
      L([x, 203, x + w, 203], C.graa, { pil: 2, n: 4, w: 1.2 }) + T(x + w / 2, 216, v === 2 ? "½ · Vs" : "Vs", { a: "middle", c: C.graa }));
  }
  function arbejdsslag(v) {
    const slag = (y, a, c) => a.map(s => R(70 + s * 230 / 720, y - 34, 230 / 4, 34, { f: c, op: .4, c })).join("");
    const a2 = [0, 360], a4 = [0], [oe, ne] = v === 0 ? [a2, a4] : v === 1 ? [a4, a2] : [a2, a2];
    return S(T(8, 72, "totakt", { b: 1 }) + T(8, 152, "firetakt", { b: 1 }) + L([70, 85, 304, 85]) + L([70, 165, 304, 165]) + slag(85, oe, C.orange) + slag(165, ne, C.blaa) +
      L([185, 30, 185, 176], C.svag, { d: 1 }) + ["0°", "360°", "720°"].map((t, i) => T(70 + i * 115, 192, t, { a: "middle", c: C.graa })).join("") + T(185, 210, "krumtapvinkel (to omdrejninger)", { a: "middle", c: C.graa }) + T(70, 24, "farvet = arbejdsslag", { c: C.graa, s: 10 }));
  }
  function belastning(v) {
    const [t, h] = [["P MCR", 130], ["P fuel", 160], ["Pi", 82]][v], s = v === 0 ? "belastningsgrad = Pe / P_MCR" : v === 1 ? "belastningsgrad = Pe / P_fuel" : "belastningsgrad = Pe / Pi";
    return S(L([40, 186, 280, 186]) + R(70, 186 - h, 66, h, { f: C.svag, op: .4, c: C.graa }) + T(103, 203, t, { a: "middle", b: 1 }) + R(180, 186 - 72, 66, 72, { f: C.orange, op: .4, c: C.orange }) + T(213, 203, "Pe", { a: "middle", b: 1 }) + T(160, 14, s, { a: "middle", c: C.gul }));
  }
  function skylletryk(v) {
    const ny = v === 0 ? sei(1.1) : v === 1 ? sei(1, { top: 1.12 }) : sei(1, { dx: 14 });
    const p = sei();
    return S(akser("V", "p") + poly(p, C.graa, { d: 1, op: .08 }) + poly(ny, C.orange) + T(150, 50, "før", { c: C.graa }) + L([172, 46, 196, 46], C.graa, { d: 1 }) + T(150, 68, "efter + 10 %", { c: C.orange, b: 1 }) + T(296, 172, "1", { a: "start", b: 1 }) + T(44, 74, "2", { b: 1 }));
  }
  function varmemaskine(v) {
    const pil = (x1, y1, x2, y2, w, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="butt"/>` + (() => { const q = Math.atan2(y2 - y1, x2 - x1), a = w / 2 + 6, sx = Math.sin(q), cx = Math.cos(q); return `<polygon points="${r1(x2 + cx * 14)},${r1(y2 + sx * 14)} ${r1(x2 - sx * a)},${r1(y2 + cx * a)} ${r1(x2 + sx * a)},${r1(y2 - cx * a)}" fill="${c}"/>`; })();
    let u = O(130, 110, 34, { f: C.flade }) + T(130, 110, "motor", { a: "middle", midt: 1 });
    if (v === 0) u += pil(130, 14, 130, 58, 30, C.roed) + pil(166, 110, 218, 110, 16, C.groen) + pil(130, 146, 130, 188, 14, C.blaa) + T(154, 34, "Q₁ tilført varme", { c: C.roed, b: 1 }) + T(240, 114, "W₀ arbejde", { c: C.groen, b: 1 }) + T(154, 190, "Q₂ bortført varme", { c: C.blaa, b: 1 });
    if (v === 1) u += pil(130, 14, 130, 58, 30, C.roed) + pil(166, 110, 218, 110, 30, C.groen) + T(154, 34, "Q₁ tilført varme", { c: C.roed, b: 1 }) + T(238, 114, "W₀ = Q₁", { c: C.groen, b: 1 }) + E(T(130, 176, "ingen bortført varme", { a: "middle", c: C.graa }));
    if (v === 2) u += pil(130, 206, 130, 160, 14, C.blaa) + pil(236, 110, 182, 110, 16, C.groen) + pil(130, 74, 130, 26, 30, C.roed) + T(156, 34, "Q₁ varme ud", { c: C.roed, b: 1 }) + T(246, 114, "W₀ ind", { c: C.groen, b: 1 }) + T(154, 190, "Q₂ varme ind", { c: C.blaa, b: 1 });
    return S(u);
  }
  function dellast(v) {
    const f = sei(), d = v === 0 ? sei(.62, { br: .75 }) : v === 1 ? sei(.62, { br: .75 }) : sei(1, { dx: 14 });
    const [a, b] = v === 1 ? ["dellast", "fuldlast"] : ["fuldlast", "dellast"];
    return S(akser("V", "p") + poly(f, C.orange) + poly(d, C.blaa) + R(170, 38, 12, 12, { f: C.orange, w: 0 }) + T(188, 48, a, { b: 1 }) + R(170, 58, 12, 12, { f: C.blaa, w: 0 }) + T(188, 68, b, { b: 1 }));
  }
  function koelemaaling(v) {
    let u = R(100, 60, 120, 84, { r: 10, f: C.flade, c: C.orange }) + T(160, 102, "cylinder-|køling", { a: "middle", midt: 1, b: 1 }) + L([8, 126, 100, 126], C.blaa, { w: 5 }) + L([220, 78, 296, 78], C.roed, { w: 5, pil: 1 }) + T(12, 146, "vand ind", { c: C.blaa }) + T(310, 98, "vand ud", { c: C.roed, a: "end" });
    if (v === 0) u += M(38, 108, "F") + M(74, 108, "T") + M(258, 60, "T");
    if (v === 1) u += M(56, 108, "P") + M(258, 60, "P");
    if (v === 2) u += M(38, 108, "F") + M(258, 60, "T");
    return S(u + T(160, 190, "F = flow   T = temperatur   P = tryk", { a: "middle", c: C.graa, s: 10 }));
  }
  const etaM = v => S(akser("motorens last [%]", "ηm") + L([40, 40, 300, 40], C.svag, { d: 1, w: 1.2 }) + T(300, 34, "1,0", { a: "end", s: 10, c: C.graa }) +
    (v === 0 ? kurve(t => { const l = .1 + .9 * t; return [40 + l * 250, 40 + 11 / l]; }, C.groen) : v === 1 ? kurve(t => { const l = .05 + .95 * t; return [40 + l * 250, 50 + 95 * l * l]; }, C.groen) : L([40, 55, 290, 55], C.groen, { w: 2.4 })));
  function oliekoeler(v) {
    const motor = B(8, 78, 74, 46, "Motor|(lejer, stempel)", { s: 9.5 }), g = C.gul; let u = "";
    const ventil = (x, y) => `<polygon points="${x},${y} ${x - 9},${y - 7} ${x - 9},${y + 7}" fill="${C.flade}" stroke="${C.linje}" stroke-width="1.5"/><polygon points="${x},${y} ${x + 9},${y - 7} ${x + 9},${y + 7}" fill="${C.flade}" stroke="${C.linje}" stroke-width="1.5"/><polygon points="${x},${y} ${x - 7},${y + 9} ${x + 7},${y + 9}" fill="${C.flade}" stroke="${C.linje}" stroke-width="1.5"/>`;
    // tur i bunden: motor -> pumpe -> køler (øverst til højre) -> retur øverst
    u += L([45, 124, 45, 180, 112, 180], g, { w: 3, pil: 1 }) + O(125, 180, 13, { f: C.flade }) + T(125, 208, "pumpe", { a: "middle", c: C.graa, s: 10 }) + L([138, 180, 262, 180, 262, 122], g, { w: 3, pil: 1 }) + B(224, 78, 78, 42, "Smøreolie-|køler") + L([302, 88, 316, 88], C.blaa, { w: 3 }) + L([302, 110, 316, 110], C.blaa, { w: 3 }) + T(312, 70, "LT-vand", { a: "end", c: C.blaa, s: 10 });
    u += L([262, 78, 262, 36, 45, 36, 45, 76], g, { w: 3, pil: 1 });
    if (v === 0) u += L([180, 180, 180, 46], g, { w: 3, pil: 1 }) + ventil(180, 36) + T(188, 112, "omløb", { c: C.graa, s: 10 }) + M(100, 36, "T") + T(112, 22, "45 °C", { c: C.gul }) + L([111, 42, 172, 50], C.gul, { d: 1, w: 1.2 }) + T(180, 22, "trevejsventil", { c: C.graa, s: 10 });
    if (v === 1) u += L([98, 36, 98, 168], g, { w: 3 }) + L([98, 168, 98, 178], g, { w: 3, pil: 1 }) + ventil(98, 36) + T(106, 100, "omløb uden|om motoren", { c: C.graa, s: 10 }) + T(112, 22, "trevejsventil", { c: C.graa, s: 10 });
    if (v === 2) u += E(T(150, 24, "ingen regulering", { a: "middle", c: C.graa, s: 10 }));
    return S(u + motor);
  }
  function viskositet(v) {
    const y = 128, bo = (x, t, w = 66) => B(x, y, w, 40, t, { s: 10 }), a = v === 1 ? ["Cirk.-|pumpe", "Viskosi-|meter", "For-|varmer", "Brændstof-|pumper"] : ["Cirk.-|pumpe", "For-|varmer", "Viskosi-|meter", "Brændstof-|pumper"];
    let u = [8, 88, 168, 248].map((x, i) => (i < 3 ? L([x + 66, y + 20, x + 79, y + 20], C.gul, { pil: 1, w: 2.4, n: 4 }) : "") + bo(x, a[i], i === 3 ? 68 : 66)).join("");
    const xv = v === 1 ? 121 : 201, xf = v === 1 ? 201 : 121;
    u += L([xf, 76, xf, y - 1], C.roed, { w: 3, pil: 1 }) + T(xf + (v === 1 ? 10 : -10), 98, "damp", { a: v === 1 ? "start" : "end", c: C.roed, s: 10 });
    u += R(v === 1 ? 94 : 176, 20, 90, 26, { r: 7, f: C.flade, c: C.gul }) + T((v === 1 ? 94 : 176) + 45, 33, "Regulator 15 cSt", { a: "middle", midt: 1, s: 10 }) + L([xv + (v === 1 ? -10 : 10), y, xv + (v === 1 ? -10 : 10), 47], C.gul, { d: 1, pil: 1, n: 4 });
    if (v === 2) u += L([176, 33, 41, 33, 41, y - 1], C.gul, { d: 1, pil: 1, n: 4 }) + T(46, 60, "styrer pumpen", { c: C.gul, s: 10 });
    else u += `<polygon points="${xf - 9},62 ${xf + 9},62 ${xf},72 ${xf + 9},82 ${xf - 9},82 ${xf},72" fill="${C.flade}" stroke="${C.roed}" stroke-width="1.5"/>` + (v === 0 ? L([176, 33, xf, 33, xf, 60], C.gul, { d: 1, pil: 1, n: 4 }) : L([184, 33, xf + 3, 33, xf + 3, 60], C.gul, { d: 1, pil: 1, n: 4 })) + (v === 0 ? T(xf - 14, 76, "dampventil", { a: "end", s: 10, c: C.graa }) : T(xf + 14, 76, "dampventil", { s: 10, c: C.graa }));
    return S(u + T(160, 200, "HFO", { a: "middle", c: C.gul, b: 1 }));
  }
  const skift = v => S(akser("tid [min]", "brændstoftemperatur [°C]") + T(34, 54, "120", { a: "end", s: 10, c: C.graa }) + T(34, 154, "40", { a: "end", s: 10, c: C.graa }) + L([90, 190, 90, 40], C.svag, { d: 1, w: 1.2 }) + T(94, 36, "skift til DO", { s: 10, c: C.graa }) +
    L(v === 0 ? [40, 50, 90, 50, 250, 150, 300, 150] : v === 1 ? [40, 50, 90, 50, 96, 150, 300, 150] : [40, 50, 300, 50], C.orange, { w: 2.6 }) + (v === 0 ? E(T(182, 92, "højst 2 °C/min", { c: C.gul })) : ""));
  const bundfald = v => S(akser("partikeldiameter d", "udskillelseshastighed v") + (v === 0 ? kurve(t => [40 + 240 * t, 190 - 150 * t * t], C.groen) + T(150, 100, "v ~ d²", { c: C.gul, b: 1, s: 13 }) : v === 1 ? L([40, 190, 280, 60], C.groen, { w: 2.4 }) + T(130, 100, "v ~ d", { c: C.gul, b: 1, s: 13 }) : kurve(t => [48 + 240 * t, 40 + 135 * (1 - Math.pow(1 - t, 2.2))], C.groen) + T(170, 100, "v ~ 1/d", { c: C.gul, b: 1, s: 13 })));
  function separatorer(v) {
    const ud = (x, y, t) => L([x, y, x, y + 26], C.orange, { pil: 1, n: 5 }) + T(x, y + 40, t, { a: "middle", s: 10, c: C.orange });
    const P = "Purifikator", K = "Klarifikator";
    if (v === 2) return S(T(8, 104, "HFO", { c: C.gul, b: 1 }) + L([38, 100, 64, 100, 64, 50, 98, 50], C.gul, { pil: 1, w: 2.4 }) + L([64, 100, 64, 150, 98, 150], C.gul, { pil: 1, w: 2.4 }) + B(100, 30, 100, 40, P) + B(100, 130, 100, 40, K) + L([200, 50, 250, 50, 250, 100], C.gul, { w: 2.4 }) + L([200, 150, 250, 150, 250, 100, 282, 100], C.gul, { w: 2.4, pil: 1 }) + T(284, 90, "motor", { a: "middle", c: C.gul, b: 1 }));
    const [a, b] = v === 0 ? [P, K] : [K, P];
    return S(T(6, 90, "HFO", { c: C.gul, b: 1 }) + L([6, 100, 42, 100], C.gul, { pil: 1, w: 2.4 }) + B(44, 78, 92, 44, a) + L([136, 100, 168, 100], C.gul, { pil: 1, w: 2.4 }) + B(170, 78, 92, 44, b) + L([262, 100, 312, 100], C.gul, { pil: 1, w: 2.4 }) + T(292, 90, "motor", { a: "middle", c: C.gul, b: 1 }) + ud(90, 122, v === 0 ? "vand og partikler" : "partikler") + ud(216, 122, v === 0 ? "sidste partikler" : "vand og partikler"));
  }
  function turbomaal(v) {
    let u = `<polygon points="70,60 120,80 120,140 70,160" fill="${C.flade}" stroke="${C.blaa}" stroke-width="2"/><polygon points="250,60 200,80 200,140 250,160" fill="${C.flade}" stroke="${C.roed}" stroke-width="2"/>` + L([120, 110, 200, 110], C.linje, { w: 4 }) +
      T(95, 112, "kompr.", { a: "middle", midt: 1, s: 10 }) + T(226, 112, "turbine", { a: "middle", midt: 1, s: 10 }) + L([70, 176, 70, 158], C.blaa, { w: 3 }) + L([10, 176, 70, 176], C.blaa, { w: 3 }) + L([112, 82, 112, 34, 150, 34], C.blaa, { w: 3, pil: 1 }) + L([310, 34, 208, 34, 208, 78], C.roed, { w: 3, pil: 1 }) + L([250, 158, 250, 176, 312, 176], C.roed, { w: 3, pil: 1 }) +
      T(10, 202, "luft ind", { c: C.blaa, s: 10 }) + T(312, 202, "røggas ud", { a: "end", c: C.roed, s: 10 }) + T(118, 24, "til køler", { c: C.blaa, s: 10 }) + T(312, 14, "fra receiver", { a: "end", c: C.roed, s: 10 });
    if (v === 0) u += M(48, 176, "p,T") + M(22, 176, "ṁ") + M(112, 54, "p,T") + M(254, 34, "p,T") + M(280, 34, "ṁ") + M(278, 176, "p,T");
    if (v === 1) u += M(160, 110, "n") + M(112, 54, "p");
    if (v === 2) u += M(48, 176, "p,T") + M(112, 54, "p,T");
    return S(u);
  }
  function kedelmaal(v) {
    let u = R(80, 80, 150, 90, { r: 6, f: C.flade }) + L([200, 80, 200, 16], C.linje, { w: 2 }) + L([228, 80, 228, 16], C.linje, { w: 2 }) + L([214, 60, 214, 22], C.graa, { pil: 1, w: 3 }) + D("M84 126 C104 104 118 116 134 126 C118 138 104 148 84 126Z", C.orange, { f: C.orange, op: .5 }) +
      L([14, 134, 78, 134], C.gul, { w: 3, pil: 1 }) + T(12, 164, "brændolie", { c: C.gul, s: 10 }) + L([14, 112, 78, 112], C.blaa, { w: 3, pil: 1 }) + T(12, 84, "luft", { c: C.blaa, s: 10 }) + L([306, 150, 232, 150], C.blaa, { pil: 1 }) + T(308, 174, "fødevand", { a: "end", c: C.blaa, s: 10 }) + L([232, 100, 306, 100], C.linje, { pil: 1 }) + T(308, 84, "damp", { a: "end", c: C.graa, s: 10 });
    if (v === 0) u += M(30, 134, "ṁ") + M(56, 112, "T") + M(214, 48, "O₂") + M(240, 26, "T");
    if (v === 1) u += M(264, 150, "ṁ") + M(292, 100, "T") + M(264, 100, "p");
    if (v === 2) u += M(30, 134, "ṁ") + M(56, 112, "T") + M(152, 126, "T") + T(152, 152, "i ovnrummet", { a: "middle", c: C.gul, s: 10 });
    return S(u + T(155, 194, "oliefyret kedel", { a: "middle", c: C.graa }));
  }
  function cylinder(v) {
    let u = R(40, 70, 190, 70, { w: 3 }) + R(122, 73, 20, 64, { f: C.svag, c: C.graa }) + R(142, 94, 160, 22, { f: C.flade, c: C.graa });
    const A = (x, y1, y2, c) => L([x, y1, x, y2], c, { w: 5 });
    if (v === 0) u += A(116, 76, 134, C.blaa) + A(148, 76, 90, C.orange) + A(148, 120, 134, C.orange) + T(80, 108, "A₁", { a: "middle", c: C.blaa, b: 1, s: 15 }) + T(182, 88, "A₂", { a: "middle", c: C.orange, b: 1, s: 15 }) + T(80, 164, "A₁ = π/4 · D²", { a: "middle", c: C.blaa }) + T(216, 164, "A₂ = π/4 · (D² − d²)", { a: "middle", c: C.orange });
    if (v === 1) u += A(116, 76, 90, C.blaa) + A(116, 120, 134, C.blaa) + A(148, 76, 134, C.orange) + T(80, 108, "A₁", { a: "middle", c: C.blaa, b: 1, s: 15 }) + T(182, 88, "A₂", { a: "middle", c: C.orange, b: 1, s: 15 }) + T(90, 164, "A₁ = π/4 · (D² − d²)", { a: "middle", c: C.blaa }) + T(236, 164, "A₂ = π/4 · D²", { a: "middle", c: C.orange });
    if (v === 2) u += A(116, 76, 134, C.blaa) + A(148, 76, 134, C.orange) + T(80, 108, "A₁", { a: "middle", c: C.blaa, b: 1, s: 15 }) + T(182, 88, "A₂", { a: "middle", c: C.orange, b: 1, s: 15 }) + T(150, 164, "A₁ = A₂ = π/4 · D²", { a: "middle" });
    return S(u + L([60, 70, 60, 44], C.blaa) + L([212, 70, 212, 44], C.orange) + T(60, 38, "p₁", { a: "middle" }) + T(212, 38, "p₂", { a: "middle" }) + L([256, 58, 296, 58], C.groen, { pil: 1 }) + T(276, 50, "F, v", { a: "middle", c: C.groen }) + T(28, 109, "D", { a: "end", c: C.graa }) + T(308, 109, "d", { c: C.graa }));
  }
  function trykventil(v) {
    const sym = (x, navn, lukket, foelInd) => {
      const y = 104, ya = lukket ? y - 11 : y; let u = R(x, y - 22, 44, 44) + L([x - 34, y, x, y]) + L([x + 44, y, x + 78, y]) + L([x + 4, ya, x + 40, ya], lukket ? C.roed : C.groen, { pil: 1, n: 5, w: 2.2 });
      const px = foelInd ? x - 18 : x + 62; u += L([px, y, px, y - 40, x + 22, y - 40, x + 22, y - 23], C.gul, { d: 1, pil: 1, n: 4 }) + O(px, y, 2.5, { f: C.gul, c: C.gul });
      u += L([x + 22, y + 22, x + 15, y + 27, x + 29, y + 33, x + 15, y + 39, x + 29, y + 45, x + 22, y + 50], C.linje) + T(x + 22, 34, navn, { a: "middle", b: 1 }) + T(x + 22, 176, lukket ? "normalt lukket" : "normalt åben", { a: "middle", c: lukket ? C.roed : C.groen, s: 10 }) + T(x + 22, 192, foelInd ? "føler tilgang" : "føler afgang", { a: "middle", c: C.gul, s: 10 });
      return u;
    };
    const a = v === 0 ? [[1, 1], [0, 0]] : v === 1 ? [[0, 0], [1, 1]] : [[1, 0], [1, 0]];
    return S(sym(58, "Trykbegrænsning", ...a[0]) + sym(218, "Reduktion", ...a[1]) + L([160, 24, 160, 200], C.svag, { w: 1, d: 1 }));
  }
  function midterstilling(v) {
    const x = 110, y = 60, w = 100, h = 90, xa = x + 28, xb = x + 72; const t = (px, py, d) => L([px, py, px, py + d * 16]) + L([px - 8, py + d * 16, px + 8, py + d * 16]);
    let u = R(x, y, w, h, { w: 2.4 }) + [[xa, y, -1, "A"], [xb, y, -1, "B"], [xa, y + h, 1, "P"], [xb, y + h, 1, "T"]].map(([px, py, d, n]) => L([px, py, px, py + d * 24]) + T(px, py + d * 24 + (d < 0 ? -6 : 14), n, { a: "middle", b: 1, s: 13 })).join("");
    if (v === 0) u += t(xa, y, 1) + t(xb, y, 1) + t(xa, y + h, -1) + t(xb, y + h, -1);
    if (v === 1) u += L([xa, y, xa, y + h], C.orange, { w: 2.4 }) + L([xb, y, xb, y + h], C.orange, { w: 2.4 }) + L([xa, y + h / 2, xb, y + h / 2], C.orange, { w: 2.4 });
    if (v === 2) u += L([xa, y, xa, y + h / 2, xb, y + h / 2], C.orange, { w: 2.4 }) + L([xb, y, xb, y + h], C.orange, { w: 2.4 }) + t(xa, y + h, -1);
    return S(u);
  }
  const pumpekurve = v => S(akser("tryk p [bar]", "flow Q [l/min]") + L([40, 60, 296, 60], C.svag, { d: 1, w: 1.2 }) + T(296, 54, "teoretisk flow", { a: "end", s: 10, c: C.graa }) + (v === 0 ? L([40, 60, 290, 82], C.groen, { w: 2.6 }) + E(T(296, 100, "lækage", { a: "end", s: 10, c: C.gul })) : v === 1 ? kurve(t => [40 + 215 * t, 60 + 130 * t * t], C.groen) : L([40, 60, 290, 22], C.groen, { w: 2.6 })));
  function motorD(v) {
    const fald = t => [70 + 215 * t, 190 - 40 / (.28 + t * .9)], stig = t => [50 + 235 * t, 185 - 115 * t], [n, m] = v === 0 ? [fald, stig] : v === 1 ? [stig, fald] : [t => [50 + 235 * t, 185 - 140 * t], stig];
    const maerk = (fn, t, c, dy) => { const [x, y] = fn(1); return T(Math.min(306, x + 6), y + dy, t, { c, b: 1, a: "end", s: 11 }); };
    return S(akser("deplacement D", "ved fast flow og tryk") + kurve(n, C.blaa) + kurve(m, C.orange) + maerk(n, "hastighed n", C.blaa, v === 0 ? 16 : -6) + maerk(m, "moment M", C.orange, v === 1 ? 16 : v === 2 ? 40 : -8));
  }
  function statik(v) {
    const g = C.graa; let u = akser("belastning [kW]", "omdrejninger / frekvens") + L([40, 100, 300, 100], C.svag, { d: 1, w: 1.2 }) + T(300, 94, "net 50 Hz", { a: "end", s: 10, c: g }) + L([40, 70, 290, 130], g, { d: 1 }) + T(294, 142, "før", { a: "end", c: g });
    if (v === 0) u += L([40, 46, 290, 106], C.orange, { w: 2.6 }) + T(120, 48, "efter: hele linjen løftes", { c: C.orange }) + O(165, 100, 4, { f: g, c: g }) + O(265, 100, 4, { f: C.orange, c: C.orange }) + E(L([172, 112, 258, 112], C.gul, { pil: 1 }) + T(215, 126, "mere last", { a: "middle", c: C.gul, s: 10 }));
    if (v === 1) u += L([40, 70, 290, 180], C.orange, { w: 2.6 }) + T(120, 60, "efter: linjen bliver stejlere", { c: C.orange });
    if (v === 2) u += L([40, 70, 290, 70], C.orange, { w: 2.6 }) + T(120, 60, "efter: linjen bliver vandret", { c: C.orange });
    return S(u);
  }
  function middelP(v) {
    const x = P => 40 + P * .13, y = p => 190 - p * 8, pkt = (P, p, a) => L([x(P), 190, x(P), y(p), 40, y(p)], C.svag, { d: 1, w: 1.2 }) + O(x(P), y(p), 4.5, { f: C.orange, c: C.orange }) + T(x(P), 204, P, { a: "middle", s: 9.5, c: C.graa }) + T(36, y(p) + 4, p, { a: "end", s: 10, c: C.graa });
    const [a, b] = [[18, 15], [18, 21.6], [18, 18]][v];
    return S(akser("", "pe [bar]") + T(170, 206, "Pe [kW]", { a: "middle", c: C.graa }) + (v === 0 ? L([40, 190, x(2000), y(20)], C.groen, { w: 2.4 }) : v === 1 ? L([x(1300), y(23.2) > 12 ? y(22.2) : 14, x(2000), y(16.4)], C.groen, { w: 2.4 }) : L([40, y(18), x(2000), y(18)], C.groen, { w: 2.4 })) + pkt(1800, a) + pkt(1500, v === 1 ? 20.5 : b)).replace(">20.5<", ">21,6<");
  }
  const railtryk = v => S(akser("omdrejningstal / last", "indsprøjtningstryk") + (() => {
    const flad = L([40, 60, 290, 60], C.blaa, { w: 2.6 }), stig = kurve(t => [50 + 240 * t, 180 - 112 * Math.pow(t, 1.3)], C.orange);
    if (v === 2) return stig + kurve(t => [50 + 240 * t, 164 - 122 * Math.pow(t, 1.3)], C.blaa) + T(130, 60, "common rail", { c: C.blaa, b: 1 }) + T(286, 120, "mekanisk", { a: "end", c: C.orange, b: 1 });
    return flad + stig + T(60, 50, v === 0 ? "common rail" : "mekanisk", { c: C.blaa, b: 1 }) + T(286, 130, v === 0 ? "mekanisk" : "common rail", { a: "end", c: C.orange, b: 1 });
  })());
  function startluft(v) {
    const x = g => 62 + g * 240 / 360, b = v === 1 ? 50 : 95; let u = "";
    for (let i = 0; i < 5; i++) {
      const y = 28 + i * 30, a = v === 2 ? 0 : i * 72; u += T(8, y + 14, "cyl. " + (i + 1), { c: C.graa }) + R(62, y, 240, 20, { c: C.svag, w: 1 });
      const st = a + b; u += R(x(a), y, x(Math.min(st, 360)) - x(a), 20, { f: C.blaa, op: .55, c: C.blaa }); if (st > 360) u += R(62, y, x(st - 360) - 62, 20, { f: C.blaa, op: .55, c: C.blaa });
    }
    if (v === 1) for (let i = 0; i < 5; i++) u += E(R(x(i * 72 + 50), 22, x(22) - 62, 152, { f: C.roed, op: .15, w: 0 }));
    return S(u + [0, 72, 144, 216, 288, 360].map(g => L([x(g), 180, x(g), 186], C.graa) + T(x(g), 200, g + "°", { a: "middle", s: 10, c: C.graa })).join("") + T(182, 215, "krumtapvinkel, cylindre i tændingsrækkefølge", { a: "middle", s: 10, c: C.graa }) + T(302, 18, "blå = startventil åben", { a: "end", s: 10, c: C.blaa }) + (v === 1 ? E(T(62, 18, "rød = ingen luft", { s: 10, c: C.roed })) : ""));
  }
  function flammepunkt(v) {
    let u = D("M100 70 V160 H210 V70", C.linje, { w: 3 }) + R(102, 108, 106, 50, { f: C.gul, op: .3, w: 0 }) + T(155, 140, "GTL", { a: "middle", b: 1 }) + L([90, 178, 220, 178], C.roed, { w: 4 }) + T(155, 198, "jævn opvarmning", { a: "middle", c: C.roed, s: 10 });
    const lin = (x, y, x2, y2, t) => L([x, y, x2, y2], C.svag, { w: 1 }) + T(x2 + 4, y2 + 4, t, { s: 10 });
    const fl = (x, y) => D(`M${x} ${y} q-7 -9 0 -18 q7 9 0 18Z`, C.orange, { f: C.orange });
    u += L([184, 34, 184, 132], C.roed, { w: 3 }) + lin(186, 44, 232, 44, "termometer");
    if (v !== 1) u += L([94, 68, 216, 68], C.linje, { w: 5 }) + lin(214, 68, 232, 68, "låg") + L([126, 34, 126, 126], C.linje) + L([114, 126, 138, 126], C.linje, { w: 3 }) + T(120, 30, "omrører", { a: "end", s: 10 });
    if (v === 0) u += fl(155, 96) + lin(160, 90, 232, 92, "flamme i dampen");
    if (v === 1) u += fl(140, 62) + T(130, 48, "flamme", { a: "end", s: 10 }) + T(160, 84, "åben kop", { a: "middle", s: 10, c: C.graa });
    if (v === 2) u += fl(155, 128) + lin(160, 120, 232, 116, "flamme nede|i væsken");
    return S(u);
  }
  function sankey(v) {
    // tal fra svaret til 29.6 i procent: [navn, %]
    const post = [[["Røggas", 20.9], ["Cylinder-|køling", 19.7], ["Smøreolie", 8.5], ["Ladeluft", 1.2], ["Stråling|og rest", 13.1]],
      [["Røggas", 10], ["Cylinder-|køling", 8], ["Smøreolie", 6], ["Ladeluft", 5], ["Stråling|og rest", 6]],
      [["Røggas", 1.2], ["Cylinder-|køling", 8.5], ["Smøreolie", 19.7], ["Ladeluft", 20.9], ["Stråling|og rest", 13.1]]][v];
    const sk = 1.05, w = 400, top = 26; let bund = top + 100 * sk, x = 52, u = R(6, top, 46, 100 * sk, { f: C.orange, op: .55, w: 0 });
    post.forEach(([n, p]) => {
      const b = p * sk, r = 8, yb = bund, slut = 156, x2 = x + r + b; bund -= b;
      u += R(x, top, r + b + 31, bund - top, { f: C.orange, op: .55, w: 0 });
      u += `<path d="M${r1(x)} ${r1(yb - b)}A${r1(r + b)} ${r1(r + b)} 0 0 1 ${r1(x2)} ${r1(yb + r)}V${slut}H${r1(x + r)}V${r1(yb + r)}A${r} ${r} 0 0 0 ${r1(x)} ${r1(yb)}Z" fill="${C.blaa}" fill-opacity=".6"/>`;
      u += `<polygon points="${r1(x + r - 4)},${slut} ${r1(x2 + 4)},${slut} ${r1((x + r + x2) / 2)},${slut + 9 + b * .3}" fill="${C.blaa}"/>`;
      u += T((x + r + x2) / 2, 186, n + "|" + String(Math.round(p)) + " %", { a: "middle", s: 10 });
      x = x2 + 31;
    });
    const el = 100 - post.reduce((s, p) => s + p[1], 0), h = el * sk;
    u += R(x, top, 362 - x, h, { f: C.orange, op: .55, w: 0 }) + `<polygon points="362,${top - 6} 362,${r1(top + h + 6)} 388,${r1(top + h / 2)}" fill="${C.orange}"/>` + T(342, top + h / 2, "El|" + Math.round(el) + " %", { a: "middle", midt: 1, b: 1 }) + T(8, top - 8, "Brændstof 100 %", { b: 1 });
    return S(u, w, 224);
  }

  /* ---------- modellerne ----------
     nr: underspørgsmål · tegn: opgaven, mens man selv tegner · spm: spørgsmålet ved de tre valg
     v: [rigtig, forkert, forkert] som [tegning, forklaring] · navne: true = øvelsen "Sæt navne på" bagefter */
  const m = (nr, tegn, spm, r, f1, f2, o) => ({ id: nr + (o && o.x || ""), nr, tegn, spm, v: [r, f1, f2], navne: !!(o && o.navne) });
  const LUFT = ["Luftfilter", "Kompressor", "Ladeluft-|køler", "Vand-|udskiller", "Skylleluft-|receiver", "Cylinder", "Udstøds-|receiver", "Turbine"];
  const byt = (a, i, j) => { a = a.slice(); [a[i], a[j]] = [a[j], a[i]]; return a; };

  const MODELLER = [
    m("1.3", "Tegn, hvordan den termiske virkningsgrad afhænger af kompressionsforholdet ε.", "Hvilken kurve viser den termiske virkningsgrad ved stigende kompressionsforhold?",
      [etaEps(0), "Af η = 1 − 1/ε^(κ−1) følger, at virkningsgraden stiger med ε. Kurven flader ud, så gevinsten bliver mindre og mindre."],
      [etaEps(1), "Virkningsgraden falder ikke. Et højere kompressionsforhold giver højere temperatur før forbrændingen og en længere ekspansion."],
      [etaEps(2), "Virkningsgraden er ikke uafhængig af ε. Det er netop derfor, en dieselmotor har et højt kompressionsforhold."]),
    m("1.5", "Tegn en cylinder med OD og ND, og vis slagvolumen og kompressionsvolumen.", "Hvilken tegning viser volumenerne rigtigt?",
      [volumen(0), "Kompressionsvolumen Vc er rummet over stemplet i OD. Slagvolumen Vs er rummet mellem OD og ND. Cylindervolumen er Vs + Vc = 1,1 m³."],
      [volumen(1), "Navnene er byttet om. Vc er det lille rum, der er tilbage over stemplet i OD."],
      [volumen(2), "Her er kompressionsrummet talt med i Vs. Slagvolumen går kun fra OD til ND."]),
    m("2.6", "Tegn trykforløbet omkring OD for et brændstof med højt og et med lavt cetantal.", "Hvilket diagram viser betydningen af cetantallet?",
      [cetan(0), "Højt cetantal giver kort tændingsforsinkelse og jævn trykstigning. Lavt cetantal giver lang forsinkelse, så meget brændstof brænder på én gang, og trykket stiger hårdt."],
      [cetan(1), "Kurverne er byttet om. Det er det lave cetantal, der giver lang tændingsforsinkelse og hård trykstigning."],
      [cetan(2), "Cetantallet er netop et mål for tændvilligheden, så tændingsforsinkelsen kan ikke være ens."]),
    m("3.4", "Tegn 1 m³ HFO og det rumfang flydende metan, der har samme energi.", "Hvilken tegning passer med beregningen?",
      [rumfang(0), "V = 980 · 42 / (425 · 50) = 1,94 m³. Metan har mere energi pr. kg, men vejer under halvt så meget pr. m³."],
      [rumfang(1), "Brøken er vendt om. Metan har mindre energi pr. m³, så rumfanget skal være større end 1 m³."],
      [rumfang(2), "Her er kun massefylden brugt (980/425 = 2,31). Brændværdien pr. kg skal også med."]),
    m("3.5", "Tegn øvre og nedre brændværdi som to søjler, og vis forskellen.", "Hvilke søjler er rigtige?",
      [braendvaerdi(0), "Øvre brændværdi er nedre brændværdi plus den varme, der frigives, når vanddampen i røggassen kondenserer."],
      [braendvaerdi(1), "Navnene er byttet om. Kondensationsvarmen hører til den øvre brændværdi."],
      [braendvaerdi(2), "De to er ikke ens, når brændstoffet indeholder brint. Metan har ca. 25 % brint, og der er forskellen omkring 11 %."]),
    m("4.4", "Tegn oliens hastighed mellem en stillestående flade og en flade, der bevæger sig.", "Hvilket hastighedsprofil hører til τ = η · dv/dy?",
      [forskydning(0), "Olien hæfter til begge flader. Hastigheden er 0 ved den stillestående flade og v ved den bevægede, og hældningen dv/dy ganget med η giver forskydningsspændingen."],
      [forskydning(1), "Er hastigheden ens i hele laget, er dv/dy = 0, og så ville der ikke være nogen modstand."],
      [forskydning(2), "Profilet vender forkert. Olien følger med den flade, der bevæger sig, og står stille ved den anden."]),
    m("5.3", "Tegn iltindholdet i røggassen som funktion af luftoverskuddet λ.", "Hvilken kurve passer med λ ≈ 21 / (21 − O₂)?",
      [ilt(0), "Ved λ = 1 er al ilten brugt, så O₂ er 0 %. Med mere luft stiger O₂ og nærmer sig 21 %, som er ren luft."],
      [ilt(1), "Den falder den forkerte vej. Mere luft giver mere ubrugt ilt i røggassen, ikke mindre."],
      [ilt(2), "Iltindholdet kan ikke komme over 21 %, og sammenhængen er ikke en ret linje. Ved λ = 2 er O₂ ca. 10,5 %."]),
    m("6.3", "Tegn en krydshovedmotor fra stempel til krumtap, og sæt navne på.", "Hvilken tegning viser en krydshovedmotor?",
      [krydshoved(0), "Stempel, stempelstang, krydshoved, plejlstang, krumtap. Stempelstangen går kun lodret, og glideskoene optager sidekræfterne."],
      [krydshoved(1), "Det er en trunkmotor. Plejlstangen sidder direkte i stemplet, og sidekræfterne optages af stempelskørtet mod foringen."],
      [krydshoved(2), "Stængerne er byttet om. Stempelstangen sidder mellem stempel og krydshoved og må ikke svinge, for den går gennem pakdåsen."], { navne: true }),
    m("6.4", "Tegn trækket mellem krumtap og kamaksel på en firetaktsmotor.", "Hvilken udveksling er rigtig ved 350 o/min på krumtappen?",
      [kamhjul(0), "En firetaktsproces tager to omdrejninger, og hver ventil skal kun åbne én gang. Kamakslen kører derfor med halv hastighed: 175 o/min."],
      [kamhjul(1), "Samme hastighed passer til en totaktsmotor, hvor der er én proces pr. omdrejning."],
      [kamhjul(2), "Udvekslingen vender forkert. Det store hjul skal sidde på kamakslen, så den kører langsommere."]),
    m("7.2", "Tegn et ventildiagram (cirkeldiagram) for en totakts dieselmotor med udstødsventil og skylleporte.", "Hvilket ventildiagram er rigtigt?",
      [ventildiagram(0), "Udstødsventilen åbner ca. 110–120° efter OD, før skylleportene, så trykket falder først (blowdown). Den lukker ca. 250–270°, efter portene er lukket."],
      [ventildiagram(1), "Åbner skylleportene før udstødsventilen, er cylindertrykket stadig højt, og røggassen blæser ned i skylleluftreceiveren."],
      [ventildiagram(2), "Ventilen kan ikke være åben omkring OD. Så er der intet kompressionstryk, og forbrændingen ville gå ud i udstødningen."]),
    m("7.5", "Tegn luftens vej gennem motoren fra filter til turbine som en blokskitse.", "Hvilken rækkefølge er rigtig?",
      [kaede(LUFT), "Luften varmes op i kompressoren og køles derefter. Først når den er kølet, dannes kondensatet, som vandudskilleren fjerner før receiveren."],
      [kaede(byt(LUFT, 1, 2)), "Køleren skal sidde efter kompressoren. Det er kompressionen, der varmer luften op til ca. 150–220 °C."],
      [kaede(byt(LUFT, 2, 3)), "Vandudskilleren skal sidde efter køleren. Før køleren er luften varm, og vandet er stadig damp."], { navne: true }),
    m("8.3", "Tegn et pV-diagram, og vis det indicerede middeltryk pi.", "Hvilket rektangel viser det indicerede middeltryk?",
      [middeltryk(0), "Rektanglet har samme areal som diagrammet og går over hele slagvolumenet. Højden er det konstante tryk, der ville give samme arbejde."],
      [middeltryk(1), "Det er maksimaltrykket. Så ville arealet, og dermed arbejdet, blive alt for stort."],
      [middeltryk(2), "Middeltrykket skal virke over hele slaget. Her er arealet kun det halve af diagrammets."]),
    m("8.4", "Tegn arbejdsslagene for en totakts- og en firetaktsmotor over to omdrejninger.", "Hvilken tegning forklarer, hvorfor firetaktsformlen bruger n/2?",
      [arbejdsslag(0), "Totaktsmotoren har et arbejdsslag pr. omdrejning. Firetaktsmotoren har kun ét for hver anden omdrejning, og derfor bruges n/2."],
      [arbejdsslag(1), "Rækkerne er byttet om. Det er totaktsmotoren, der har et arbejdsslag i hver omdrejning."],
      [arbejdsslag(2), "Var de ens, skulle de to formler også være ens."]),
    m("9.2", "Tegn de to effekter som søjler, der indgår i belastningsgraden.", "Hvilke to effekter skal sammenlignes?",
      [belastning(0), "Belastningsgraden er den aktuelle bremseeffekt Pe i forhold til MCR, den største effekt motoren må levere vedvarende."],
      [belastning(1), "Pe / P_fuel er den økonomiske (totale) virkningsgrad ηø, ikke belastningsgraden."],
      [belastning(2), "Pe / Pi er den mekaniske virkningsgrad ηm, ikke belastningsgraden."]),
    m("10.3", "Tegn Seiliger-processen før og efter, at skylletrykket er øget med 10 %.", "Hvilket diagram viser 10 % højere skylletryk (alt andet fastholdt)?",
      [skylletryk(0), "Trykket i alle punkter 1–5 stiger 10 %, mens volumener og temperaturer er uændrede. Arealet, og dermed arbejdet, bliver 10 % større."],
      [skylletryk(1), "Her stiger kun toptrykket. Skylletrykket er trykket i punkt 1, så hele kurven følger med op."],
      [skylletryk(2), "Volumenerne ændrer sig ikke. Slagvolumen og kompressionsrum ligger fast i motorens mål."]),
    m("10.7", "Tegn motoren som en kasse med de energistrømme, der går ind og ud.", "Hvilken skitse passer med ηt = W₀ / Q₁?",
      [varmemaskine(0), "Den tilførte varme Q₁ bliver til arbejde W₀ og bortført varme Q₂. Virkningsgraden er W₀ / Q₁ = (Q₁ − Q₂) / Q₁."],
      [varmemaskine(1), "En varmekraftmaskine kan ikke lave al varme om til arbejde. Der skal altid bortføres varme ved lavere temperatur."],
      [varmemaskine(2), "Pilene vender forkert. Det er en kølemaskine eller varmepumpe, som bruger arbejde til at flytte varme."]),
    m("11.4", "Tegn pV-diagrammet ved fuldlast og ved dellast i samme figur.", "Hvilken figur viser fuldlast og dellast rigtigt?",
      [dellast(0), "Ved dellast er ladetryk, kompressionstryk og maksimaltryk lavere, og indsprøjtningen er kortere. Arealet og pi bliver mindre."],
      [dellast(1), "Navnene er byttet om. Det store areal hører til fuldlast, hvor der brændes mest brændstof."],
      [dellast(2), "Ved dellast flytter diagrammet sig ikke sidelæns. Volumenerne er faste, og det er trykket og arealet, der ændrer sig."]),
    m("12.3", "Tegn en kølekreds, og sæt de målere på, der skal bruges til at beregne kølevarmen.", "Hvilke målinger skal bruges i Φ = ṁ · c · Δt?",
      [koelemaaling(0), "Flowet giver ṁ, og temperaturen før og efter giver Δt. Varmefylden c slås op (ca. 4,18 kJ/(kg·K) for vand)."],
      [koelemaaling(1), "Trykfaldet fortæller om modstanden i kredsen, ikke om den varme, vandet optager."],
      [koelemaaling(2), "Der mangler en temperatur. Uden tilgangstemperaturen kan Δt ikke beregnes."]),
    m("13.2", "Tegn den mekaniske virkningsgrad som funktion af motorens last.", "Hvilken kurve viser den mekaniske virkningsgrad?",
      [etaM(0), "De mekaniske tab er næsten konstante. Ved lav last udgør de en stor del af Pi, så ηm falder. Ved fuld last er ηm typisk 0,90–0,95."],
      [etaM(1), "Det er omvendt. Tabene er næsten de samme, så de fylder mindst, når effekten er stor."],
      [etaM(2), "Virkningsgraden var kun konstant, hvis tabene voksede i takt med effekten. De er næsten konstante."]),
    m("13.4", "Tegn smøreoliekøleren med trevejsventil, så tilgangstemperaturen kan holdes på 45 °C.", "Hvilken kobling holder olietemperaturen konstant?",
      [oliekoeler(0), "Trevejsventilen blander kølet olie med olie, der er gået uden om køleren, og holder tilgangen til motoren på ca. 45 °C."],
      [oliekoeler(1), "Her går omløbet uden om motoren. Så mangler motoren olie, når ventilen åbner."],
      [oliekoeler(2), "Al olien går gennem køleren hele tiden. Så svinger temperaturen med last og kølevand."]),
    m("14.2", "Tegn viskositetsreguleringen med forvarmer, viskosimeter, regulator og dampventil.", "Hvilken reguleringssløjfe er rigtig?",
      [viskositet(0), "Viskosimeteret måler efter forvarmeren. Regulatoren styrer dampventilen, så olien får den rigtige viskositet lige før brændstofpumperne."],
      [viskositet(1), "Viskosimeteret sidder før forvarmeren. Så måler det ikke resultatet af reguleringen, og sløjfen er ikke lukket."],
      [viskositet(2), "Pumpens flow ændrer ikke viskositeten. Det gør temperaturen, og den styres med dampen."]),
    m("14.3", "Tegn brændstoftemperaturen over tid, når der skiftes fra HFO til dieselolie.", "Hvilket temperaturforløb er rigtigt ved skift fra HFO til DO?",
      [skift(0), "Dampen lukkes gradvist, så temperaturen højst ændres ca. 2 °C i minuttet. Det beskytter pumperne mod termisk chok."],
      [skift(1), "Et brat fald giver termisk chok, og pumpestemplerne kan sætte sig fast."],
      [skift(2), "Dieselolie ved 120 °C bliver alt for tynd. Det giver lækage, dårlig smøring og risiko for fastbrænding."]),
    m("15.5", "Tegn cylinderoliens vej fra lagertank til cylinder.", "Hvilken skitse viser cylinderoliesystemet?",
      [kaede(["Lagertank", "Transfer-|pumpe", "Filter", "Dagtank", "Lubrikatorer", "Cylindre"], { dy: 84, ekstra: E(T(52, 196, "olien forbruges", { a: "middle", c: C.orange, s: 10 })) }), "Cylinderolien løber fra lagertanken til dagtanken og doseres af lubrikatorerne. Den forbruges i cylinderen og kommer ikke retur."],
      [kaede(["Lagertank", "Transfer-|pumpe", "Filter", "Dagtank", "Lubrikatorer", "Cylindre"], { dy: 74, y0: 22, retur: [5, 0, "retur"], returVej: (p, q, w, h) => [p[0] + w / 2, p[1] + h, p[0] + w / 2, p[1] + h + 22, 2, p[1] + h + 22, 2, q[1] + h / 2, 7, q[1] + h / 2], returTekst: [80, 170] }), "Der er ingen returledning. Cylinderolien er forbrugsolie (total loss) og bliver snavset af forbrændingsrester."],
      [kaede(["Bundtank", "Smøreolie-|pumpe", "Køler", "Filter", "Cylindre"], { dy: 74, y0: 22, retur: [4, 0, "retur"], returVej: (p, q, w, h) => [p[0] + w / 2, p[1] + h, p[0] + w / 2, p[1] + h + 22, 2, p[1] + h + 22, 2, q[1] + h / 2, 7, q[1] + h / 2], returTekst: [100, 170] }), "Det ligner systemoliens kredsløb med bundtank og køler. Cylinderolien er et adskilt system."], { navne: true }),
    m("16.2", "Tegn, hvordan udskillelseshastigheden afhænger af partiklens størrelse.", "Hvilken kurve følger af v = d² · (ρp − ρolie) · ω² · r / (18 · η)?",
      [bundfald(0), "Diameteren indgår i anden potens. Dobbelt så stor en partikel udskilles fire gange så hurtigt, og derfor er små partikler svære at fjerne."],
      [bundfald(1), "Sammenhængen er ikke lineær. Diameteren står i anden potens i formlen."],
      [bundfald(2), "Det er omvendt. Store partikler udskilles hurtigst."]),
    m("16.3", "Tegn to separatorer koblet i serie til rensning af HFO.", "Hvilken opstilling er serie-drift til HFO?",
      [separatorer(0), "Purifikatoren fjerner først vand og størstedelen af partiklerne. Klarifikatoren efterrenser for de sidste partikler."],
      [separatorer(1), "Rækkefølgen er byttet om. Klarifikatoren er ikke lavet til at lede vand væk løbende, så vandet skal fjernes først."],
      [separatorer(2), "Det er parallel-drift. Den bruges for at få større kapacitet og lavere flow, ikke for efterrensning."]),
    m("17.7", "Tegn, hvordan søvand, LT-kreds og HT-kreds hænger sammen.", "Hvilken opdeling er rigtig?",
      [kaede(["Søvand", "Central|ferskvandskøler", "LT-kreds ca. 36 °C|smøreolie, ladeluft", "HT-kreds ca. 80 °C|cylindre"], { kol: 2, w: 126, h: 48, dy: 96 }), "Kun den centrale køler har søvand. LT-kredsen køler smøreolie og ladeluft, og HT-kredsen holder cylindrene varme, så man undgår termisk chok og koldkorrosion."],
      [kaede(["Søvand", "Central|ferskvandskøler", "LT-kreds ca. 36 °C|cylindre", "HT-kreds ca. 80 °C|smøreolie, ladeluft"], { kol: 2, w: 126, h: 48, dy: 96 }), "Kredsene er byttet om. 80 °C vand kan ikke køle smøreolie til 45 °C, og 36 °C på foringerne giver koldkorrosion."],
      [kaede(["Søvand", "Cylindre", "Smøreoliekøler", "Ladeluftkøler"], { kol: 2, w: 126, h: 48, dy: 96 }), "Søvand direkte i motoren giver korrosion og belægninger. Derfor bruges der ferskvand i motoren."], { navne: true }),
    m("18.4", "Tegn en turbolader, og sæt de målere på, der skal bruges til effekter og virkningsgrader.", "Hvilke målepunkter er nok til at beregne både kompressor og turbine?",
      [turbomaal(0), "Tryk og temperatur før og efter både kompressor og turbine samt masseflow af luft og røggas giver effekterne og virkningsgraderne."],
      [turbomaal(1), "Omdrejningstal og ladetryk bruges til at følge driften, men uden temperaturer og masseflow kan effekten ikke beregnes."],
      [turbomaal(2), "Her er kun kompressoren målt, og masseflowet mangler. Turbinens effekt og virkningsgrad kan ikke findes."]),
    m("19.3", "Tegn EGR-gassens vej fra udstødningen tilbage til ladeluften.", "Hvilken skitse viser EGR?",
      [kaede(["Udstøds-|receiver", "Scrubber", "Køler", "Vand-|udskiller", "EGR-blæser", "Skylleluft-|receiver"], { dy: 84 }), "Gassen tages før turbinen, vaskes, køles, afvandes og blæses ind i ladeluften. Mindre ilt og højere varmekapacitet sænker flammetemperaturen og dermed NOx."],
      [kaede(["Udstøds-|receiver", "EGR-blæser", "Skylleluft-|receiver"], { kol: 3 }), "Gassen skal vaskes og køles først. Ellers kommer sod, svovlsyre og varme ind i ladeluften."],
      [kaede(["Udstøds-|receiver", "NH₃-|indsprøjtning", "Katalysator", "Skorsten"], { kol: 2, w: 110, dy: 84 }), "Det er SCR. Her fjernes NOx fra røggassen med ammoniak i en katalysator, og intet ledes tilbage til motoren."], { navne: true }),
    m("20.2", "Tegn en oliefyret kedel, og sæt de målere på, der skal bruges til røggastabet.", "Hvilke målinger skal bruges til røggastabet?",
      [kedelmaal(0), "Brændstofflow og O₂ giver røggasmængden. Røggastemperaturen i skorstenen og lufttemperaturen giver temperaturforskellen."],
      [kedelmaal(1), "Det er målinger på vand- og dampsiden. De viser den nyttige effekt, ikke tabet i røggassen."],
      [kedelmaal(2), "Temperaturen skal måles efter kedlen, hvor gassen forlader anlægget. O₂ mangler også, så røggasmængden ikke kan findes."]),
    m("21.5", "Tegn en dobbeltvirkende cylinder, og vis arealerne A₁ og A₂.", "Hvilken tegning har de rigtige arealer?",
      [cylinder(0), "På stempelsiden virker trykket på hele stemplet. På stangsiden går stangens areal fra, så A₂ er et ringareal."],
      [cylinder(1), "Arealerne er byttet om. Stangen sidder på A₂-siden, så det er dér, arealet er mindst."],
      [cylinder(2), "Arealerne er ikke ens, når stangen kun går ud i den ene side. Derfor er kraft og hastighed forskellige frem og tilbage."]),
    m("22.2", "Tegn symbolerne for en trykbegrænsningsventil og en reduktionsventil i hvilestilling.", "Hvilke symboler er rigtige?",
      [trykventil(0), "Begrænsningsventilen er normalt lukket og føler tilgangstrykket. Reduktionsventilen er normalt åben og føler afgangstrykket."],
      [trykventil(1), "De to symboler er byttet om. En begrænsningsventil, der står åben, ville sende al olien til tank."],
      [trykventil(2), "Begge er tegnet lukkede og føler afgangen. Begrænsningsventilen skal føle tilgangen, og reduktionsventilen skal være åben."]),
    m("22.4", "Tegn en midterstilling, der holder lasten og lukker alle porte.", "Hvilken midterstilling holder lasten med alle porte lukket?",
      [midterstilling(0), "Alle fire porte er spærret. Olien kan hverken løbe til eller fra cylinderen, så lasten holdes."],
      [midterstilling(1), "Det er en åben midterstilling. Pumpen er trykløs, og cylinderen kan bevæge sig frit."],
      [midterstilling(2), "Det er en flydende midterstilling. A og B er forbundet til tank, så lasten kan flytte cylinderen."]),
    m("23.1", "Tegn flow som funktion af tryk for en fortrængningspumpe.", "Hvilken karakteristik hører til en fortrængningspumpe?",
      [pumpekurve(0), "Pumpen flytter et fast volumen pr. omdrejning. Flowet falder kun lidt med trykket på grund af lækage."],
      [pumpekurve(1), "Det ligner en centrifugalpumpe. En fortrængningspumpe bliver ved med at levere, og derfor skal der være en sikkerhedsventil."],
      [pumpekurve(2), "Flowet kan ikke stige med trykket. Lækagen vokser, så det falder lidt."]),
    m("24.2", "Tegn motorens hastighed og moment, når deplacementet ændres ved fast flow og tryk.", "Hvilket diagram er rigtigt?",
      [motorD(0), "n = Q · ηv / D, så hastigheden falder, når deplacementet øges. M = Δp · D / (2π) · ηhm, så momentet stiger."],
      [motorD(1), "Kurverne er byttet om. Lille deplacement giver høj hastighed og lavt moment."],
      [motorD(2), "Begge kan ikke stige. Effekten ind er den samme, så mere moment koster hastighed."]),
    m("25.2", "Tegn statik-linjen, og vis, hvad der sker, når du vil flytte mere last over på generatoren.", "Hvad sker der med linjen, når omdrejningsindstillingen øges?",
      [statik(0), "Fjederspændingen forskyder hele linjen parallelt. Nettet holder frekvensen, så skæringspunktet flytter sig til højere last."],
      [statik(1), "Hældningen er selve statikken. Den ændres ikke, når man flytter last med omdrejningsindstillingen."],
      [statik(2), "En vandret linje er isokron regulering (0 % statik). Så er der ingen fast lastfordeling mellem parallelle generatorer."]),
    m("25.3", "Tegn det effektive middeltryk som funktion af effekten ved fast omdrejningstal.", "Hvilken graf passer til faldet fra 1800 til 1500 kW?",
      [middelP(0), "Nettet holder omdrejningstallet fast, så pe er proportional med Pe: 18 · 1500 / 1800 = 15 bar."],
      [middelP(1), "Forholdet er vendt om (18 · 1800 / 1500 = 21,6). Mindre effekt ved samme omdrejningstal kræver mindre tryk."],
      [middelP(2), "Omdrejningstallet er konstant, ikke middeltrykket. Når effekten falder, må middeltrykket falde."]),
    m("26.4", "Tegn indsprøjtningstrykket som funktion af omdrejningstallet for de to systemer.", "Hvilken graf viser forskellen på common rail og mekanisk indsprøjtning?",
      [railtryk(0), "Railtrykket reguleres frit og er uafhængigt af omdrejningstallet. Den mekaniske pumpe drives af knasten, så trykket følger omdrejningstal og last."],
      [railtryk(1), "Navnene er byttet om. Det er common rail, der kan holde trykket oppe ved lav last."],
      [railtryk(2), "Her afhænger begge af omdrejningstallet. Fordelen ved common rail er netop, at trykket ikke gør det."]),
    m("27.7", "Tegn, hvornår startventilerne er åbne på en 5-cylindret totaktsmotor.", "Hvilket diagram gør, at motoren kan starte fra enhver stilling?",
      [startluft(0), "Der er 360/5 = 72° mellem cylindrene. Hver ventil er åben i mere end 72°, så der altid er mindst én cylinder, der får luft."],
      [startluft(1), "Åbningen er kortere end 72°. Står motoren i et af de røde felter, får ingen cylinder luft, og den kan ikke starte."],
      [startluft(2), "Åbner alle på én gang, modarbejder cylindrene hinanden. Startluftfordeleren giver luft i tændingsrækkefølgen."]),
    m("28.2", "Tegn et snit gennem Pensky-Martens-apparatet, og sæt navne på.", "Hvilken tegning viser Pensky-Martens metoden?",
      [flammepunkt(0), "Koppen er lukket, prøven omrøres og opvarmes jævnt, og flammen føres kort ned i dampen over væsken."],
      [flammepunkt(1), "Det er en åben kop. Dampene slipper væk, så metoden giver et andet og højere flammepunkt."],
      [flammepunkt(2), "Flammen skal ned i dampen, ikke i væsken. Det er dampene, der skal antændes."]),
    m("29.6", "Skitser et Sankey-diagram for hjælpemotoren med bredder, der passer til effekterne.", "Hvilket Sankey-diagram passer til hjælpemotoren?",
      [sankey(0), "El 37 %, røggas 21 %, cylinderkøling 20 %, smøreolie 9 %, ladeluft 1 % og stråling og rest 13 %. Bredderne svarer til effekterne og giver tilsammen 100 %."],
      [sankey(1), "65 % el er ikke realistisk. Motoren får 750 kW og leverer 275 kW, altså ca. 37 %."],
      [sankey(2), "Røggas og ladeluft er byttet om, og det samme er cylinderkøling og smøreolie. Røggassen er det største tab."]),
    m("30.4", "Tegn brændstofkredsen, og vis, hvor det overskydende brændstof løber hen.", "Hvilken kreds er rigtig?",
      [kaede(["Servicetank", "Føde-|pumpe", "Blande- og|udluftnings-|tank", "Cirkulations-|pumpe", "Forvarmer", "Brændstof-|pumper"], { dy: 84, h: 44, retur: [5, 2, "retur"], returVej: (p, q, w, h) => [p[0] + w / 2, p[1] + h, p[0] + w / 2, p[1] + h + 12, 318, p[1] + h + 12, 318, q[1] + h / 2, q[0] + w + 1, q[1] + h / 2], returTekst: [180, 212] }), "Pumperne får altid et overskud. Resten går retur til blande- og udluftningstanken, så trykket er stabilt, olien holdes varm, og gas kan slippe væk."],
      [kaede(["Servicetank", "Føde-|pumpe", "Blande- og|udluftnings-|tank", "Cirkulations-|pumpe", "Forvarmer", "Brændstof-|pumper"], { dy: 84, h: 44, y0: 14, ekstra: L([52, 142, 52, 172], C.orange, { d: 1, pil: 1, n: 5 }) + B(8, 174, 88, 30, "Sludgetank") }), "Overskuddet er rent brændstof og skal genbruges. Til sludgetanken går kun slam og snavset lækolie."],
      [kaede(["Servicetank", "Føde-|pumpe", "Forvarmer", "Brændstof-|pumper"], { kol: 2, w: 110, dy: 84, ekstra: E(T(63, 200, "ingen retur", { a: "middle", c: C.graa, s: 10 })) }), "Uden retur står olien stille ved stop og lav last. HFO bliver kold og tyk, og luft kan ikke komme væk."], { navne: true }),
  ];

  /* ---------- oplæggets figurer (klippet ud af noter/kilde/figurer_forb.py) ----------
     FIG: id -> [billedtekst]. SPMFIG: underspørgsmål -> figurer. */
  const FIG = {
    "1a": "Figur 1: firetakt", "1b": "Figur 2: totakt med længdeskylning", "1c": "Figur 2: pV-diagram", "1d": "Figur 3: pV-diagram",
    "2a": "Specifikation for residualbrændstoffer", "2b": "Viskositet og temperatur",
    "3a": "Figur 1: A, B og C", "3b": "Massefylde og brændværdi",
    "4a": "Smørefaser", "4b": "Friktionskoefficient", "4c": "Akslens stilling i lejet og friktion",
    "5a": "Blanding i Otto og Diesel", "5b": "Figur 2: dannelse af udstødningsgas",
    "6a": "Fig. 2.2.1: firetaktsmotor", "6b": "Fig. 2.6.4: stempelringe", "6c": "Fig. 2.7.4 og 2.7.5", "6d": "Snit af cylinder med ventildrev",
    "7a": "K98MC", "9a": "Figur 1: dieselmotoren", "9b": "Figur 2: simulatormotoren", "10a": "Seiliger-processen", "10b": "Udtrykket i opgaven",
    "11a": "Figur 1: indikatordiagram", "11b": "Figur 2: med forsat diagram", "12a": "Energifordeling, venstre figur", "12b": "Energifordeling, højre figur",
    "13a": "Stempel og stempelstang, L60MC", "13b": "Plejlstang og krydshoved, 60MC", "13c": "Simulator: cylinder 3", "14a": "Simulator: Fuel Oil System",
    "15a": "Figur 4: smøreoliens vej i en krydshovedmotor", "15b": "Figur 3: cylinderoliedosering", "15c": "Simulator: smøreoliesystemet",
    "16a": "Figur 1: separation mellem to tallerkener", "16b": "Figur 2", "16c": "Figur 3", "16d": "Figur 4: HFO-separator", "17a": "Figur 5: kølevandssystemet",
    "18a": "Figur 1: luft og røggas", "18b": "Figur 2: bypass og wastegate", "18c": "Figur 3: luftens fugtighed", "19a": "Figur 1: SCR-anlæg", "19b": "Figur 8.9: scrubber",
    "20a": "Figur 1: dampanlæg", "20b": "Figur 2: udstødskedel", "21a": "Figur 1: simpelt hydraulikanlæg", "21b": "Figur 2: retningsventil", "21c": "Figur 3: hydraulisk cylinder",
    "22a": "Fig. 6.7", "22b": "Fig. 7.6: 3-vejs mængderegulering", "22c": "Figur 2a, 2b og 2c", "23a": "Fig. 9.16: vingepumpe", "23b": "Fig. 9.17: datablad", "23c": "Figur 3: load sensing", "23d": "Figur 4: effekt",
    "24a": "Figur 1: motor med skrå akse", "24b": "Figur 2: flow og tryk", "24c": "Figur 3: muslingediagram", "25a": "Figur 1: niveauregulering", "25b": "Figur 2: hydraulisk regulator", "25c": "Figur 3: statik",
    "26a": "Fig. 1: MAN 32/44CR", "26b": "Fig. 2: common rail-systemet", "27a": "Figur 6: startluftsystemet", "27b": "Figur 7: manøvresystemet",
    "28a": "Figur 8: Pensky-Martens", "28b": "Figur 9: operationspanel", "28c": "Figur 10: HT- og LT-kreds", "29a": "Simulator: hjælpemotor (stoppet)", "29b": "Simulator: hjælpemotor i drift (side 42)",
    "30a": "Figur 13: stemplets stillinger", "30b": "Figur 12: brændstofpumpe", "30c": "Figur 11: pumpe med VIT", "30d": "Figur 4: brændstofventil",
  };
  const SPMFIG = {
    "1.1": "1a 1b", "1.2": "1a 1b", "1.3": "1c 1d", "2.4": "2a", "2.5": "2b", "3.1": "3a", "3.2": "3a", "3.3": "3b", "3.4": "3b", "4.1": "4a 4b 4c", "5.1": "5b", "5.3": "5a 5b",
    "6.1": "6a 6d", "6.2": "6b", "6.3": "6a 6c", "7.1": "7a", "7.2": "7a", "7.3": "7a", "9.3": "9a", "9.4": "9b", "9.5": "9b",
    "10.1": "10a", "10.2": "10a", "10.3": "10a", "10.4": "10a", "10.5": "10a", "10.6": "10b 10a", "11.1": "11a 11b", "11.3": "11b", "11.4": "11a 11b", "11.5": "11a", "12.4": "12a 12b",
    "13.5": "13a 13b", "13.6": "13c", "14.1": "14a", "14.2": "14a", "14.3": "14a", "15.2": "15a", "15.3": "15b", "15.4": "15c", "15.5": "15c", "15.6": "15c",
    "16.1": "16a", "16.2": "16a", "16.3": "16b 16c", "16.5": "16d", "17.1": "17a", "17.2": "17a", "17.3": "17a", "17.4": "17a", "17.5": "17a", "17.6": "17a", "17.7": "17a",
    "18.1": "18a", "18.2": "18b", "18.5": "18c", "19.3": "19a", "19.6": "19b", "20.1": "20a", "20.4": "20b", "20.5": "20b 20a", "21.1": "21a", "21.2": "21b", "21.3": "21a", "21.4": "21c", "21.5": "21c",
    "22.1": "22a", "22.2": "22c", "22.3": "22b", "22.4": "22a 22b", "23.1": "23a", "23.2": "23b", "23.3": "23b", "23.4": "23c 23d", "24.1": "24a", "24.2": "24a", "24.3": "24b", "24.4": "24c", "24.5": "24c", "24.6": "24c",
    "25.1": "25a 25b", "25.2": "25c", "26.1": "26a 26b", "26.3": "26b 26a", "27.1": "27a", "27.2": "27a", "27.3": "27a", "27.4": "27a", "27.5": "27b", "27.6": "27b", "27.7": "27b", "27.8": "27b 27a",
    "28.2": "28a", "28.3": "28b", "28.4": "28c", "28.5": "28b", "29.1": "29b 29a", "29.2": "29b 29a", "29.3": "29b 29a", "29.4": "29b 29a", "29.5": "29b", "29.6": "29b", "29.7": "29b",
    "30.1": "30b 30a", "30.2": "30c", "30.3": "30d",
  };
  /* Sæt navne på oplæggets egne figurer: felterne dækker de trykte navne. [navn, x0, y0, x1, y1] i procent af figuren */
  const NAVNE = {
    "18.1": { fig: "18a", felter: [["Udstødsreceiver", 13, 3.2, 26.8, 10.2], ["Turbolader", 12.7, 12.8, 27.8, 16.6], ["Udstødsventil", 78, 10.8, 93.2, 14.8], ["Cylinderforing", 78, 21.2, 93, 25.2], ["Skylleluftreceiver", 4.2, 50.3, 18.6, 58.2], ["Skylleluftkøler", 4.2, 65.6, 18.6, 73.2], ["Vandudskiller", 4.2, 80.8, 17, 88.4]] },
    "19.3": { fig: "19a", felter: [["Lyddæmper", 9, 9.3, 23.8, 12.7], ["Styring", 7, 15.3, 16, 18.9], ["NOx-analysator", 15, 20.6, 33.5, 24.7], ["Kedel", 54, 31, 63.2, 34.8], ["Katalysator", 55.2, 43.8, 69.3, 47.5], ["Luftkompressor", 65.2, 49, 85, 52.8], ["NH₃-indsprøjtning", 63.2, 57.3, 83.8, 61.2], ["NH₃-tank", 87.4, 60.2, 99.4, 64.2], ["Doseringsenhed", 16.8, 57.8, 36, 61.8]] },
    "19.6": { fig: "19b", felter: [["Scrubber", 50.5, 23.5, 62.3, 29.3], ["NaOH-tank", 34.3, 26.6, 41.2, 33.3], ["Køler", 21.5, 51.3, 28.3, 56], ["Cirkulationspumpe", 29.6, 61.2, 40.5, 70], ["Cirkulationstank", 39.9, 54.2, 49.8, 60.6], ["Søvandspumpe", 12.4, 72, 22.2, 77.4], ["Rensning af vaskevand (WCU)", 57.6, 73.2, 64, 78], ["Slamtank", 64.5, 91.3, 72, 99.8], ["Udledning", 81.8, 59.6, 91.6, 64.8]] },
    "20.1": { fig: "20a", felter: [["Economiser", 30.2, 17.4, 39.6, 21.6], ["Fordamper", 30.2, 34.8, 39.2, 38.8], ["Overheder", 30.2, 45.8, 39.2, 49.8], ["Separeringsbeholder", 79.3, 33.7, 94.2, 37.7], ["Cirkulationspumpe", 68.4, 56, 75.6, 61], ["Turbine", 2.4, 69.2, 8.5, 73.2], ["Kondensator", 10.2, 90.8, 20.2, 94.7], ["Kondensatpumpe", 25.8, 95.2, 39.2, 99.4], ["Fødevandstank", 27, 78.4, 38.4, 82.4], ["Fødepumpe", 45.3, 92, 54.8, 96.2]] },
    "21.1": { fig: "21a", felter: [["Dobbeltvirkende cylinder", 3, 8.8, 62, 12.5], ["Regulerbar drøvleventil", 4, 20.2, 61, 24.2], ["Kontraventil", 8.5, 28.2, 36, 32.3], ["Retningsventil", 8, 41.7, 40, 45.3], ["Trykbegrænsningsventil", 8, 54.8, 56, 59.1], ["Pumpe", 12, 60.8, 30, 65], ["Filter", 12, 73, 30, 77.3], ["Tank", 13, 79.8, 30, 83.2]] },
    "21.4": { fig: "21c", felter: [["Baggavl", 13.6, 9.6, 23.5, 13.4], ["Bremseventil", 21, 14.6, 36, 18.4], ["Bremsetætning", 30.3, 21.8, 47.2, 25.8], ["Stempeltætning", 40.8, 36.2, 52, 44.3], ["Cylinderrør", 56.8, 23.6, 70.8, 27.8], ["Forgavl", 62.8, 30.8, 72.2, 34.8], ["Stempelstangstætning", 71.3, 47, 89.2, 55], ["Skrabering", 73.2, 56.2, 86.2, 60.2], ["Stempelstang", 80.3, 61.5, 96.2, 65.6]] },
    "26.1": { fig: "26a", felter: [["Indsprøjtningsventil", 6.6, 22.8, 17.2, 26], ["Styreventil", 30.2, 5, 39.8, 8.6], ["Rail-enhed", 46.2, 5, 52.6, 8.6], ["Højtrykspumpe", 58.6, 5, 73.4, 8.6], ["Kontraventil", 30.2, 74, 42.2, 77.4], ["Drosselventil", 60.7, 86, 70.6, 89.5], ["Ventilblok med trykbegrænsning og skylleventil", 18.7, 80, 34.4, 89.5]] },
  };

  window.TRAEK = { MODELLER, FIG, SPMFIG, NAVNE };
})();
