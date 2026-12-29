/* Maskinenoter: tegninger og regneopgaver til emnetrækket i Elektroteknik 2.
   Hver model hører til et spørgsmål på en forsøgsopstilling (nr = kortets nr i noter/el2/eksamenskort.json + spørgsmålets plads)
   og har 1 rigtig og 2 forkerte tegninger med forklaring. Indholdet følger svarene i noter/kilde/el2/00b-laeringsmaal.md.
   Vektordiagrammer tegnes med U lodret på y-aksen. */
(function () {
  "use strict";
  const { C, S, T, L, R, O, D, B, akser, kurve, E, M, kaede, hoved } = window.TEGN;
  const prik = (x, y, c) => O(x, y, 3, { f: c || C.linje, w: 0 });
  const mid = (x, y, t, o = {}) => T(x, y, t, { a: "middle", ...o });
  const F = [C.roed, C.gul, C.groen];   // L1, L2, L3
  const v2 = (g, r, x0 = 0, y0 = 0) => [x0 + r * Math.sin(g * Math.PI / 180), y0 - r * Math.cos(g * Math.PI / 180)];   // vinkel fra kl. 12, med uret
  const pil = (a, b, c, o = {}) => L([...a, ...b], c, { pil: 1, w: 2.4, n: 5, ...o });

  /* ---------- 1 trefaset ---------- */
  function stjerne(v) {
    const y = [50, 100, 150]; let u = "";
    y.forEach((h, i) => { u += T(12, h + 4, "L" + (i + 1), { c: F[i], b: 1 }) + L([34, h, 110, h], F[i]) + R(110, h - 10, 70, 20, { f: C.flade, c: C.linje }) + T(104, h - 8, ["U1", "V1", "W1"][i], { a: "end", s: 10, c: C.graa }) + T(186, h - 8, ["U2", "V2", "W2"][i], { s: 10, c: C.graa }); });
    if (v === 0) u += y.map(h => L([180, h, 240, h])).join("") + L([240, 50, 240, 150]) + prik(240, 100) + L([240, 100, 285, 100], C.blaa, { d: 1 }) + T(290, 104, "N", { c: C.blaa, b: 1 });
    if (v === 1) u += L([180, 50, 240, 50, 240, 75, 75, 75, 75, 100]) + L([180, 100, 240, 100, 240, 125, 75, 125, 75, 150]) + L([180, 150, 265, 150, 265, 22, 75, 22, 75, 50]) + prik(75, 50) + prik(75, 100) + prik(75, 150);
    if (v === 2) u += L([180, 50, 240, 50, 240, 100, 180, 100]) + prik(240, 100) + L([240, 100, 285, 100], C.blaa, { d: 1 }) + T(290, 104, "N", { c: C.blaa, b: 1 }) + L([180, 150, 215, 150]) + O(218, 150, 3);
    return S(u);
  }
  // Klembræt: øverst U1 V1 W1, nederst W2 U2 V2. v 0: trekant, 1: stjerne, 2: nederste række byttet, så hver vikling kortsluttes
  function klembraet(v) {
    const x = [90, 160, 230], ned = v === 2 ? ["U2", "V2", "W2"] : ["W2", "U2", "V2"]; let u = R(50, 50, 220, 130, { r: 10, f: C.flade, c: C.svag });
    if (v === 1) u += L([90, 145, 230, 145], C.orange, { w: 7 }); else x.forEach(a => u += L([a, 85, a, 145], C.orange, { w: 7 }));
    x.forEach((a, i) => { u += L([a, 22, a, 85], F[i], { w: 2.4 }) + mid(a, 16, "L" + (i + 1), { c: F[i], b: 1 }) + O(a, 85, 9, { f: "#0a131c" }) + O(a, 145, 9, { f: "#0a131c" }) + T(a + 14, 80, ["U1", "V1", "W1"][i], { b: 1 }) + T(a + 14, 167, ned[i], { b: 1 }); });
    return S(u + mid(160, 204, "orange = lasker", { c: C.orange, s: 10 }));
  }
  function wattmetre(v) {
    const y = [45, 95, 145, 192]; let u = "";
    [0, 1, 2].forEach(i => u += T(8, y[i] + 4, "L" + (i + 1), { c: F[i], b: 1 }) + L([28, y[i], 236, y[i]], F[i]));
    u += R(236, 28, 76, 134, { r: 8, f: C.flade, c: C.svag }) + mid(274, 88, "usymmetrisk|last uden nul", { s: 9.5 });
    const W = (x, i, til, t) => L([x, y[i], x, y[til]], C.graa, { w: 1.4 }) + prik(x, y[til], C.graa) + O(x, y[i], 14, { f: "#0a131c", c: C.gul }) + mid(x, y[i] + 4, t, { s: 10, c: C.gul, b: 1 });
    if (v === 0) u += W(90, 0, 1, "W1") + W(160, 2, 1, "W2") + mid(130, 192, "P = W1 + W2", { b: 1, s: 12 });
    if (v === 1) u += W(120, 0, 1, "W") + mid(130, 192, "P = 3 · W", { b: 1, s: 12 });
    if (v === 2) u += W(90, 0, 1, "W1") + W(160, 2, 0, "W2") + mid(130, 192, "P = W1 + W2", { b: 1, s: 12 });
    return S(u);
  }
  // Forskudt stjernepunkt: v 0 rigtigt, 1 N' i midten, 2 netspændingerne flytter sig og N bliver i midten
  function forskudt(v) {
    const c = [150, 122], r = 92, sp = [0, 120, 240].map((g, i) => v2(g + (v === 2 ? [0, 22, -14][i] : 0), v === 2 ? [92, 68, 104][i] : r, ...c)), n = v === 0 ? [176, 140] : c;
    let u = L([...sp[0], ...sp[1], ...sp[2], ...sp[0]], C.svag, { d: 1, w: 1.2 });
    sp.forEach((p, i) => u += pil(n, p, F[i]) + T(p[0] + [8, 6, -6][i], p[1] + [4, 12, 12][i], "L" + (i + 1), { c: F[i], b: 1, a: i === 2 ? "end" : "start" }));
    u += prik(...c, C.blaa);
    u += v === 0 ? L([...c, ...n], C.blaa, { pil: 1, n: 4, w: 2 }) + T(c[0] - 8, c[1] + 2, "N", { a: "end", c: C.blaa, b: 1 }) + T(n[0] + 9, n[1] - 1, "N'", { b: 1 }) + T(214, 92, "U_N'N er pilen|fra N til N'".replace("U_N'N", "UN'N"), { c: C.blaa, s: 10 }) : T(c[0] + 9, c[1] - 6, "N = N'", { b: 1 });
    return S(u);
  }
  function maalStjerne(v) {
    const y = [45, 95, 145]; let u = "";
    y.forEach((h, i) => u += T(8, h + 4, "L" + (i + 1), { c: F[i], b: 1 }) + L([28, h, 120, h], F[i]) + R(120, h - 9, 56, 18, { f: C.flade }) + L([176, h, 220, h]));
    u += L([220, 45, 220, 145]) + prik(220, 95) + T(228, 90, "N'", { b: 1 }) + T(8, 194, "N", { c: C.blaa, b: 1 }) + L([28, 190, 150, 190], C.blaa);
    if (v === 0) u += L([220, 95, 262, 95, 262, 190, 150, 190], C.graa, { w: 1.4 }) + M(262, 142, "V") + mid(100, 180, "nullen er ikke ført til lasten", { s: 9.5, c: C.graa });
    if (v === 1) u += L([150, 190, 290, 190, 290, 95, 220, 95], C.blaa) + L([250, 95, 250, 190], C.graa, { w: 1.4 }) + M(250, 142, "V") + mid(100, 180, "nullen er ført til lasten", { s: 9.5, c: C.graa });
    if (v === 2) u += L([70, 45, 70, 190], C.graa, { w: 1.4 }) + M(70, 120, "V") + mid(170, 180, "nullen er ikke ført til lasten", { s: 9.5, c: C.graa });
    return S(u);
  }

  /* ---------- 2 generator ---------- */
  const magnetisering = v => S(akser("I_m".replace("_", ""), "U = E") + (v === 0 ? kurve(t => [40 + t * 255, 176 - 146 * Math.tanh(t * 2.1)], C.groen) + T(48, 186, "", {}) + E(L([40, 176, 40, 190], C.roed, { w: 4 }) + T(52, 184, "remanent", { c: C.roed, s: 10 }) + T(172, 74, "arbejdsområde ved knækket", { c: C.gul, s: 10 }))
    : v === 1 ? L([40, 190, 285, 40], C.groen, { w: 2.4 }) : kurve(t => [40 + t * 255, 190 - 20 * t - 135 * t * t], C.groen)));
  function hysterese(v) {
    let u = L([20, 110, 302, 110], C.linje, { pil: 1 }) + L([160, 205, 160, 14], C.linje, { pil: 1 }) + T(300, 126, "Im", { a: "end", c: C.graa }) + T(168, 20, "U (Φ)", { c: C.graa });
    if (v === 0) { const o = t => [160 + 120 * t, 110 - 82 * Math.tanh(2.3 * t + .75 * (1 - t ** 4))], n = t => [160 + 120 * t, 110 - 82 * Math.tanh(2.3 * t - .75 * (1 - t ** 4))]; const p = []; for (let i = 0; i <= 40; i++) p.push(...o(1 - i / 20)); for (let i = 0; i <= 40; i++) p.push(...n(-1 + i / 20)); p.push(...o(1));
      u += L(p, C.groen, { w: 2.4 }) + E(prik(160, 58, C.roed) + T(152, 54, "remanens", { a: "end", c: C.roed, s: 10 }) + prik(121, 110, C.gul) + T(116, 104, "koercitivkraft", { a: "end", c: C.gul, s: 10 })); }
    if (v === 1) u += kurve(t => [40 + 240 * t, 110 - 82 * Math.tanh(5 * t - 2.5)], C.groen);
    if (v === 2) u += D("M160 110 C190 40 240 32 285 30 C240 44 200 88 160 110", C.groen, { w: 2.4 });
    return S(u);
  }
  const spole = (x, y, n = 4) => { let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += ` a7 7 0 0 1 14 0`; return D(d, C.linje, { w: 2 }); };
  function genSkema(v) {
    const kilde = (x, t) => O(x, 115, 20, { c: C.groen }) + mid(x, 120, t, { b: 1, s: 13, c: C.groen });
    const ud = (t) => prik(285, 60) + prik(285, 170) + L([285, 72, 285, 158], C.blaa, { pil: 2, n: 4 }) + T(277, 119, t, { a: "end", b: 1, c: C.blaa, s: 13 });
    let u = L([50, 170, 285, 170]);
    if (v !== 2) u += L([50, 95, 50, 60, 84, 60]) + L([50, 135, 50, 170]) + kilde(50, "E");
    if (v === 0) u += spole(84, 60) + mid(112, 44, "Xs = Xσ + Xa", { s: 11 }) + L([140, 60, 165, 60]) + R(165, 51, 50, 18, { f: C.flade }) + mid(190, 44, "R", { s: 11 }) + L([215, 60, 285, 60]) + L([232, 60, 258, 60], C.orange, { pil: 1 }) + mid(246, 50, "I", { c: C.orange, b: 1 }) + ud("U");
    if (v === 1) u += L([84, 60, 285, 60]) + L([120, 60, 120, 80]) + R(111, 80, 18, 50, { f: C.flade }) + L([120, 130, 120, 170]) + T(134, 109, "Xs", { s: 11 }) + L([185, 60, 185, 80]) + R(176, 80, 18, 50, { f: C.flade }) + L([185, 130, 185, 170]) + T(199, 109, "R", { s: 11 }) + ud("U");
    if (v === 2) u += L([50, 95, 50, 60, 84, 60]) + L([50, 135, 50, 170]) + kilde(50, "U") + spole(84, 60) + mid(112, 44, "Xs", { s: 11 }) + L([140, 60, 165, 60]) + R(165, 51, 50, 18, { f: C.flade }) + mid(190, 44, "R", { s: 11 }) + L([215, 60, 285, 60]) + L([258, 60, 232, 60], C.orange, { pil: 1 }) + mid(246, 50, "I", { c: C.orange, b: 1 }) + ud("E");
    return S(u);
  }
  function belastning(v) {
    const ned = b => t => [40 + 250 * t, 80 + b * t * t + b * .35 * t]; const navn = v === 1 ? ["induktiv", "resistiv", "kapacitiv"] : ["kapacitiv", "resistiv", "induktiv"];
    let u = akser("I", "U");
    if (v === 2) return S(u + L([40, 80, 290, 80], C.groen, { w: 2.4 }) + T(150, 72, "R, L og C", { c: C.groen, b: 1 }));
    u += kurve(ned(-32), C.blaa) + kurve(ned(18), C.gul) + kurve(ned(68), C.roed);
    return S(u + T(212, 42, navn[0], { a: "end", c: C.blaa, b: 1 }) + T(212, 86, navn[1], { a: "end", c: C.gul, b: 1 }) + T(212, 152, navn[2], { a: "end", c: C.roed, b: 1 }));
  }
  // Vektordiagram, U lodret. I bagud (med uret) for U ved induktiv last. v 0 rigtigt, 1: jXs·I parallelt med I, 2: strømmen foran U
  function genVektor(v) {
    const o = [170, 196], U = [170, 88], g = v === 2 ? -60 : 37, i = v2(g, 74, ...o), d = v === 1 ? v2(g, 66) : v2(g - 90, 66), e = [U[0] + d[0], U[1] + d[1]];
    return S(L([170, 208, 170, 12], C.svag, { d: 1, w: 1 }) + pil(o, U, C.blaa, { w: 3 }) + T(o[0] + (v === 1 ? -8 : 8), 124, "U", { a: v === 1 ? "end" : "start", c: C.blaa, b: 1, s: 13 }) + pil(o, i, C.orange) + T(i[0] + (g > 0 ? 6 : -6), i[1] + 4, "I", { a: g > 0 ? "start" : "end", c: C.orange, b: 1, s: 13 }) +
      pil(U, e, C.gul) + T((U[0] + e[0]) / 2 + [8, -8, -10][v], (U[1] + e[1]) / 2 + [-6, -4, 0][v], "jXs·I", { a: v ? "end" : "start", c: C.gul, b: 1 }) + pil(o, e, C.groen) + T(e[0] + (v === 1 ? 8 : -8), e[1] + (v === 1 ? 2 : 16), "E", { a: v === 1 ? "start" : "end", c: C.groen, b: 1, s: 13 }));
  }

  /* ---------- 3 asynkronmotor ---------- */
  function sankey(v) {
    const tab = [["PCu1 + PFe", "PCu2", "Pfrik"], ["PCu2", "PCu1 + PFe", "Pfrik"], ["Pfrik", "PCu2", "PCu1 + PFe"]][v], ind = [["Pδ", "Pmek"], ["Pδ", "Pmek"], ["Pδ", "Pmek"]][v];
    const b = [90, 66, 50, 40], x = [14, 96, 176, 250]; let u = "", y = 40;
    [0, 1, 2].forEach(i => { const x1 = x[i], x2 = x[i + 1]; u += R(x1, y, x2 - x1, b[i], { f: C.blaa, op: .28, c: C.blaa, w: 0 }); const t = b[i] - b[i + 1]; u += R(x2 - t, y + b[i + 1], t, 150 - y - b[i + 1], { f: C.roed, op: .5, w: 0, c: C.roed }) + `<polygon points="${x2 - t - 5},150 ${x2 + 5},150 ${x2 - t / 2},163" fill="${C.roed}"/>` + mid(x2 - t / 2, 178, tab[i], { s: 9.5, c: C.roed }); });
    u += R(250, y, 24, 40, { f: C.blaa, op: .28, w: 0 }) + `<polygon points="274,32 274,88 306,60" fill="${C.blaa}" fill-opacity=".6"/>`;
    return S(u + T(22, 90, "P1", { b: 1, s: 13 }) + mid(134, 78, ind[0], { b: 1, s: 13 }) + mid(212, 70, ind[1], { b: 1, s: 13 }) + T(276, 64, "P2", { b: 1, s: 12 }));
  }
  function tungStart(v) {
    const g = (top, t0, c) => kurve(t => { const s = t * 255; return [40 + s, 172 - top / (1 + Math.exp((s - t0) / 7))]; }, c, { n: 70 });
    let u = akser("tid", "strøm") + L([40, 172, 300, 172], C.svag, { d: 1, w: 1 }) + T(300, 166, "mærkestrøm", { a: "end", s: 9.5, c: C.graa });
    u += g(118, 60, C.blaa);
    if (v === 0) u += g(122, 165, C.roed) + T(222, 80, "tung", { c: C.roed, b: 1 }) + T(108, 118, "let", { c: C.blaa, b: 1 });
    if (v === 1) u += g(150, 57, C.roed) + T(100, 36, "tung", { c: C.roed, b: 1 }) + T(110, 100, "let", { c: C.blaa, b: 1 });
    if (v === 2) u += g(50, 165, C.roed) + T(216, 130, "tung", { c: C.roed, b: 1 }) + T(106, 90, "let", { c: C.blaa, b: 1 });
    return S(u);
  }
  function kondensator(v) {
    const y = [32, 56, 80], x = [70, 130, 190]; let u = "";
    y.forEach((h, i) => u += T(8, h + 4, "L" + (i + 1), { c: F[i], b: 1 }) + (v === 2 ? L([28, h, 146, h], F[i]) + L([154, h, 244, h], F[i]) + L([146, h - 9, 146, h + 9]) + L([154, h - 9, 154, h + 9]) : L([28, h, 244, h], F[i])));
    u += O(272, 56, 28, { f: C.flade }) + mid(272, 61, "M", { b: 1, s: 15 });
    if (v === 2) return S(u + mid(150, 118, "C i serie med hver fase", { s: 10, c: C.graa }));
    const C1 = (a, b) => L([a, b, a, b + 16]) + L([a - 11, b + 16, a + 11, b + 16]) + L([a - 11, b + 23, a + 11, b + 23]) + L([a, b + 23, a, b + 40]);
    if (v === 0) { x.forEach((a, i) => u += L([a, y[i], a, 120], F[i]) + prik(a, y[i], F[i]) + C1(a, 120)); u += L([70, 160, 190, 160]) + prik(130, 160); }
    if (v === 1) { const C2 = (a) => L([a, 140, a + 26, 140]) + L([a + 26, 130, a + 26, 150]) + L([a + 34, 130, a + 34, 150]) + L([a + 34, 140, a + 60, 140]); x.forEach((a, i) => u += L([a, y[i], a, 140], F[i]) + prik(a, y[i], F[i])); u += C2(70) + C2(130) + L([70, 140, 70, 180, 126, 180]) + L([126, 170, 126, 190]) + L([134, 170, 134, 190]) + L([134, 180, 190, 180, 190, 140]); }
    return S(u);
  }
  // Ækvivalentdiagram for asynkronmotor (R2'/s) med navnefelter
  function motorSkema(v) {
    const bx = (x, y, w, h, t) => B(x, y, w, h, t, { s: 11 });
    let u = O(24, 115, 14, { c: C.groen }) + mid(24, 119, "U1", { c: C.groen, b: 1, s: 10 }) + L([24, 101, 24, 60, 292, 60]) + L([24, 129, 24, 178, 292, 178]) + L([292, 60, 292, 178]);
    if (v === 2) u += bx(52, 47, 40, 26, "R1") + bx(102, 47, 40, 26, "X1") + bx(152, 47, 40, 26, "RFe") + bx(202, 47, 40, 26, "Xh");
    else u += bx(44, 47, 40, 26, "R1") + bx(92, 47, 40, 26, "X1") + L([160, 60, 160, 178]) + L([204, 60, 204, 178]) + bx(141, 104, 38, 30, "RFe") + bx(186, 104, 36, 30, "Xh") + bx(222, 47, 44, 26, "X2'");
    u += bx(262, 100, 54, 38, v === 1 ? "R2'" : "R2' / s");
    return S(u);
  }
  function kompens(v) {
    const o = [50, 170], P = 170, q1 = 135, q2 = 50, p2 = v === 1 ? 90 : P; let u = "";
    const h = o[1], a = [o[0] + P, h];
    u += pil(o, [o[0] + P, h], C.blaa) + mid(150, 188, v === 1 ? "P1" : "P", { c: C.blaa, b: 1 }) + L([...a, a[0], h - q1], C.gul, { w: 2.4 }) + T(a[0] + 8, h - 100, v === 2 ? "Q1" : "Q1", { c: C.gul, b: 1 });
    if (v === 2) { u += L([...o, a[0], h - 85], C.svag, { w: 2.4 }) + T(150, 144, "S1", { c: C.graa, b: 1 }) + L([...o, a[0], h - q1], C.groen, { w: 2.4 }) + T(150, 72, "S2", { c: C.groen, b: 1 }) + L([a[0] + 32, h - 85, a[0] + 32, h - q1], C.orange, { pil: 1 }) + T(a[0] + 40, h - 108, "Qc", { c: C.orange, b: 1 }); return S(u); }
    u += L([...o, a[0], h - q1], C.svag, { w: 2.4 }) + T(118, 92, "S1", { c: C.graa, b: 1 });
    if (v === 0) u += L([...o, a[0], h - q2], C.groen, { w: 2.4 }) + T(150, 134, "S2", { c: C.groen, b: 1 }) + L([a[0] + 32, h - q1, a[0] + 32, h - q2], C.orange, { pil: 1 }) + T(a[0] + 40, h - 88, "Qc", { c: C.orange, b: 1 });
    if (v === 1) u += L([...o, o[0] + p2, h - q1], C.groen, { w: 2.4 }) + T(82, 66, "S2", { c: C.groen, b: 1 }) + L([a[0], h - q1 - 10, o[0] + p2, h - q1 - 10], C.orange, { pil: 1 }) + mid(180, h - q1 - 16, "Qc", { c: C.orange, b: 1 });
    return S(u);
  }

  /* ---------- 4 jord ---------- */
  function potentiale(v) {
    let u = akser("afstand fra elektroden", "spænding til neutral jord") + R(35, 166, 10, 40, { f: C.orange, c: C.orange, w: 0 });
    if (v === 0) u += kurve(t => [46 + 250 * t, 186 - 150 / (1 + 11 * t)], C.groen) + E(T(180, 150, "flad: neutral jord", { c: C.gul, s: 10 }));
    if (v === 1) u += L([46, 36, 296, 184], C.groen, { w: 2.4 });
    if (v === 2) u += kurve(t => [46 + 250 * t, 184 - 150 * (1 - Math.exp(-4 * t))], C.groen);
    return S(u);
  }
  function jordspyd(v) {
    const x = { E: 45, S: 275, P: 45 + 230 * .62 }; if (v === 1) x.P = 45 + 230 * .15; if (v === 2) { x.S = 45 + 230 * .5; x.P = 275; }
    const sp = (a, t, c) => L([a, 118, a, 172], c, { w: 4 }) + mid(a, v === 1 && t === "spænding" ? 204 : 188, t, { c, b: 1, s: 10 }); let u = L([10, 128, 310, 128], C.svag, { w: 2.4 }) + R(105, 22, 110, 40, { r: 8, f: C.flade }) + mid(160, 47, "jordmåler", { b: 1 });
    u += L([45, 118, 45, 42, 105, 42], C.orange) + L([x.S, 118, x.S, v === 2 ? 62 : 36, v === 2 ? 175 : 215, v === 2 ? 62 : 36], C.roed) + L([x.P, 118, x.P, v === 2 ? 50 : 62], C.blaa) + (v === 2 ? L([275, 50, 215, 50], C.blaa) : v === 1 ? L([x.P, 62, x.P, 56, 105, 56], C.blaa) : "");
    u += sp(45, "elektrode", C.orange) + sp(x.P, "spænding", C.blaa) + sp(x.S, "strøm", C.roed);
    if (v === 0) u += T(115, 208, "0,62 · a", { c: C.graa, s: 10, a: "middle" }) + L([45, 198, x.P, 198], C.graa, { pil: 2, n: 3, w: 1 });
    return S(u);
  }
  function wheatstone(v) {
    const t = [160, 20], r = [250, 100], b = [160, 180], l = [70, 100]; const md = (a, c, n) => { const x = (a[0] + c[0]) / 2, y = (a[1] + c[1]) / 2; return L([...a, ...c]) + R(x - 17, y - 11, 34, 22, { r: 4, f: C.flade }) + mid(x, y + 4, n, { b: 1, s: 11 }); };
    let u = md(l, t, "Rx") + md(t, r, "R2") + md(r, b, "R4") + md(b, l, "R3") + [t, r, b, l].map(p => prik(...p)).join("");
    const kilde = L([...l, 26, 100, 26, 204, 294, 204, 294, 100, ...r]) + O(160, 204, 9, { f: "#0a131c", c: C.groen }) + mid(160, 208, "U", { c: C.groen, s: 10, b: 1 });
    u += kilde;
    if (v === 0) u += L([...t, 160, 85], C.gul) + L([160, 115, ...b], C.gul) + M(160, 100, "0");
    if (v === 1) u += M(26, 150, "0");
    if (v === 2) u += L([...l, 80, 24, 160, 20], C.gul) + M(84, 38, "0");
    return S(u);
  }

  /* ---------- 5 transformer ---------- */
  function trafoForsoeg(v) {   // 0 tomgang, 1 kortslutning ved lav spænding, 2 kortslutning ved nominel spænding
    let u = T(8, 60, ["U1N", "0 til U1k", "U1N"][v], { b: 1, c: C.groen, s: 11 }) + L([14, 70, 196, 70]) + L([14, 160, 196, 160]) + M(84, 70, "A") + M(122, 70, "W") + L([156, 70, 156, 160], C.graa, { w: 1.4 }) + M(156, 116, "V") + O(212, 115, 26) + O(240, 115, 26) + L([196, 70, 196, 94]) + L([196, 160, 196, 136]) + L([256, 94, 256, 70, 300, 70]) + L([256, 136, 256, 160, 300, 160]);
    u += v === 0 ? O(303, 70, 3) + O(303, 160, 3) + T(306, 60, "åben", { a: "end", s: 10, c: C.graa }) : L([300, 70, 300, 160], C.roed, { w: 3 }) + T(306, 60, "kortsluttet", { a: "end", s: 10, c: C.roed });
    return S(u);
  }
  const kvadrat = (v, xn, yn) => S(akser(xn, yn) + (v === 0 ? kurve(t => [40 + 250 * t, 190 - 150 * t * t], C.groen) + E(prik(165, 152.5, C.gul) + T(175, 160, "halvt så meget her|giver en fjerdedel", { c: C.gul, s: 10 })) : v === 1 ? L([40, 190, 290, 40], C.groen, { w: 2.4 }) : L([40, 90, 290, 90], C.groen, { w: 2.4 })));
  function trafoSkema(v) {   // 0 kun tværgren, 1 kun seriegren, 2 hele skemaet
    const bx = (x, y, w, h, t) => R(x, y, w, h, { r: 5, f: C.flade }) + mid(x + w / 2, y + h / 2 + 4, t, { b: 1 });
    let u = O(34, 115, 15, { c: C.groen }) + mid(34, 119, "U1", { c: C.groen, b: 1, s: 10 }) + L([34, 100, 34, 58, 285, 58]) + L([34, 130, 34, 176, 285, 176]);
    if (v !== 0) u += bx(66, 46, 42, 24, "R1") + bx(118, 46, 42, 24, "X1");
    if (v !== 1) u += L([196, 58, 196, 176]) + L([248, 58, 248, 176]) + bx(175, 102, 42, 28, "RFe") + bx(228, 102, 40, 28, "Xh");
    u += prik(285, 58) + prik(285, 176);
    return S(u);
  }
  // Kapp-diagram med U2 lodret, I bagud. v 0 rigtigt, 1 R og X byttet om, 2 trukket fra
  function kapp(v) {
    const o = [160, 200], U = [160, 82], g = 32, i = v2(g, v === 2 ? 105 : 74, ...o), f = v === 2 ? -1 : 1, lR = 34, lX = v === 2 ? 36 : 58, add = (a, b) => [a[0] + b[0], a[1] + b[1]];
    const r = v2(g, f * lR), x = v2(g - 90, f * lX), a = add(U, v === 1 ? v2(g - 90, lR) : r), e = add(a, v === 1 ? v2(g, lX) : x);
    let u = L([160, 210, 160, 10], C.svag, { d: 1, w: 1 }) + pil(o, U, C.blaa, { w: 3 }) + T(v ? 152 : 168, v ? 158 : 116, "U2", { a: v ? "end" : "start", c: C.blaa, b: 1, s: 13 }) + pil(o, i, C.orange) + T(i[0] + 6, i[1] + 4, "I", { c: C.orange, b: 1, s: 13 });
    u += pil(U, a, C.gul) + T(a[0] + [8, 6, 2][v], a[1] + [4, 22, -10][v], "I·R", { a: v === 0 ? "start" : "end", c: C.gul, b: 1 }) + pil(a, e, C.roed) + T((a[0] + e[0]) / 2 + [6, -6, 9][v], (a[1] + e[1]) / 2 + [-6, -6, -4][v], "jI·X", { a: v === 1 ? "end" : "start", c: C.roed, b: 1 }) + pil(o, e, C.groen, { w: 2 }) + T(e[0] + (v ? 8 : -10), e[1] + (v === 2 ? 10 : v === 0 ? 14 : 8), "U1", { a: v ? "start" : "end", c: C.groen, b: 1, s: 13 });
    return S(u);
  }
  // Fejlen ved den tilnærmede formel: U1 projiceres på U2's akse. v 0 rigtigt
  function projektion(v) {
    const o = [120, 206], U = [120, 96], e = [66, 40], r = Math.hypot(e[0] - o[0], e[1] - o[1]), top = o[1] - r;
    let u = L([120, 212, 120, 6], C.svag, { d: 1, w: 1 }) + pil(o, U, C.blaa, { w: 3 }) + T(128, 160, "U2", { c: C.blaa, b: 1, s: 13 }) + pil(U, e, C.gul) + T(98, 58, "I·Z", { c: C.gul, b: 1 }) + pil(o, e, C.groen, { w: 2 }) + T(74, 130, "U1", { a: "end", c: C.groen, b: 1, s: 13 });
    const maal = (x, a, b, t, c) => L([x, a, x, b], c, { pil: 2, n: 3, w: 1.4 }) + T(x + 8, (a + b) / 2 + 4, t, { c, b: 1, s: 10 });
    if (v === 0) u += L([...e, 120, e[1]], C.graa, { d: 1, w: 1.2 }) + D(`M${e[0]} ${e[1]} A${r} ${r} 0 0 1 120 ${top}`, C.graa, { d: 1, w: 1.2 }) + maal(142, e[1], 96, "tilnærmet ΔU", C.gul) + maal(232, top, 96, "rigtig ΔU", C.groen) + L([120, top, 240, top], C.svag, { w: .8, d: 1 }) + L([120, 40, 150, 40], C.svag, { w: .8, d: 1 }) + L([120, 96, 240, 96], C.svag, { w: .8, d: 1 });
    if (v === 1) { const z = Math.hypot(54, 56); u += maal(142, 96 - z, 96, "tilnærmet ΔU = I·Z", C.gul) + L([120, 96, 150, 96], C.svag, { w: .8, d: 1 }); }
    if (v === 2) u += L([66, 40, 66, 96, 120, 96], C.graa, { d: 1, w: 1.2 }) + L([66, 106, 118, 106], C.gul, { pil: 2, n: 3, w: 1.4 }) + T(142, 110, "tilnærmet ΔU er vandret", { c: C.gul, b: 1, s: 10 });
    return S(u);
  }

  /* ---------- 6 koblingsciffer og Ik ---------- */
  function ciffer(kl) {
    const o = [160, 112]; let u = O(...o, 94, { c: C.svag, w: 1.2 });
    for (let i = 0; i < 12; i++) { const a = v2(i * 30, 82, ...o); u += mid(a[0], a[1] + 4, String(i || 12), { s: 10, c: C.graa }); }
    return S(u + pil(o, v2(0, 68, ...o), C.roed, { w: 3 }) + T(168, 62, "A", { c: C.roed, b: 1, s: 13 }) + pil(o, v2(kl * 30, 52, ...o), C.blaa, { w: 3 }) + T(...(p => [p[0] + (kl > 6 ? -14 : 8), p[1] + 2])(v2(kl * 30, 40, ...o)), "a", { c: C.blaa, b: 1, s: 13 }));
  }
  function trekantStjerne(v) {   // 0 Dyn, 1 Yd, 2 Dy uden nul
    const tk = (x, c) => L([x, 48, x + 44, 130, x - 44, 130, x, 48], c, { w: 3 }), st = (x, c) => [0, 120, 240].map(g => L([x, 100, ...v2(g, 50, x, 100)], c, { w: 3 })).join("");
    let u = (v === 1 ? st(80, C.roed) : tk(80, C.roed)) + (v === 1 ? tk(232, C.blaa) : st(232, C.blaa)) + mid(80, 172, "primær", { c: C.roed, b: 1 }) + mid(232, 172, "sekundær", { c: C.blaa, b: 1 });
    if (v === 0) u += L([232, 100, 296, 100], C.blaa) + T(300, 104, "N", { c: C.blaa, b: 1 }) + mid(232, 194, "400 V og 230 V", { s: 10, c: C.graa });
    else u += mid(232, 194, "kun 400 V", { s: 10, c: C.graa });
    return S(u);
  }
  function inrush(v) {
    let u = L([20, 130, 306, 130], C.linje, { pil: 1 }) + L([26, 205, 26, 14], C.linje, { pil: 1 }) + T(34, 20, "strøm", { c: C.graa }) + T(304, 212, "tid", { a: "end", c: C.graa });
    const s = t => Math.sin(t * Math.PI * 14);
    if (v === 0) u += kurve(t => [26 + 268 * t, 130 - (Math.max(0, s(t)) ** 2 * 104 * Math.exp(-2.8 * t) + s(t) * 5)], C.roed, { n: 260, w: 2 });
    if (v === 1) u += kurve(t => [26 + 268 * t, 130 - s(t) * 62], C.roed, { n: 260, w: 2 });
    if (v === 2) u += kurve(t => [26 + 268 * t, 130 - s(t) * 68 * t], C.roed, { n: 260, w: 2 });
    return S(u);
  }
  function parallel(v) {   // Dyn5 og Dyn11: 0 byt på begge sider, 1 kun primær, 2 ingen bytning
    const tr = (x, t) => R(x, 84, 100, 48, { r: 8, f: C.flade }) + mid(x + 50, 113, t, { b: 1, s: 13 }); let u = tr(24, "Dyn5") + tr(196, "Dyn11");
    const led = (x, y1, y2, byt, n) => [0, 1, 2].map(i => { const a = x + 22 + i * 28, j = byt ? byt[i] : i, b = x + 22 + j * 28; return L([a, y1, b, y2], F[i], { w: 2.4 }) + mid(a, y1 < y2 ? y1 - 6 : y1 + 14, n[i], { c: F[i], b: 1, s: 11 }); }).join("");
    u += led(24, 44, 84, false, "ABC") + led(24, 172, 132, false, "abc") + led(196, 44, 84, v < 2 && [0, 2, 1], "ABC") + led(196, 172, 132, v === 0 && [2, 1, 0], "abc");
    return S(u + mid(160, 20, "samme net", { s: 10, c: C.graa }) + mid(160, 206, "samles, når der måles 0 V", { s: 10, c: C.graa }));
  }
  function primaer(v) {   // primære linjestrømme ved 1-faset fejl på Dyn
    const t = [["Ik3' / √3", "Ik3' / √3", "0"], ["Ik3'", "0", "0"], ["Ik3' / √3", "Ik3' / √3", "Ik3' / √3"]][v]; let u = L([142, 44, 190, 136, 94, 136, 142, 44], C.roed, { w: 3 }) + [0, 120, 240].map(g => L([252, 100, ...v2(g, 44, 252, 100)], C.blaa, { w: 3 })).join("");
    u += D("M252 56 C314 40 314 110 254 102", C.orange, { w: 2.4 }) + T(276, 40, "Ik1", { c: C.orange, b: 1 }) + T(246, 98, "N", { a: "end", s: 10, c: C.blaa });
    [["L1", 40], ["L2", 122], ["L3", 178]].forEach(([n, y], i) => { const p = [[142, 44], [94, 136], [190, 136]][i]; u += L(i === 2 ? [10, 178, 190, 178, 190, 136] : [10, p[1], ...p], F[i], { w: 2 }) + T(10, p[1] - 8 + (i === 2 ? 42 : 0), n + ": " + t[i], { c: F[i], b: 1, s: 10 }); });
    return S(u);
  }

  /* ---------- 7 paralleldrift ---------- */
  function synkronoskop(v) {   // 0 langsomt med uret, lige før 12; 1 kl. 6; 2 mod uret, forbi 12
    const o = [160, 112], g = [-14, 180, -50][v]; let u = O(...o, 84, { c: C.svag, w: 3 }) + mid(160, 48, "12", { b: 1 }) + mid(96, 116, "langsom", { s: 9, c: C.graa }) + mid(224, 116, "hurtig", { s: 9, c: C.graa }) + pil(o, v2(g, 66, ...o), C.gul, { w: 4 }) + prik(...o);
    const bue = (a, b) => { const p = []; for (let i = 0; i <= 14; i++) p.push(...v2(a + (b - a) * i / 14, 97, ...o)); return L(p, C.orange, { pil: 1, w: 2 }); };
    u += v === 2 ? bue(-10, -65) : v === 1 ? bue(120, 175) : bue(-70, -12);
    return S(u + T(266, 24, ["langsomt|med uret", "langsomt|med uret", "hurtigt|mod uret"][v], { a: "middle", s: 10, c: C.orange }));
  }
  // Drift på nettet, U lodret og fast. type "Q": mere magnetisering (P uændret), "P": mere drivmoment (E uændret), "P-": mindre
  function drift(type) {
    const o = [200, 200], U = [200, 96], d0 = 24, e0 = 128, e = v2(-d0, e0, ...o), n = type === "Q" ? [e[0], e[1] - 42] : type === "P" ? v2(-47, e0, ...o) : type === "Q-" ? [e[0], e[1] + 40] : v2(-8, e0, ...o);
    return S(L([200, 210, 200, 10], C.svag, { d: 1, w: 1 }) + (type[0] === "Q" ? L([e[0], 210, e[0], 10], C.svag, { d: 1, w: 1 }) : D(`M${v2(-62, e0, ...o)} A${e0} ${e0} 0 0 1 ${v2(8, e0, ...o)}`, C.svag, { d: 1, w: 1 })) +
      pil(o, U, C.blaa, { w: 3 }) + T(208, 140, "U (nettet)", { c: C.blaa, b: 1 }) + pil(o, e, C.graa) + T(e[0] + (type === "P" ? 0 : -8), e[1] + (type === "P" ? -9 : type === "P-" ? 12 : 5), "E før", { a: type === "P" ? "start" : "end", c: C.graa, b: 1, s: 10 }) + pil(o, n, C.groen, { w: 3 }) + T(n[0] - 8, n[1] + (type === "P-" ? -8 : 2), "E efter", { a: "end", c: C.groen, b: 1 }) + L([...U, ...n], C.gul, { d: 1 }) + T(218, 206, "gul = jXs·I", { c: C.gul, s: 10 }));
  }
  function statik(v) {   // aflastning: 0 f stiger langs linjen, 1 f falder, 2 f uændret
    let u = akser("P", "frekvens") + (v === 2 ? L([40, 90, 290, 90], C.blaa, { w: 2.4 }) : v === 1 ? L([40, 160, 290, 60], C.blaa, { w: 2.4 }) : L([40, 60, 290, 160], C.blaa, { w: 2.4 }));
    const y = x => v === 2 ? 90 : v === 1 ? 160 - (x - 40) * .4 : 60 + (x - 40) * .4, a = 225, b = 80;
    return S(u + prik(a, y(a), C.gul) + T(a + 6, y(a) + (v === 1 ? 18 : -8), "før", { c: C.gul, b: 1 }) + prik(b, y(b), C.groen) + T(b + 2, y(b) + (v === 1 ? 20 : -10), "efter", { c: C.groen, b: 1 }) + L([a - 6, y(a) + (v === 1 ? -14 : 14), b + 8, y(b) + (v === 1 ? -14 : 14)], C.orange, { pil: 1, d: 1 }));
  }
  const linjeStatik = (v, xn, yn) => S(akser(xn, yn) + (v === 0 ? L([40, 60, 290, 110], C.groen, { w: 2.4 }) : v === 1 ? L([40, 110, 290, 60], C.groen, { w: 2.4 }) : L([40, 85, 290, 85], C.groen, { w: 2.4 })));

  /* ---------- 8 frekvensomformer ---------- */
  const fo = n => kaede(n, { kol: 3, w: 92, h: 52, farve: [C.blaa, C.gul, C.groen], ekstra: T(12, 72, "net 50 Hz", { c: C.graa, s: 10 }) + T(308, 72, "til motor", { a: "end", c: C.graa, s: 10 }) });
  function stroem(v) {
    let u = L([20, 110, 306, 110], C.linje, { pil: 1 }) + kurve(t => [24 + 270 * t, 110 - 78 * Math.sin(t * 4 * Math.PI)], C.svag, { n: 90, w: 1.6 }) + T(300, 24, "grå = spænding", { a: "end", s: 10, c: C.graa }) + T(300, 214, "orange = strøm", { a: "end", s: 10, c: C.orange });
    const s = t => Math.sin(t * 4 * Math.PI), p = t => { const a = Math.abs(s(t)); return a > .84 ? Math.sin((a - .84) / .16 * Math.PI / 2) * Math.sign(s(t)) : 0; };
    u += v === 0 ? kurve(t => [24 + 270 * t, 110 - 88 * p(t)], C.orange, { n: 240 }) : v === 1 ? kurve(t => [24 + 270 * t, 110 - 52 * s(t)], C.orange, { n: 90 }) : kurve(t => { const c = Math.cos(t * 4 * Math.PI), a = Math.abs(c); return [24 + 270 * t, 110 - 88 * (a > .84 ? Math.sin((a - .84) / .16 * Math.PI / 2) * Math.sign(c) : 0)]; }, C.orange, { n: 240 });
    return S(u);
  }
  function rotor(v) {
    const o = [160, 110]; let u = O(...o, 98, { c: C.svag, w: 6 }) + O(...o, 80, { f: C.flade });
    if (v === 0) [0, 90, 180, 270].forEach(g => [66, 50, 34].forEach((r, i) => { const a = v2(g - 40 + i * 4, 74, ...o), b = v2(g + 40 - i * 4, 74, ...o), m = v2(g, r - 32, ...o); u += D(`M${a} Q${m} ${b}`, "#0a131c", { w: 6 }) + D(`M${a} Q${m} ${b}`, C.blaa, { w: 1.4 }); }));
    if (v === 1) for (let i = 0; i < 16; i++) u += O(...v2(i * 22.5, 68, ...o), 7, { f: C.orange, c: C.orange });
    if (v === 2) [0, 90, 180, 270].forEach((g, i) => { const a = v2(g - 28, 66, ...o), b = v2(g + 28, 66, ...o); u += L([...a, ...b], i % 2 ? C.roed : C.blaa, { w: 13 }) + mid(...(p => [p[0], p[1] + 4])(v2(g, 44, ...o)), i % 2 ? "S" : "N", { b: 1, c: i % 2 ? C.roed : C.blaa }); });
    return S(u + O(...o, 10, { f: "#0a131c" }) + E(T(8, 214, ["blå = luftspalter", "orange = stave", "N og S = magneter"][v], { c: C.graa, s: 10 })));
  }

  /* ---------- modellerne: [rigtig, forkert, forkert] som [tegning, forklaring] ---------- */
  const m = (nr, tegn, spm, r, f1, f2, navne) => ({ id: "el2-" + nr, nr, tegn, spm, v: [r, f1, f2], navne: !!navne });
  const MODELLER = [
    m("1.1", "Tegn tre modstande koblet i stjerne på L1, L2 og L3 med nul.", "Hvilken tegning viser stjernekobling?",
      [stjerne(0), "De tre ender U2, V2 og W2 samles i stjernepunktet, og nullen føres dertil. Hver gren får 230 V."],
      [stjerne(1), "Det er trekant: slutningen af hver gren går til begyndelsen af den næste, så grenene får 400 V."],
      [stjerne(2), "W2 mangler i stjernepunktet. Fase 3 er afbrudt, og lasten bliver usymmetrisk."]),
    m("1.2", "Tegn et klembræt med U1, V1, W1 øverst, og vis laskerne ved trekantkobling.", "Hvilket klembræt er lasket i trekant?",
      [klembraet(0), "Lodrette lasker: U1–W2, V1–U2 og W1–V2. Hver vikling ligger mellem to faser og får 400 V."],
      [klembraet(1), "Det er stjerne. Den vandrette laske samler W2, U2 og V2 i et stjernepunkt."],
      [klembraet(2), "Her er U1 lasket til U2 og så videre. Begge ender af viklingen sidder på samme fase, så den får ingen spænding. Nederste række skal være W2, U2, V2."]),
    m("1.4", "Tegn wattmetrene til måling af effekten i en usymmetrisk last uden nul.", "Hvilken måling giver den rigtige effekt?",
      [wattmetre(0), "Aron-kobling: strømspoler i L1 og L3, og begge spændingsspoler går til L2. Gælder for al last, når der ikke er nul."],
      [wattmetre(1), "Ét wattmeter gange tre gælder kun ved symmetrisk last, og spændingsspolen skulle gå til nul."],
      [wattmetre(2), "De to spændingsspoler skal gå til den samme fase, nemlig den uden strømspole. Her går W2 til L1, så summen er forkert."]),
    m("2.1", "Tegn vektorerne for en usymmetrisk last uden nul, og vis det forskudte stjernepunkt.", "Hvilket vektordiagram viser forskudt stjernepunkt?",
      [forskudt(0), "Nettets trekant ligger fast. Lastens stjernepunkt N' flytter sig, så de tre fasespændinger bliver forskellige."],
      [forskudt(1), "Her falder N og N' sammen. Det gælder kun ved symmetrisk last, eller når nullen er tilsluttet."],
      [forskudt(2), "Nettets spændinger ændrer sig ikke, fordi lasten er skæv. Det er stjernepunktet, der flytter sig."]),
    m("2.2", "Tegn, hvor voltmeteret sidder, når du måler det forskudte stjernepunkt.", "Hvor skal voltmeteret sidde?",
      [maalStjerne(0), "Voltmeteret sidder mellem N' og forsyningens N, og nullen er ikke ført til lasten. Visningen er forskydningen."],
      [maalStjerne(1), "Nullen er ført frem til lasten. Så tvinges N' til N, og voltmeteret viser næsten 0 V."],
      [maalStjerne(2), "Voltmeteret måler mellem L1 og N. Det er nettets egen fasespænding på 230 V."]),
    m("3.1", "Skitsér magnetiseringskarakteristikken: U som funktion af magnetiseringsstrømmen i tomgang.", "Hvilken kurve er magnetiseringskarakteristikken?",
      [magnetisering(0), "Den begynder lidt over 0 på grund af remanensen, stiger og flader ud, når jernet mættes. Man arbejder omkring knækket."],
      [magnetisering(1), "En ret linje betyder, at jernet aldrig mættes. Remanensen mangler også."],
      [magnetisering(2), "Kurven stiger stejlere og stejlere. I virkeligheden kræver det mere og mere strøm at få lidt mere spænding."]),
    m("3.2", "Skitsér det, der sker, når magnetiseringsstrømmen vendes og gennemløbes frem og tilbage.", "Hvilken kurve er hysteresesløjfen?",
      [hysterese(0), "En lukket sløjfe gennem alle fire kvadranter. Den skærer y-aksen i remanensen og x-aksen i koercitivkraften. Arealet svarer til hysteresetabet."],
      [hysterese(1), "Samme vej frem og tilbage betyder ingen remanens og intet hysteresetab."],
      [hysterese(2), "Sløjfen skal også gennem de negative strømme. Når strømmen vendes, bliver feltet modsat rettet."]),
    m("3.3", "Tegn generatorens ækvivalentdiagram pr. fase.", "Hvilket ækvivalentdiagram hører til synkrongeneratoren?",
      [genSkema(0), "E i serie med Xs og R ud til klemspændingen U. E = U + I · (R + jXs)."],
      [genSkema(1), "Xs og R ligger parallelt. De skal være i serie, for ellers giver belastningen intet spændingsfald."],
      [genSkema(2), "E og U er byttet om, og strømmen går ind i maskinen. E er kilden inde i generatoren, og U er klemspændingen."]),
    m("4.1", "Skitsér U som funktion af I ved resistiv, induktiv og kapacitiv last.", "Hvilken belastningskarakteristik er rigtig?",
      [belastning(0), "Induktiv last svækker hovedfeltet, så U falder mest. Resistiv falder svagt. Kapacitiv last forstærker feltet, så U stiger."],
      [belastning(1), "Induktiv og kapacitiv er byttet om. Induktiv last svækker feltet."],
      [belastning(2), "Spændingen er kun konstant, hvis AVR'en regulerer. Her holdes magnetiseringsstrømmen konstant."]),
    m("4.2", "Tegn vektordiagrammet for generatoren ved induktiv last med U lodret. Se bort fra R.", "Hvilket vektordiagram viser induktiv last?",
      [genVektor(0), "Strømmen er bagud for U, og jXs · I står vinkelret på strømmen. E bliver længere end U og ligger δ foran."],
      [genVektor(1), "jXs · I er tegnet i samme retning som strømmen. Et reaktivt spændingsfald ligger 90° foran strømmen."],
      [genVektor(2), "Strømmen er foran U. Det er kapacitiv last, og E bliver kortere."]),
    m("5.5", "Skitsér strømmen som funktion af tiden ved en let og en tung start.", "Hvad sker der med strømmen ved en tung start?",
      [tungStart(0), "Startstrømmen er lige høj, men den varer længere, fordi motoren er længere om at komme op i fart. Derfor bliver viklingerne varme."],
      [tungStart(1), "Startstrømmens størrelse afgøres af motoren og spændingen, ikke af lasten. Det er tiden, der bliver længere."],
      [tungStart(2), "Strømmen bliver ikke lavere af en tung last. Lavere startstrøm kræver fx Y/D-start eller softstarter."]),
    m("5.6", "Tegn Sankey-diagrammet for motoren med tabene i den rigtige rækkefølge.", "Hvilket Sankey-diagram er rigtigt?",
      [sankey(0), "Statorens tab først, så Pδ over luftgabet, rotorens kobbertab og til sidst friktion."],
      [sankey(1), "PCu2 opstår i rotoren og kan først trækkes fra, efter effekten er gået over luftgabet."],
      [sankey(2), "Friktionen trækkes fra på akslen til sidst, og statorens tab kommer først."]),
    m("6.5", "Tegn et kondensatorbatteri i Y-kobling til motoren.", "Hvor er batteriet koblet i Y?",
      [kondensator(0), "Én kondensator fra hver fase til et fælles stjernepunkt, parallelt med motoren. Hver får 230 V."],
      [kondensator(1), "Det er D-kobling. Kondensatorerne sidder mellem faserne og får 400 V."],
      [kondensator(2), "Kondensatorerne sidder i serie med motoren. Ved fasekompensering skal de sidde parallelt."]),
    m("6.6", "Tegn motorens ækvivalentdiagram pr. fase, og sæt navne på.", "Hvilket ækvivalentdiagram hører til asynkronmotoren?",
      [motorSkema(0), "R1 og X1 i serie, tværgren med RFe og Xh, og rotoren med X2' og R2'/s. R2'/s dækker både rotortab og mekanisk effekt."],
      [motorSkema(1), "R2' uden s ændrer sig ikke med belastningen, så skemaet kun passer ved stilstand, hvor s = 1."],
      [motorSkema(2), "RFe og Xh skal ligge på tværs. I serie ville hele laststrømmen løbe gennem dem."], true),
    m("7.6", "Tegn effekttrekanten før og efter fasekompensering.", "Hvilken effekttrekant viser fasekompensering?",
      [kompens(0), "P er uændret. Kondensatorerne leverer Qc, så den reaktive effekt fra nettet og dermed S og strømmen falder."],
      [kompens(1), "Kondensatorer ændrer ikke P. Motorens arbejde er det samme, og det er Q, der bliver mindre."],
      [kompens(2), "Q bliver større. Det sker, hvis der sættes mere induktiv last på, ikke kondensatorer."]),
    m("8.3", "Skitsér potentialebjerget: spændingen i jorden ud fra en elektrode.", "Hvilken kurve er potentialebjerget?",
      [potentiale(0), "Tæt på elektroden er arealet lille, så spændingen falder hurtigt. Længere ude er kurven flad, og der er neutral jord."],
      [potentiale(1), "Faldet er ikke jævnt. Arealet vokser med afstanden, så det meste af spændingen falder tæt på elektroden."],
      [potentiale(2), "Spændingen til neutral jord er størst ved elektroden, ikke langt væk."]),
    m("8.4", "Tegn opstillingen med elektrode, spændingsspyd og strømspyd.", "Hvordan skal spyddene stå?",
      [jordspyd(0), "Strømspyddet står i afstanden a, og spændingsspyddet omkring 62 % af vejen. Der er kurven flad, og du tjekker med 55, 60 og 65 %."],
      [jordspyd(1), "Spændingsspyddet står inde på elektrodens potentialebjerg, så du kun måler en del af modstanden."],
      [jordspyd(2), "Spændingsspyddet skal stå mellem elektroden og strømspyddet, ikke bag det."]),
    m("9.1", "Tegn Wheatstones målebro med den ukendte modstand Rx.", "Hvilken målebro er rigtigt koblet?",
      [wheatstone(0), "Nulinstrumentet sidder i diagonalen. I balance går der ingen strøm i det, og Rx = R2 · R3 / R4."],
      [wheatstone(1), "Instrumentet sidder i serie med forsyningen. Der går altid strøm, så broen kan ikke afbalanceres på 0."],
      [wheatstone(2), "Instrumentet måler kun over Rx. Det skal sidde mellem de to midtpunkter i broen."]),
    m("10.1", "Tegn diagrammet for tomgangsforsøget.", "Hvilken opstilling er tomgangsforsøget?",
      [trafoForsoeg(0), "Nominel spænding på primærsiden og åben sekundærside. Du måler U1, I0 og P0, som er jerntabet."],
      [trafoForsoeg(1), "Det er kortslutningsforsøget, hvor spændingen skrues op fra 0, til strømmen er nominel."],
      [trafoForsoeg(2), "Kortsluttet sekundærside ved fuld spænding giver en kæmpe kortslutningsstrøm og ødelægger udstyret."]),
    m("10.2", "Skitsér tomgangstabet P0 som funktion af spændingen.", "Hvordan afhænger P0 af spændingen?",
      [kvadrat(0, "U", "P0"), "Tabet følger spændingen i anden. Halv spænding giver en fjerdedel af tabet."],
      [kvadrat(1, "U", "P0"), "Tabet er ikke ligefrem proportionalt med spændingen. Det følger U²."],
      [kvadrat(2, "U", "P0"), "Tabet er konstant ved varierende last, men ikke ved varierende spænding."]),
    m("10.4", "Tegn det ækvivalentskema, du regner med ved tomgangsforsøget.", "Hvilket skema bruges ved tomgang?",
      [trafoSkema(0), "Kun tværgrenen. Tomgangsstrømmen er så lille, at der næsten ikke er spændingsfald over R1 og X1."],
      [trafoSkema(1), "Seriegrenen alene bruges ved kortslutningsforsøget."],
      [trafoSkema(2), "Det er det fulde skema. Ved tomgang ses der bort fra R1 og X1, fordi strømmen kun er få procent af IN."]),
    m("11.1", "Tegn diagrammet for kortslutningsforsøget.", "Hvilken opstilling er kortslutningsforsøget?",
      [trafoForsoeg(1), "Sekundærsiden kortsluttes, og spændingen skrues op fra 0, til strømmen er nominel. Pk er kobbertabet."],
      [trafoForsoeg(2), "Sekundærsiden er rigtigt kortsluttet, men der må aldrig sættes nominel spænding på."],
      [trafoForsoeg(0), "Det er tomgangsforsøget med åben sekundærside. Det giver jerntabet."]),
    m("11.2", "Skitsér kobbertabet som funktion af belastningsgraden x.", "Hvordan afhænger kobbertabet af lasten?",
      [kvadrat(0, "x = I / IN", "PCu"), "PCu = x² · Pk. Halv last giver en fjerdedel af kobbertabet."],
      [kvadrat(1, "x = I / IN", "PCu"), "Tabet følger strømmen i anden, ikke strømmen selv."],
      [kvadrat(2, "x = I / IN", "PCu"), "Det er jerntabet, der er konstant, når lasten ændrer sig."]),
    m("11.5", "Tegn vektordiagrammet for transformeren ved induktiv last med U2 lodret.", "Hvilket vektordiagram er rigtigt?",
      [kapp(0), "I · R ligger i strømmens retning, og jI · X ligger 90° foran. U1 er summen og bliver længere end U2."],
      [kapp(1), "I · R og jI · X har byttet retning. Det er spændingen over R, der er i fase med strømmen."],
      [kapp(2), "Spændingsfaldene er trukket fra. U1 = U2 + I · R + jI · X, så U1 skal være længst."]),
    m("12.1", "Tegn urdiagrammet for en Dyn5.", "Hvilket ur viser koblingsciffer 5?",
      [ciffer(5), "Den lille vektor peger på kl. 5. Den er 5 · 30° = 150° bagud."],
      [ciffer(7), "Det er ciffer 7, altså 210° bagud. Vinklen regnes med uret fra kl. 12."],
      [ciffer(11), "Det er ciffer 11, altså 330° bagud eller 30° foran."]),
    m("12.4", "Tegn viklingerne i en D/Y-koblet transformer med nul.", "Hvilken tegning viser D/Y med 230 V til rådighed?",
      [trekantStjerne(0), "Trekant på primærsiden og stjerne med nul på sekundærsiden. Det giver både 400 V og 230 V."],
      [trekantStjerne(1), "Det er Y/D. Trekanten på sekundærsiden har intet nulpunkt."],
      [trekantStjerne(2), "Koblingen er D/Y, men nullen er ikke ført ud, så der er ingen 230 V."]),
    m("12.5", "Skitsér strømmen, når en transformer kobles ind i det værste øjeblik.", "Hvilken kurve viser inrush?",
      [inrush(0), "Høje, ensidige strømspidser, fordi jernet mættes i den ene retning. De dør ud i løbet af kort tid."],
      [inrush(1), "Det er en stationær strøm. Inrush er størst i starten og falder."],
      [inrush(2), "Strømmen vokser. Inrush er omvendt størst i den første halvperiode."]),
    m("13.2", "Vis, hvordan faserne byttes, når en Dyn5 og en Dyn11 skal køre parallelt.", "Hvilken sammenkobling giver 0 V mellem klemmerne?",
      [parallel(0), "To faser byttes på primærsiden og to på sekundærsiden af den ene transformer. Byttes B og C på primærsiden, er det a og c på sekundærsiden. Mål altid 0 V, før der samles."],
      [parallel(1), "Bytning kun på primærsiden giver ikke samme fasefølge på de to sekundærsider."],
      [parallel(2), "Uden bytning er der 180° mellem de to sekundærspændinger, og samling giver kortslutning."]),
    m("13.4", "Vis på vektordiagrammet, hvilken fejl den tilnærmede formel laver.", "Hvad er den tilnærmede ΔU på diagrammet?",
      [projektion(0), "Formlen måler kun langs U2's retning. Det rigtige ΔU findes ved at dreje U1 ned på aksen med en passer og er lidt større."],
      [projektion(1), "ΔU er ikke længden af I · Z. Det giver for stort et tal, medmindre vinklerne passer."],
      [projektion(2), "Den del, der ligger på tværs af U2, er netop den, formlen ser bort fra."]),
    m("14.3", "Tegn de primære linjestrømme ved en 1-faset kortslutning på en Dyn.", "Hvordan fordeler strømmen sig på primærsiden?",
      [primaer(0), "Fejlstrømmen løber i én primærvikling, som ligger mellem to linjer. Derfor går der strøm i to linjer og 0 i den tredje."],
      [primaer(1), "Strømmen skal både ind og ud af viklingen, så den kan ikke gå i kun én linje."],
      [primaer(2), "Lige meget strøm i alle tre linjer hører til en 3-faset kortslutning."]),
    m("15.1", "Tegn synkronoskopet i det øjeblik, du kobler ind.", "Hvornår må generatoren kobles ind?",
      [synkronoskop(0), "Viseren går langsomt med uret, og du kobler ind lige før kl. 12. Så er generatoren lidt hurtigere og leverer straks P."],
      [synkronoskop(1), "Kl. 6 er spændingerne 180° forskudt. Det svarer til en kraftig kortslutning."],
      [synkronoskop(2), "Mod uret er generatoren for langsom. Den ville blive trukket af nettet som motor."]),
    m("15.4", "Vis med spændingsdiagram, hvad der sker, når du magnetiserer mere. U er lodret.", "Hvad gør mere magnetisering på et stift net?",
      [drift("Q"), "E bliver længere, men spidsen bliver på samme lodrette linje, fordi P er uændret. Generatoren leverer mere Q."],
      [drift("P"), "Her er E lige lang og lastvinklen større. Det sker, når drivmaskinen giver mere moment, og ændrer P."],
      [drift("Q-"), "E er blevet kortere. Det er mindre magnetisering, og generatoren leverer mindre Q."]),
    m("15.6", "Tegn statiklinjen, og vis, hvad frekvensen gør ved en aflastning.", "Hvad sker der med frekvensen ved aflastning?",
      [statik(0), "Linjen falder med lasten. Når lasten forsvinder, går punktet op ad linjen, og frekvensen stiger."],
      [statik(1), "Linjen vender forkert. Med statik falder frekvensen, når P stiger."],
      [statik(2), "Uændret frekvens er isokron drift med statik 0 %. Her er statikken 6 %."]),
    m("16.2", "Vis med spændingsdiagram, hvad der sker, når drivmaskinen giver mere moment. U er lodret.", "Hvad gør mere drivmoment på et stift net?",
      [drift("P"), "E er lige lang, men lastvinklen vokser. Generatoren leverer mere P."],
      [drift("Q"), "E er blevet længere ved samme P. Det er magnetiseringen, der er skruet op, og det ændrer Q."],
      [drift("P-"), "Lastvinklen er blevet mindre. Det er mindre drivmoment og mindre P."]),
    m("17.4", "Tegn spændingen som funktion af den reaktive last med spændingsstatik.", "Hvilken linje viser spændingsstatik?",
      [linjeStatik(0, "Q", "U"), "Spændingen falder lidt, når generatoren leverer mere Q. Det gør, at generatorerne deler Q stabilt."],
      [linjeStatik(1, "Q", "U"), "Stiger spændingen med Q, tager den ene generator mere og mere, og fordelingen bliver ustabil."],
      [linjeStatik(2, "Q", "U"), "Konstant spænding er statik 0 %. Så er der intet, der bestemmer, hvordan Q deles."]),
    m("17.6", "Tegn frekvensen som funktion af P ved isokron drift.", "Hvilken linje er isokron drift?",
      [linjeStatik(2, "P", "frekvens"), "Statik 0 %: frekvensen er den samme ved al last."],
      [linjeStatik(0, "P", "frekvens"), "Det er almindelig frekvensstatik, hvor frekvensen falder 3–5 % ved fuld last."],
      [linjeStatik(1, "P", "frekvens"), "Stigende frekvens med lasten er ustabilt og bruges ikke."]),
    m("18.1", "Tegn frekvensomformerens tre dele i rækkefølge, og sæt navne på.", "Hvilken rækkefølge er rigtig?",
      [fo(["Ensretter", "Mellemkreds", "Vekselretter"]), "AC fra nettet ensrettes, mellemkredsen udglatter til ca. 565 V DC, og vekselretteren laver ny AC med PWM."],
      [fo(["Vekselretter", "Mellemkreds", "Ensretter"]), "Så skulle vekselretteren lave AC af AC, og motoren ville få DC."],
      [fo(["Ensretter", "Vekselretter", "Mellemkreds"]), "Mellemkredsen skal udglatte jævnspændingen, før vekselretteren bruger den."], true),
    m("18.2", "Skitsér netstrømmen til en frekvensomformer sammen med spændingen.", "Hvordan ser strømmen fra nettet ud?",
      [stroem(0), "Korte pulser omkring toppene. Dioderne leder kun, når netspændingen er højere end kondensatorens."],
      [stroem(1), "En ren sinusstrøm hører til en lineær last som en modstand."],
      [stroem(2), "Pulserne ligger ved nulgennemgangene. Der er spændingen lavest, og dioderne spærrer."]),
    m("19.4", "Tegn et snit gennem rotoren i en reluktansmotor.", "Hvilken rotor hører til reluktansmotoren?",
      [rotor(0), "Lamineret jern med luftspalter og ingen viklinger eller magneter. d-aksen har lav reluktans og q-aksen høj."],
      [rotor(1), "Det er kortslutningsrotoren i en asynkronmotor. Den har strøm i stavene og dermed rotortab."],
      [rotor(2), "Det er en permanentmagnetmotor. Reluktansmotoren har ingen magneter."]),
  ];

  /* ---------- regneopgaver: ét sæt måletal pr. forsøgsopstilling ---------- */
  const mellem = (a, b, trin = 1) => { const n = Math.round((b - a) / trin), d = (String(trin).split(".")[1] || "").length; return +(a + Math.floor(Math.random() * (n + 1)) * trin).toFixed(d); };
  const valg = l => l[Math.floor(Math.random() * l.length)];
  const tal = (x, d = 1) => x.toLocaleString("da-DK", { minimumFractionDigits: d, maximumFractionDigits: d });
  const v3 = Math.sqrt(3), rad = Math.PI / 180;
  // felt: [navn, facit, enhed, decimaler, tolerance i procent (standard 2)]
  const REGN = {
    1: () => { const R = mellem(80, 200, 10), If = 400 / v3 / R, Id = v3 * 400 / R, Py = 3 * R * If * If; return { q: "Tre ens modstande måles til den samme værdi. Nettet er 3 × 400 V.", givet: [["R pr. gren", R + " Ω"], ["U_L", "400 V"]],
      felter: [["Linjestrøm i stjerne", If, "A", 2], ["Linjestrøm i trekant", Id, "A", 2], ["Effekt i stjerne", Py, "W", 0], ["Effekt i trekant", 3 * Py, "W", 0]],
      trin: [`Stjerne: U_f = 400 / √3 = 231 V og I_L = I_f = 231 / ${R} = ${tal(If, 2)} A`, `Trekant: I_f = 400 / ${R} = ${tal(400 / R, 2)} A og I_L = √3 · I_f = ${tal(Id, 2)} A`, `P_Y = √3 · U_L · I_L · cos φ = √3 · 400 · ${tal(If, 2)} · 1 = ${tal(Py, 0)} W`, `P_Δ = 3 · P_Y = ${tal(3 * Py, 0)} W`] }; },
    2: () => { let R = [mellem(120, 340, 20), mellem(120, 340, 20), mellem(120, 340, 20)]; while (Math.max(...R) < 1.4 * Math.min(...R)) R = R.map(() => mellem(120, 340, 20)); const U = 400 / v3, g = [0, -120, 120], Y = R.map(r => 1 / r), s = Y[0] + Y[1] + Y[2], re = Y.reduce((a, y, i) => a + y * U * Math.cos(g[i] * rad), 0) / s, im = Y.reduce((a, y, i) => a + y * U * Math.sin(g[i] * rad), 0) / s, f = g.map(x => Math.hypot(U * Math.cos(x * rad) - re, U * Math.sin(x * rad) - im));
      return { q: "Tre forskellige modstande i stjerne uden nul på 3 × 400 V.", givet: R.map((r, i) => [`R_${i + 1}`, r + " Ω"]), felter: [["Forskydningen U_N'N", Math.hypot(re, im), "V", 1, 3], ["Spænding over R_1", f[0], "V", 0], ["Spænding over R_2", f[1], "V", 0], ["Spænding over R_3", f[2], "V", 0]],
        trin: [`U_N'N = (U_1·Y_1 + U_2·Y_2 + U_3·Y_3) / (Y_1 + Y_2 + Y_3) med Y = 1 / R og vinklerne 0°, −120° og 120°`, `U_N'N = ${tal(re, 1)} ${im < 0 ? "−" : "+"} j${tal(Math.abs(im), 1)} V, altså ${tal(Math.hypot(re, im), 1)} V`, `U_1 − U_N'N = ${tal(f[0], 0)} V, U_2 − U_N'N = ${tal(f[1], 0)} V og U_3 − U_N'N = ${tal(f[2], 0)} V`] }; },
    3: () => { const U = mellem(380, 410, 5), n = mellem(1380, 1470, 10); return { q: "Generatoren er 4-polet og kører i tomgang. Magnetiseringsstrømmen holdes konstant, mens omdrejningstallet falder.", givet: [["U ved 1.500 o/min", U + " V"], ["Nyt omdrejningstal", tal(n, 0) + " o/min"]], felter: [["Ny tomgangsspænding", U * n / 1500, "V", 0, 1], ["Ny frekvens", n / 30, "Hz", 1, .5]], trin: [`E = k · Φ · n, og Φ er uændret, så E følger n`, `E = ${U} · ${n} / 1500 = ${tal(U * n / 1500, 0)} V`, `f = p · n / 60 = 2 · ${n} / 60 = ${tal(n / 30, 1)} Hz`] }; },
    4: () => { const I = mellem(2, 5, .5), X = mellem(12, 20), c = valg([.7, .8, .9]), s = Math.sqrt(1 - c * c), a = 230 + I * X * s, b = I * X * c, e = Math.hypot(a, b); return { q: "Generatoren er stjernekoblet og belastes induktivt. Regn pr. fase, og se bort fra R.", givet: [["U_f", "230 V"], ["I", tal(I, 1) + " A"], ["cos φ", tal(c, 1) + " induktiv"], ["X_s", X + " Ω"]], felter: [["E pr. fase", e, "V", 0], ["Lastvinkel δ", Math.atan2(b, a) / rad, "°", 1, 3]],
      trin: [`I · X_s = ${tal(I, 1)} · ${X} = ${tal(I * X, 1)} V, og sin φ = ${tal(s, 2)}`, `E = √((U_f + I · X_s · sin φ)² + (I · X_s · cos φ)²) = √(${tal(a, 1)}² + ${tal(b, 1)}²) = ${tal(e, 0)} V`, `tan δ = ${tal(b, 1)} / ${tal(a, 1)}, så δ = ${tal(Math.atan2(b, a) / rad, 1)}°`] }; },
    5: () => { const n = mellem(1410, 1450, 5), M = mellem(6, 10, .5), P2 = M * 2 * Math.PI * n / 60, eta = mellem(.74, .82, .01), W = Math.round(P2 / eta / 3), P1 = 3 * W, I = +(P1 / (v3 * 400 * mellem(.74, .84, .01))).toFixed(2); return { q: "Motoren kører på 3 × 400 V, og effekten måles med ét wattmeter til nul.", givet: [["W", W + " W"], ["I", tal(I, 2) + " A"], ["M", tal(M, 1) + " Nm"], ["n", tal(n, 0) + " o/min"]], felter: [["Optaget effekt P_1", P1, "W", 0, 1], ["Akseleffekt P_2", P2, "W", 0], ["Virkningsgrad", P2 / P1 * 100, "%", 1], ["cos φ", P1 / (v3 * 400 * I), "", 2]],
      trin: [`P_1 = 3 · W = 3 · ${W} = ${tal(P1, 0)} W`, `P_2 = M · 2π · n / 60 = ${tal(M, 1)} · 2π · ${n} / 60 = ${tal(P2, 0)} W`, `η = P_2 / P_1 = ${tal(P2 / P1 * 100, 1)} %`, `cos φ = P_1 / (√3 · U · I) = ${tal(P1, 0)} / (√3 · 400 · ${tal(I, 2)}) = ${tal(P1 / (v3 * 400 * I), 2)}`] }; },
    6: () => { const S = mellem(1800, 3000, 100), f = Math.acos(mellem(.7, .85, .01)), a = Math.round(S / v3 * Math.cos(30 * rad + f)), b = Math.round(S / v3 * Math.cos(30 * rad - f)), P = a + b, Q = v3 * (b - a); return { q: "Motoren måles med to wattmetre i Aron-kobling. Lasten er symmetrisk.", givet: [["W_1", a + " W"], ["W_2", b + " W"]], felter: [["Optaget effekt P", P, "W", 0, 1], ["Reaktiv effekt Q", Q, "var", 0], ["cos φ", P / Math.hypot(P, Q), "", 2]], trin: [`P = W_1 + W_2 = ${a} + ${b} = ${tal(P, 0)} W`, `Q = √3 · (W_2 − W_1) = √3 · ${b - a} = ${tal(Q, 0)} var`, `cos φ = P / √(P² + Q²) = ${tal(P / Math.hypot(P, Q), 2)}`] }; },
    7: () => { const P1 = mellem(1600, 2100, 10), I = mellem(3.2, 4, .1), Rm = mellem(5, 8, .2), P0 = mellem(150, 220, 10), n = mellem(1410, 1450, 5), Rf = Rm / 2, c1 = 3 * I * I * Rf, d = P1 - c1 - P0, s = (1500 - n) / 1500, c2 = s * d; return { q: "Motoren er 4-polet, stjernekoblet og kører på 50 Hz. Brug den forenklede model.", givet: [["P_1", tal(P1, 0) + " W"], ["I", tal(I, 1) + " A"], ["R målt mellem to klemmer", tal(Rm, 1) + " Ω"], ["P_0", P0 + " W"], ["n", tal(n, 0) + " o/min"]], felter: [["Statorens kobbertab", c1, "W", 0], ["Luftgabseffekt P_δ", d, "W", 0], ["Rotorens kobbertab", c2, "W", 0, 4], ["Akseleffekt P_2", d - c2, "W", 0]],
      trin: [`R_fase = R_mål / 2 = ${tal(Rf, 2)} Ω, og P_Cu1 = 3 · I² · R_fase = 3 · ${tal(I, 1)}² · ${tal(Rf, 2)} = ${tal(c1, 0)} W`, `P_δ = P_1 − P_Cu1 − P_0 = ${tal(d, 0)} W`, `s = (1500 − ${n}) / 1500 = ${tal(s * 100, 1)} %, og P_Cu2 = s · P_δ = ${tal(c2, 0)} W`, `P_2 = P_δ − P_Cu2 = ${tal(d - c2, 0)} W`] }; },
    8: () => { const b = mellem(12, 40, .1), g = valg([.006, .009, .02, .03]), r = [b * (1 - g), b, b * (1 + g)].map(x => +x.toFixed(1)), mi = Math.min(...r), ma = Math.max(...r), a = (ma - mi) / mi * 100, m3 = (r[0] + r[1] + r[2]) / 3; return { q: "Jordmodstanden er målt med spændingsspyddet tre steder.", givet: [["R ved 55 %", tal(r[0]) + " Ω"], ["R ved 60 %", tal(r[1]) + " Ω"], ["R ved 65 %", tal(r[2]) + " Ω"]], felter: [["Afvigelse", a, "%", 1, 6], ["Middelværdi", m3, "Ω", 1, 1]], trin: [`(R_max − R_min) / R_min · 100 = (${tal(ma)} − ${tal(mi)}) / ${tal(mi)} · 100 = ${tal(a)} %`, `Middel = ${tal(m3)} Ω`, a <= 3 ? "Afvigelsen er højst 3 %, så målingen kan godkendes." : "Afvigelsen er over 3 %, så målingen kan ikke godkendes. Fordobl afstanden a, og mål igen."] }; },
    9: () => { const A = mellem(15, 35, 1), Bb = mellem(20, 45, 1), Cc = mellem(20, 50, 1), p = valg([1, 2, 3]), c = valg([2, 3, 5]); return { q: "Tre elektroder A, B og C er målt to og to. Beregn også tolerancen på en visning af R_A.", givet: [["R_AB", A + Bb + " Ω"], ["R_AC", A + Cc + " Ω"], ["R_BC", Bb + Cc + " Ω"], ["Tolerance", `${p} % + ${c} cifre, opløsning 0,1 Ω`]], felter: [["R_A", A, "Ω", 1, 1], ["R_B", Bb, "Ω", 1, 1], ["Tolerance på R_A", p / 100 * A + c * .1, "Ω", 2, 4]], trin: [`R_A = (R_AB + R_AC − R_BC) / 2 = (${A + Bb} + ${A + Cc} − ${Bb + Cc}) / 2 = ${A} Ω`, `R_B = (R_AB + R_BC − R_AC) / 2 = ${Bb} Ω`, `ΔR = p / 100 · R + c · opløsning = ${p} / 100 · ${A} + ${c} · 0,1 = ${tal(p / 100 * A + c * .1, 2)} Ω`] }; },
    10: () => { const I = mellem(.2, .5, .01), S = v3 * 400 * I, P = Math.round(S * mellem(.2, .4, .01)), Q = Math.sqrt(S * S - P * P); return { q: "Tomgangsforsøg på en 3-faset transformer i stjerne på 3 × 400 V.", givet: [["U_1", "400 V"], ["I_0", tal(I, 2) + " A"], ["P_0", P + " W"]], felter: [["cos φ_0", P / S, "", 2, 4], ["R_Fe pr. fase", 160000 / P, "Ω", 0], ["X_h pr. fase", 160000 / Q, "Ω", 0]], trin: [`S_0 = √3 · U_1 · I_0 = ${tal(S, 0)} VA, og cos φ_0 = P_0 / S_0 = ${tal(P / S, 2)}`, `R_Fe = U_f² / (P_0 / 3) = 231² / ${tal(P / 3, 1)} = ${tal(160000 / P, 0)} Ω`, `Q_0 = √(S_0² − P_0²) = ${tal(Q, 0)} var, og X_h = U_f² / (Q_0 / 3) = ${tal(160000 / Q, 0)} Ω`] }; },
    11: () => { const U = mellem(14, 24, 1), I = mellem(3, 6, .5), S = v3 * U * I, c = mellem(.6, .85, .01), P = Math.round(S * c), Z = U / v3 / I, k = P / S, R = Z * k, X = Z * Math.sqrt(1 - k * k), d = I * (R * .8 + X * .6); return { q: "Kortslutningsforsøg på en 3-faset transformer. Regn pr. fase, stjerne.", givet: [["U_1k", U + " V"], ["I_1N", tal(I, 1) + " A"], ["P_k", P + " W"]], felter: [["Z_1", Z, "Ω", 2, 3], ["R_1", R, "Ω", 2, 3], ["X_1", X, "Ω", 2, 4], ["ΔU pr. fase ved I_1N og cos φ = 0,8 ind.", d, "V", 1, 3]], trin: [`Z_1 = (U_1k / √3) / I_1N = ${tal(Z, 2)} Ω`, `cos φ_k = P_k / (√3 · U_1k · I_1N) = ${tal(k, 2)}`, `R_1 = Z_1 · cos φ_k = ${tal(R, 2)} Ω og X_1 = Z_1 · sin φ_k = ${tal(X, 2)} Ω`, `ΔU ≈ I · (R · cos φ + X · sin φ) = ${tal(I, 1)} · (${tal(R, 2)} · 0,8 + ${tal(X, 2)} · 0,6) = ${tal(d, 1)} V`] }; },
    12: () => { const k = valg([1, 5, 7, 11]), u = mellem(40, 70, 5), b = v2(150, 100), c = v2(210, 100), sb = v2(150 + 30 * k, u), sc = v2(210 + 30 * k, u), d = (p, q) => Math.round(Math.hypot(p[0] - q[0], p[1] - q[1])); return { q: "A og a er forbundet, og der er sat 100 V på primærsiden. Tegn trekanterne i målestok med passer, og find cifferet.", givet: [["U_AB", "100 V"], ["U_ab", u + " V"], ["B–b", d(b, sb) + " V"], ["B–c", d(b, sc) + " V"], ["C–b", d(c, sb) + " V"], ["C–c", d(c, sc) + " V"]], felter: [["Koblingsciffer", k, "", 0, .1], ["Vinkel bagud", 30 * k, "°", 0, 1]], trin: ["Tegn trekanten A, B, C med siden 100 V, fx 10 cm", "Slå cirkler fra B og C med de målte spændinger. Skæringerne giver b og c", `Vinklen fra A–B til a–b er ${30 * k}° med uret, og ${30 * k} / 30 = ${k}`] }; },
    13: () => { const I = mellem(20, 60, 5), R = mellem(.1, .4, .02), X = mellem(.1, .5, .02), c = .8, s = .6, d = I * (R * c + X * s), a = 230 + d, b = I * (X * c - R * s), U1 = Math.hypot(a, b); return { q: "Sammenlign den tilnærmede formel med definitionen. Regn pr. fase.", givet: [["U_2", "230 V"], ["I", I + " A"], ["R", tal(R, 2) + " Ω"], ["X", tal(X, 2) + " Ω"], ["cos φ", "0,8 induktiv"]], felter: [["ΔU, tilnærmet", d, "V", 2, 1], ["ΔU efter definitionen", U1 - 230, "V", 2, 1]], trin: [`Tilnærmet: ΔU ≈ I · (R · cos φ + X · sin φ) = ${tal(d, 2)} V`, `Den tværgående del er I · (X · cos φ − R · sin φ) = ${tal(b, 2)} V`, `U_1 = √((230 + ${tal(d, 2)})² + ${tal(Math.abs(b), 2)}²) = ${tal(U1, 2)} V, så ΔU = ${tal(U1 - 230, 2)} V`, `Fejlen er ${tal(U1 - 230 - d, 2)} V. Regn med mindst to decimaler, ellers forsvinder forskellen`] }; },
    14: () => { const S = valg([100, 200, 315, 400, 630, 800]), e = valg([4, 5, 6]), I = S * 1000 / v3 / 400, k = I * 100 / e / 1000; return { q: "Dyn-transformer med stiv forsyning og fejl direkte på klemmerne.", givet: [["S_N", S + " kVA"], ["U_2N", "400 V"], ["e_k", e + " %"]], felter: [["Mærkestrøm I_N", I, "A", 0], ["I_k3", k, "kA", 2], ["I_k2", k * v3 / 2, "kA", 2], ["I_k1", k, "kA", 2]], trin: [`I_N = S_N / (√3 · U_N) = ${S}.000 / (√3 · 400) = ${tal(I, 0)} A`, `I_k3 = I_N · 100 / e_k = ${tal(k, 2)} kA`, `I_k2 = (√3 / 2) · I_k3 = ${tal(k * v3 / 2, 2)} kA`, `I_k1 ≈ I_k3 = ${tal(k, 2)} kA på klemmerne`] }; },
    15: () => { const s = mellem(3, 6), f = valg([50, 60]), p = valg([.6, .7, .75, .8]), a = f + s * f * p / 100, b = f + s * f * (p - .25) / 100; return { q: "Generatoren kører ved mærkefrekvens og aflastes pludseligt.", givet: [["S_f", s + " %"], ["f = f_N", f + " Hz"], ["P før", tal(p, 2) + " · P_N"]], felter: [["Frekvens efter aflastning til 0", a, "Hz", 2, .15], ["Frekvens efter aflastning til 0,25 · P_N", b, "Hz", 2, .15]], trin: [`f_ny = f + S_f / 100 · f_N · (P_før − P_efter) / P_N`, `Til 0: ${f} + ${tal(s / 100, 2)} · ${f} · ${tal(p, 2)} = ${tal(a, 2)} Hz`, `Til 0,25: ${f} + ${tal(s / 100, 2)} · ${f} · ${tal(p - .25, 2)} = ${tal(b, 2)} Hz`] }; },
    16: () => { const I = mellem(2, 5, .5), c = valg([.7, .8, .9]), X = mellem(12, 20), s = Math.sqrt(1 - c * c), P = v3 * 400 * I * c, Q = v3 * 400 * I * s, U = 400 / v3, E = Math.round(Math.hypot(U + I * X * s, I * X * c)), d = Math.asin(P * X / (3 * E * U)) / rad; return { q: "Generatoren kører på 3 × 400 V-nettet og leverer både P og Q.", givet: [["I", tal(I, 1) + " A"], ["cos φ", tal(c, 1) + " induktiv"], ["X_s", X + " Ω"], ["E pr. fase", E + " V"]], felter: [["P", P, "W", 0], ["Q", Q, "var", 0], ["Lastvinkel δ", d, "°", 1, 3]], trin: [`P = √3 · U · I · cos φ = ${tal(P, 0)} W`, `Q = √3 · U · I · sin φ = ${tal(Q, 0)} var`, `sin δ = P · X_s / (3 · E · U_f) = ${tal(P, 0)} · ${X} / (3 · ${E} · 231) = ${tal(P * X / (3 * E * U), 3)}, så δ = ${tal(d, 1)}°`] }; },
    17: () => { const A = valg([400, 500, 600]), Bb = valg([200, 250, 300]), l = mellem(.5, .9, .05), P = Math.round((A + Bb) * l), t = mellem(51, 52.5, .1); return { q: "To generatorer med samme statik og samme tomgangsfrekvens kører parallelt i ø-drift på 50 Hz.", givet: [["P_NA", A + " kW"], ["P_NB", Bb + " kW"], ["Samlet last", P + " kW"], ["f i tomgang", tal(t) + " Hz"], ["f ved fuld last", "50,0 Hz"]], felter: [["Frekvensstatik", (t - 50) * 2, "%", 1, 2], ["Last på A", P * A / (A + Bb), "kW", 0], ["Last på B", P * Bb / (A + Bb), "kW", 0]], trin: [`S_f = (f_tomgang − f_fuldlast) / f_N · 100 = ${tal((t - 50) * 2)} %`, `P_A = P · P_NA / (P_NA + P_NB) = ${tal(P * A / (A + Bb), 0)} kW`, `P_B = ${tal(P * Bb / (A + Bb), 0)} kW`] }; },
    18: () => { const a = mellem(1.8, 3, .1), b = +(a * mellem(.4, .65, .05)).toFixed(2), c = +(a * mellem(.2, .4, .05)).toFixed(2), h = Math.hypot(b, c), r = Math.hypot(a, h), f = valg([.95, .97, .98]); return { q: "Strømmen til frekvensomformeren er målt med THD-meteret.", givet: [["I_1", tal(a, 1) + " A"], ["I_5", tal(b, 2) + " A"], ["I_7", tal(c, 2) + " A"], ["cos φ_1", tal(f, 2)]], felter: [["THDi", h / a * 100, "%", 1], ["I_RMS", r, "A", 2], ["PF", f * a / r, "", 2]], trin: [`√(I_5² + I_7²) = ${tal(h, 2)} A, og THD_i = ${tal(h, 2)} / ${tal(a, 1)} · 100 = ${tal(h / a * 100, 1)} %`, `I_RMS = √(I_1² + ${tal(h, 2)}²) = ${tal(r, 2)} A`, `PF = cos φ_1 · I_1 / I_RMS = ${tal(f * a / r, 2)}`] }; },
    19: () => { const n = valg([1200, 1350, 1500]), M = mellem(4, 9, .5), P2 = M * 2 * Math.PI * n / 60, ud = Math.round(P2 / mellem(.82, .9, .01)), ind = Math.round(ud / mellem(.93, .97, .01)); return { q: "Frekvensomformer med reluktansmotor på belastningsbænken.", givet: [["P ind i FO", ind + " W"], ["P ud af FO", ud + " W"], ["M", tal(M, 1) + " Nm"], ["n", tal(n, 0) + " o/min"]], felter: [["Akseleffekt", P2, "W", 0], ["Virkningsgrad, FO", ud / ind * 100, "%", 1, 1], ["Virkningsgrad, motor", P2 / ud * 100, "%", 1], ["Samlet virkningsgrad", P2 / ind * 100, "%", 1]], trin: [`P_2 = M · 2π · n / 60 = ${tal(P2, 0)} W`, `η_FO = ${ud} / ${ind} = ${tal(ud / ind * 100, 1)} %`, `η_motor = ${tal(P2, 0)} / ${ud} = ${tal(P2 / ud * 100, 1)} %`, `η_samlet = η_FO · η_motor = ${tal(P2 / ind * 100, 1)} %`] }; },
  };

  // Interaktive modeller fra noterne (noter/el2/modeller.js), som vises sammen med svaret
  const INTER = { "1.3": "stjerne", "1.4": "aron", "2.5": "aron", "4.1": "generator", "4.2": "generator", "6.4": "moment", "7.6": "kompensering", "8.3": "jord", "8.4": "jord", "10.6": "trafoeta", "11.2": "trafoeta", "11.5": "spfald", "12.1": "ciffer", "13.1": "ciffer", "13.4": "spfald", "14.1": "kortslut", "15.1": "synkronoskop", "16.1": "synkronoskop", "18.3": "thd" };
  // Formler til regneopgaven: laboratorium -> emnets noter
  const NOTER = { 1: "trefaset", 2: "generator", 3: "asynkron", 4: "jording", 5: "transformer", 6: "kortslutning", 7: "synkronisering", 8: "frekvensomformer" };

  window.TRAEK = { MODELLER, FIG: {}, SPMFIG: {}, NAVNE: {}, REGN, INTER, NOTER };
})();
