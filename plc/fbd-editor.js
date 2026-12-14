/* Maskinenoter PLC-simulator: FBD-editoren. Blokkene stilles automatisk op i søjler efter dataflowet.
   Indgange forbindes ved at trække en ledning fra en udgang (●) til en indgang, eller ved at skrive et tag i feltet.
   Valg: { type: "blok", i } | { type: "oref", i } | { type: "ingen" } */
(function (root) {
  "use strict";
  const PLC = root.PLC, BL = PLC.BLOKKE;
  const BW = 146, PIN = 19, HEAD = 38, IRW = 112, OW = 128, GAP = 46;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kopi = o => JSON.parse(JSON.stringify(o));
  const basis = s => String(s || "").split(".")[0].toLowerCase();
  const erTal = s => /^-?\d+(\.\d+)?$/.test(String(s).trim());

  class FbdEditor {
    constructor(opt) {
      this.el = opt.el; this.props = opt.props; this.tags = opt.tags; this.onAendring = opt.onAendring || (() => {});
      this.kilde = { blokke: [], udgange: [] };
      this.valgt = { type: "ingen" };
      this.fortryd = []; this.gentag = []; this.fejl = [];
      this.el.addEventListener("click", e => { if (this.netTrukket) { this.netTrukket = false; return; } this.klik(e); });
      this.el.addEventListener("pointerdown", e => this.startLedning(e));
      this.ro = new ResizeObserver(() => { const w = this.el.clientWidth; if (w && Math.abs(w - (this.sidstW || 0)) > 4) { this.sidstW = w; this.tegn(); } });
      this.ro.observe(this.el);
    }
    saet(kilde, nulstil = true) {
      this.kilde = kopi(kilde && kilde.blokke ? kilde : { blokke: [], udgange: [] });
      if (nulstil) { this.fortryd = []; this.gentag = []; }
      this.valgt = { type: "ingen" };
      this.tegn();
    }
    gem() { this.fortryd.push(JSON.stringify(this.kilde)); if (this.fortryd.length > 200) this.fortryd.shift(); this.gentag = []; }
    aendret() { this.onAendring(kopi(this.kilde)); this.tegn(); }
    fortrydEn() { if (!this.fortryd.length) return; this.gentag.push(JSON.stringify(this.kilde)); this.kilde = JSON.parse(this.fortryd.pop()); this.retValg(); this.aendret(); }
    gentagEn() { if (!this.gentag.length) return; this.fortryd.push(JSON.stringify(this.kilde)); this.kilde = JSON.parse(this.gentag.pop()); this.retValg(); this.aendret(); }
    retValg() {
      const v = this.valgt;
      if (v.type === "blok" && !this.kilde.blokke[v.i]) this.valgt = { type: "ingen" };
      if (v.type === "oref" && !this.kilde.udgange[v.i]) this.valgt = { type: "ingen" };
    }

    /* ---------- Handlinger ---------- */
    nytId(op) {
      for (let n = 1; ; n++) {
        const id = `${op}_${String(n).padStart(2, "0")}`;
        if (!this.kilde.blokke.some(b => b.id.toLowerCase() === id.toLowerCase()) && !(this.tags() && this.tags().find(id))) return id;
      }
    }
    indsaet(op) {
      const d = BL[op];
      if (!d) return;
      this.gem();
      const b = { id: this.nytId(op), op, ind: {}, par: {} };
      for (const p of d.par) b.par[p] = p === "PRE" ? (op === "CTUD" ? "5" : "1000") : "0";
      const v = this.valgt;
      if (v.type === "blok") { const f = this.kilde.blokke[v.i]; b.ind[d.ind[0]] = `${f.id}.${BL[f.op].ud[0]}`; }
      this.kilde.blokke.push(b);
      this.valgt = { type: "blok", i: this.kilde.blokke.length - 1 };
      this.aendret();
      const f = this.props.querySelector("input[data-pin]");
      if (f) f.focus();
    }
    nyUdgang() {
      this.gem();
      const v = this.valgt, u = { tag: "", kilde: "" };
      if (v.type === "blok") { const f = this.kilde.blokke[v.i]; u.kilde = `${f.id}.${BL[f.op].ud[0]}`; }
      this.kilde.udgange.push(u);
      this.valgt = { type: "oref", i: this.kilde.udgange.length - 1 };
      this.aendret();
      const f = this.props.querySelector("input[data-otag]");
      if (f) f.focus();
    }
    slet() {
      const v = this.valgt;
      if (v.type === "blok") {
        this.gem();
        const [b] = this.kilde.blokke.splice(v.i, 1);
        const id = b.id.toLowerCase();
        for (const x of this.kilde.blokke) for (const p of Object.keys(x.ind)) if (basis(x.ind[p]) === id) x.ind[p] = "";
        for (const u of this.kilde.udgange) if (basis(u.kilde) === id) u.kilde = "";
        this.valgt = { type: "ingen" };
        this.aendret();
      } else if (v.type === "oref") {
        this.gem();
        this.kilde.udgange.splice(v.i, 1);
        this.valgt = { type: "ingen" };
        this.aendret();
      }
    }
    saetInd(i, pin, v, par) {
      const b = this.kilde.blokke[i];
      const m = par ? b.par : b.ind;
      if ((m[pin] || "") === v) return;
      this.gem(); m[pin] = v; this.aendret();
    }
    saetOref(i, felt, v) {
      const u = this.kilde.udgange[i];
      if ((u[felt] || "") === v) return;
      this.gem(); u[felt] = v; this.aendret();
    }
    saetTekst(t) {
      let k;
      try { k = PLC.fbd.fraTekst(t); } catch (e) { return e.message; }
      this.gem(); this.kilde = k; this.valgt = { type: "ingen" }; this.aendret();
      return null;
    }
    tast(e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return false;
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.key.toLowerCase() === "z") { e.shiftKey ? this.gentagEn() : this.fortrydEn(); return true; }
      if (ctrl && e.key.toLowerCase() === "y") { this.gentagEn(); return true; }
      if (e.key === "Delete" || e.key === "Backspace") { this.slet(); return true; }
      return false;
    }
    klik(e) {
      const g = e.target.closest("[data-b],[data-o]");
      if (!g) this.valgt = { type: "ingen" };
      else if (g.dataset.b != null) this.valgt = { type: "blok", i: +g.dataset.b, pin: e.target.closest("[data-ir]") ? e.target.closest("[data-ir]").dataset.ir : null };
      else this.valgt = { type: "oref", i: +g.dataset.o };
      this.tegn();
      if (this.valgt.pin) { const f = this.props.querySelector(`input[data-pin="${this.valgt.pin}"]`); if (f) { f.focus(); f.select(); } }
    }

    /* ---------- Ledninger med musen: træk fra en udgang (●) til en indgang eller en OREF ---------- */
    startLedning(e) {
      const pin = e.target.closest("[data-ud]");
      if (!pin || e.button !== 0) return;
      e.preventDefault();
      const kilde = pin.dataset.ud, svg = this.el.querySelector("svg");
      const pt = (x, y) => { const r = svg.getBoundingClientRect(), k = this.skala || 1; return [(x - r.left) / k, (y - r.top) / k]; };
      const [sx, sy] = [+pin.getAttribute("cx"), +pin.getAttribute("cy")];
      const linje = document.createElementNS("http://www.w3.org/2000/svg", "path");
      linje.setAttribute("class", "ledning-traek");
      svg.appendChild(linje);
      let mål = null;
      const flyt = ev => {
        const [x, y] = pt(ev.clientX, ev.clientY);
        linje.setAttribute("d", `M${sx} ${sy}C${sx + 60} ${sy} ${x - 60} ${y} ${x} ${y}`);
        const u = document.elementFromPoint(ev.clientX, ev.clientY);
        const t = u && u.closest("[data-pinind],[data-o]");
        if (mål && mål !== t) mål.classList.remove("mål");
        mål = t; if (mål) mål.classList.add("mål");
      };
      const slut = () => {
        removeEventListener("pointermove", flyt); removeEventListener("pointerup", slut);
        linje.remove();
        if (mål) mål.classList.remove("mål");
        this.netTrukket = true; setTimeout(() => { this.netTrukket = false; }, 0);
        if (!mål) return;
        if (mål.dataset.pinind) { const [i, p] = mål.dataset.pinind.split(":"); this.valgt = { type: "blok", i: +i }; this.saetInd(+i, p, kilde); }
        else { this.valgt = { type: "oref", i: +mål.dataset.o }; this.saetOref(+mål.dataset.o, "kilde", kilde); }
      };
      addEventListener("pointermove", flyt); addEventListener("pointerup", slut);
    }

    /* ---------- Opstilling ---------- */
    layout() {
      const bl = this.kilde.blokke, ids = new Map(bl.map((b, i) => [b.id.toLowerCase(), i]));
      const dyb = new Array(bl.length).fill(-1), igang = new Set();
      const d = i => {
        if (dyb[i] >= 0) return dyb[i];
        if (igang.has(i)) return 0;
        igang.add(i);
        let m = 0;
        for (const v of Object.values(bl[i].ind || {})) { const j = ids.get(basis(v)); if (j != null && j !== i) m = Math.max(m, d(j) + 1); }
        igang.delete(i);
        return (dyb[i] = m);
      };
      bl.forEach((b, i) => d(i));
      const søjleX = c => 16 + IRW + 22 + c * (BW + IRW + GAP);
      const y = {}, pos = [];
      bl.forEach((b, i) => {
        const def = BL[b.op] || { ind: [], par: [], ud: [] };
        const rk = Math.max(def.ind.length + def.par.length, def.ud.length, 1);
        const h = HEAD + rk * PIN + 6;
        const c = dyb[i];
        const yy = y[c] || 16;
        pos[i] = { x: søjleX(c), y: yy, h, def };
        y[c] = yy + h + 26;
      });
      const maxC = bl.length ? Math.max(...dyb) + 1 : 0;
      const ox = søjleX(maxC) - IRW + 10;
      return { pos, ids, ox, hoejde: Math.max(...Object.values(y), 60) };
    }
    pinY(p, k) { return p.y + HEAD + k * PIN + PIN / 2 - 2; }
    udPin(ref, L) {   // position af en udgangspin, fx "BAND_01.Out"
      const i = L.ids.get(basis(ref));
      if (i == null) return null;
      const b = this.kilde.blokke[i], p = L.pos[i];
      const m = String(ref).split(".")[1] || "";
      const k = p.def.ud.findIndex(x => x.toLowerCase() === m.toLowerCase());
      if (k < 0) return null;
      return [p.x + BW, this.pinY(p, k), b];
    }

    tegn() {
      const L = this.layout(), v = this.valgt;
      let s = "", led = "";
      const tagInfo = n => { const t = this.tags(); const r = t ? t.ref(n) : { fejl: 1 }; return r; };
      const fejlBlok = new Set(this.fejl.map(f => String(f.blok || "").split(".")[0].toLowerCase()));
      this.kilde.blokke.forEach((b, i) => {
        const p = L.pos[i], d = p.def, valgt = v.type === "blok" && v.i === i;
        const pins = [...d.ind.map(n => [n, false]), ...d.par.map(n => [n, true])];
        let indre = "";
        pins.forEach(([n, par], k) => {
          const yy = this.pinY(p, k), kilde = (par ? b.par : b.ind)[n];
          indre += `<text x="${p.x + 8}" y="${yy + 4}" class="pin-navn">${n}</text>`;
          if (par) { indre += `<text x="${p.x + BW / 2 + 6}" y="${yy + 4}" class="pin-par">${esc(kilde || "?")}</text>`; return; }
          indre += `<g data-pinind="${i}:${n}"><circle cx="${p.x}" cy="${yy}" r="7" class="pin-hit"/><circle cx="${p.x}" cy="${yy}" r="3.2" class="pin ind"/></g>`;
          if (!kilde) return;
          const fra = this.udPin(kilde, L);
          if (fra) led += `<path d="M${fra[0]} ${fra[1]}C${fra[0] + 50} ${fra[1]} ${p.x - 50} ${yy} ${p.x} ${yy}" class="ledning" data-v="${esc(kilde)}"/>`;
          else {
            const ukendt = !erTal(kilde) && tagInfo(kilde).fejl;
            led += `<g data-b="${i}" data-ir="${n}" class="iref${ukendt ? " ukendt" : ""}" ${erTal(kilde) ? "" : `data-v="${esc(kilde)}"`}>
              <rect x="${p.x - IRW - 18}" y="${yy - 9}" width="${IRW}" height="18" rx="2"/>
              <text x="${p.x - 24}" y="${yy + 4}" text-anchor="end">${esc(kilde)}</text>
              <line x1="${p.x - 18}" x2="${p.x}" y1="${yy}" y2="${yy}" class="ledning-kort"/></g>`;
          }
        });
        d.ud.forEach((n, k) => {
          const yy = this.pinY(p, k);
          indre += `<text x="${p.x + BW - 8}" y="${yy + 4}" text-anchor="end" class="pin-navn">${n}</text>`;
          if (n === "ACC") indre += `<text x="${p.x + BW + 10}" y="${yy - 4}" class="pin-vaerdi" data-v="${esc(b.id)}.ACC" data-m="tal">0</text>`;
          indre += `<circle cx="${p.x + BW}" cy="${yy}" r="7" class="pin-hit ud" data-ud="${esc(b.id)}.${n}" title="Træk en ledning herfra"/><circle cx="${p.x + BW}" cy="${yy}" r="3.6" class="pin ud" data-v="${esc(b.id)}.${n}" style="pointer-events:none"/>`;
        });
        s += `<g data-b="${i}" class="blok${valgt ? " valgt" : ""}${fejlBlok.has(b.id.toLowerCase()) ? " har-fejl" : ""}">
          <rect x="${p.x}" y="${p.y}" width="${BW}" height="${p.h}" rx="3" class="blok-krop"/>
          <text x="${p.x + BW / 2}" y="${p.y + 15}" text-anchor="middle" class="blok-op">${b.op}</text>
          <text x="${p.x + BW / 2}" y="${p.y + 29}" text-anchor="middle" class="blok-id">${esc(b.id)}</text>
          <line x1="${p.x}" x2="${p.x + BW}" y1="${p.y + 34}" y2="${p.y + 34}" class="blok-streg"/>
          ${indre}</g>`;
      });
      // Udgange (OREF): stilles op i højre søjle, så tæt på kilden som muligt
      let oy = 16;
      const orefs = this.kilde.udgange.map((u, j) => {
        const fra = u.kilde ? this.udPin(u.kilde, L) : null;
        return { u, j, fra, ønsket: fra ? fra[1] - 9 : 1e6 + j };
      }).sort((a, b) => a.ønsket - b.ønsket);
      for (const o of orefs) {
        const y = Math.max(oy, o.ønsket < 1e6 ? o.ønsket : oy), valgt = v.type === "oref" && v.i === o.j;
        oy = y + 30;
        const ukendt = !o.u.tag || tagInfo(o.u.tag).fejl;
        if (o.fra) led += `<path d="M${o.fra[0]} ${o.fra[1]}C${o.fra[0] + 50} ${o.fra[1]} ${L.ox - 50} ${y + 9} ${L.ox} ${y + 9}" class="ledning" data-v="${esc(o.u.kilde)}"/>`;
        else if (o.u.kilde) led += `<g class="iref" data-v="${esc(o.u.kilde)}"><rect x="${L.ox - IRW - 30}" y="${y}" width="${IRW}" height="18" rx="2"/><text x="${L.ox - 36}" y="${y + 13}" text-anchor="end">${esc(o.u.kilde)}</text><line x1="${L.ox - 30}" x2="${L.ox}" y1="${y + 9}" y2="${y + 9}" class="ledning-kort"/></g>`;
        s += `<g data-o="${o.j}" class="oref${valgt ? " valgt" : ""}${ukendt ? " ukendt" : ""}" data-v="${esc(o.u.tag)}">
          <path d="M${L.ox} ${y}h${OW - 10}l10 9l-10 9h-${OW - 10}z" class="oref-krop"/>
          <text x="${L.ox + 8}" y="${y + 13}">${esc(o.u.tag || "? (vælg tag)")}</text></g>`;
      }
      const cw = this.el.clientWidth - 4, W = Math.max(cw, L.ox + OW + 30), H = Math.max(L.hoejde, oy) + 20;
      // Skalér ned (højst til 70 %), så hele diagrammet kan ses uden at rulle sidelæns
      const sk = this.skala = Math.max(0.7, Math.min(1, cw / W)), Hm = Math.max(H, 220);
      const tom = !this.kilde.blokke.length && !this.kilde.udgange.length;
      this.el.innerHTML = `<svg class="fbd-ark" width="${W * sk}" height="${Hm * sk}" viewBox="0 0 ${W} ${Hm}">${led}${s}
        ${tom ? `<text x="24" y="40" class="fbd-tom">Tomt ark. Vælg en blok i værktøjslinjen, fx BAND, og en udgang (OREF).</text>` : ""}</svg>`;
      this.liveEl = [...this.el.querySelectorAll("[data-v]")];
      this.tegnProps();
      this.live();
    }
    live() {
      const t = this.tags();
      if (!t || !this.liveEl) return;
      for (const e of this.liveEl) {
        const r = t.ref(e.dataset.v);
        if (r.fejl) { e.classList.remove("sand"); continue; }
        const v = t.laes(r);
        if (e.dataset.m === "tal") { if (e.textContent !== String(v)) e.textContent = v; continue; }
        e.classList.toggle("sand", v === 1);
      }
    }

    tegnProps() {
      if (this.el.hidden) return;
      const v = this.valgt, P = this.props;
      if (v.type === "blok") {
        const b = this.kilde.blokke[v.i], d = BL[b.op];
        const felt = (p, par) => `<label class="prop-felt"><span>${p}</span><input data-pin="${p}" ${par ? 'data-par="1" inputmode="numeric"' : 'list="dl-FBD"'} value="${esc((par ? b.par : b.ind)[p] || "")}" placeholder="${par ? "0" : "ikke forbundet"}" autocomplete="off" spellcheck="false"></label>`;
        P.innerHTML = `<div class="prop-hoved"><b>${b.op}</b> <span>${esc(b.id)} · ${d.navn}</span> <em>${d.dansk}</em></div>
          <div class="prop-felter">${d.ind.map(p => felt(p, false)).join("")}${d.par.map(p => felt(p, true)).join("")}</div>
          <div class="prop-knapper"><button type="button" data-h="oref" title="Ny udgang fra denne blok">+ OREF</button><button type="button" data-h="slet" class="slet">Slet blok</button></div>`;
      } else if (v.type === "oref") {
        const u = this.kilde.udgange[v.i];
        P.innerHTML = `<div class="prop-hoved"><b>OREF</b> <span>Output Reference</span> <em>Skriver værdien fra en ledning til et tag i hvert scan.</em></div>
          <div class="prop-felter"><label class="prop-felt"><span>Tag</span><input data-otag value="${esc(u.tag)}" list="dl-BOOL" placeholder="fx Motor_K1" autocomplete="off" spellcheck="false"></label>
          <label class="prop-felt"><span>Fra</span><input data-okilde value="${esc(u.kilde)}" list="dl-FBD" placeholder="fx BAND_01.Out" autocomplete="off" spellcheck="false"></label></div>
          <div class="prop-knapper"><button type="button" data-h="slet" class="slet">Slet</button></div>`;
      } else {
        P.innerHTML = `<div class="prop-hoved"><b>Ark</b> <em>Klik på en blok for at forbinde dens indgange. Træk fra en udgang (●) til en indgang for at lave en ledning.</em></div>
          <details class="fbd-tekst"${this.tekstAaben ? " open" : ""}><summary>Diagram som tekst</summary>
            <textarea data-tekst rows="${Math.min(12, Math.max(3, this.kilde.blokke.length + this.kilde.udgange.length))}" spellcheck="false">${esc(PLC.fbd.tilTekst(this.kilde))}</textarea>
            <div class="prop-knapper"><button type="button" data-h="tekst">Anvend tekst</button></div><div class="prop-fejl" data-tekstfejl hidden></div></details>`;
      }
      const det = P.querySelector("details.fbd-tekst");
      if (det) det.addEventListener("toggle", () => { this.tekstAaben = det.open; });
      P.querySelectorAll("input[data-pin]").forEach(f => {
        f.addEventListener("change", () => this.saetInd(v.i, f.dataset.pin, f.value.trim(), !!f.dataset.par));
        f.addEventListener("keydown", e => { if (e.key === "Enter") f.blur(); });
      });
      const ot = P.querySelector("[data-otag]"), ok = P.querySelector("[data-okilde]");
      if (ot) { ot.addEventListener("change", () => this.saetOref(v.i, "tag", ot.value.trim())); ot.addEventListener("keydown", e => { if (e.key === "Enter") ot.blur(); }); }
      if (ok) { ok.addEventListener("change", () => this.saetOref(v.i, "kilde", ok.value.trim())); ok.addEventListener("keydown", e => { if (e.key === "Enter") ok.blur(); }); }
      P.querySelectorAll("[data-h]").forEach(b => b.addEventListener("click", () => {
        if (b.dataset.h === "slet") this.slet();
        else if (b.dataset.h === "oref") this.nyUdgang();
        else if (b.dataset.h === "tekst") {
          const f = this.saetTekst(P.querySelector("[data-tekst]").value);
          const fe = P.querySelector("[data-tekstfejl]");
          if (f && fe) { fe.hidden = false; fe.textContent = f; }
        }
      }));
    }
  }
  PLC.FbdEditor = FbdEditor;
})(window);
