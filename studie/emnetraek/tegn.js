/* Maskinenoter: byggeklodser til tegningerne i emnetrækket (SVG som tekst). Bruges af <fag>/modeller.js. */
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

  window.TEGN = { C, W, H, esc, r1, S, T, hoved, L, R, O, D, B, akser, kurve, E, M, kaede };
})();
