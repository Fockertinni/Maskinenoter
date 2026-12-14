/* Maskinenoter PLC-simulator: ladder-editoren (tegning, valg, indsæt, grene, operander og live-visning).
   Valg: { type: "el", r, p }  (p = sti i træet: [i] eller [i, ben, j, ...])
         { type: "slot", r, p } (p = sti til en serie: [] = rungens top, [i, ben] = et ben i en gren)
         { type: "rung", r } */
(function (root) {
  "use strict";
  const PLC = root.PLC, L = PLC.ladder, I = L.INSTR;

  const CW = 124, CH = 76, BW = 186, BH = 128, SW = 70, SH = 60, GP = 16, Y0 = 48;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kopi = o => JSON.parse(JSON.stringify(o));

  function maal(el) {
    if (el.op === "BR") {
      const ben = el.ben.map(maalSerie);
      return { w: Math.max(...ben.map(b => b.w), SW) + 2 * GP, h: ben.reduce((s, b) => s + b.h, 0) || SH };
    }
    return I[el.op] && I[el.op].boks ? { w: BW, h: BH } : { w: CW, h: CH };
  }
  function maalSerie(s) {
    if (!s.length) return { w: SW, h: SH };
    const m = s.map(maal);
    return { w: m.reduce((a, b) => a + b.w, 0), h: Math.max(...m.map(x => x.h)) };
  }

  class LadderEditor {
    constructor(opt) {
      this.el = opt.el;           // container til rungs
      this.props = opt.props;     // egenskabslinje
      this.tags = opt.tags;       // () => PLC.Tags
      this.onAendring = opt.onAendring || (() => {});
      this.kilde = { rungs: [{ kommentar: "", el: [] }] };
      this.valgt = { type: "rung", r: 0 };
      this.fortryd = []; this.gentag = [];
      this.fejl = [];
      this.el.addEventListener("click", e => { if (this.netTrukket) { this.netTrukket = false; return; } this.klik(e); });
      // Træk og slip: instruktioner, grene og rungs kan flyttes med musen
      this.el.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        const g = e.target.closest("[data-p],[data-rung]");
        if (!g) return;
        const r = +g.closest("[data-r]").dataset.r;
        if (g.dataset.p != null) {
          const p = g.dataset.p.split(",").filter(x => x !== "").map(Number);
          const el = this.hent(r, p);
          if (el) this.startTraek(e, { type: "el", el, navn: el.op === "BR" ? "Gren" : el.op + (el.a && el.a[0] ? " " + el.a[0] : "") });
        } else this.startTraek(e, { type: "rung", r, navn: "Rung " + r });
      });
      this.el.addEventListener("dblclick", e => { const g = e.target.closest("[data-p]"); if (g) { this.klik(e); const f = this.props.querySelector("input[data-arg]"); if (f) { f.focus(); f.select(); } } });
      this.ro = new ResizeObserver(() => { const w = this.el.clientWidth; if (Math.abs(w - (this.sidstW || 0)) > 4) { this.sidstW = w; this.tegn(); } });
      this.ro.observe(this.el);
    }
    saet(kilde, nulstilHistorik = true) {
      this.kilde = kopi(kilde && kilde.rungs && kilde.rungs.length ? kilde : { rungs: [{ kommentar: "", el: [] }] });
      if (nulstilHistorik) { this.fortryd = []; this.gentag = []; }
      this.valgt = { type: "rung", r: 0 };
      this.tegn();
    }
    // Gem tilstand før en ændring (til fortryd)
    gem() { this.fortryd.push(JSON.stringify(this.kilde)); if (this.fortryd.length > 200) this.fortryd.shift(); this.gentag = []; }
    aendret() { this.onAendring(kopi(this.kilde)); this.tegn(); }
    fortrydEn() { if (!this.fortryd.length) return; this.gentag.push(JSON.stringify(this.kilde)); this.kilde = JSON.parse(this.fortryd.pop()); this.retValg(); this.aendret(); }
    gentagEn() { if (!this.gentag.length) return; this.fortryd.push(JSON.stringify(this.kilde)); this.kilde = JSON.parse(this.gentag.pop()); this.retValg(); this.aendret(); }
    retValg() {
      const v = this.valgt;
      if (!this.kilde.rungs.length) this.kilde.rungs.push({ kommentar: "", el: [] });
      if (!v || v.r >= this.kilde.rungs.length) { this.valgt = { type: "rung", r: Math.max(0, this.kilde.rungs.length - 1) }; return; }
      if (v.type === "el" && !this.hent(v.r, v.p)) this.valgt = { type: "rung", r: v.r };
      if (v.type === "slot" && !this.serie(v.r, v.p)) this.valgt = { type: "rung", r: v.r };
    }

    /* ---------- Træ-hjælpere ---------- */
    serie(r, p) {   // p: [] eller [i, ben, ...]
      let s = this.kilde.rungs[r] && this.kilde.rungs[r].el;
      for (let k = 0; s && k < p.length; k += 2) { const g = s[p[k]]; s = g && g.op === "BR" ? g.ben[p[k + 1]] : null; }
      return s || null;
    }
    hent(r, p) { const s = this.serie(r, p.slice(0, -1)); return s ? s[p[p.length - 1]] : null; }

    /* ---------- Handlinger ---------- */
    indsaet(op) {
      const d = I[op];
      if (!d) return;
      const ny = this.nyInstr(op);
      const v = this.valgt;
      this.gem();
      let s, i;
      if (v.type === "el") { s = this.serie(v.r, v.p.slice(0, -1)); i = v.p[v.p.length - 1] + 1; s.splice(i, 0, ny); this.valgt = { type: "el", r: v.r, p: v.p.slice(0, -1).concat(i) }; }
      else if (v.type === "slot") { s = this.serie(v.r, v.p); s.push(ny); this.valgt = { type: "el", r: v.r, p: v.p.concat(s.length - 1) }; }
      else {
        const r = v.type === "rung" ? v.r : this.kilde.rungs.length - 1;
        s = this.kilde.rungs[r].el; s.push(ny); this.valgt = { type: "el", r, p: [s.length - 1] };
      }
      this.aendret();
      const f = this.props.querySelector("input[data-arg]");
      if (f) f.focus();
    }
    gren() {
      const v = this.valgt;
      this.gem();
      if (v.type === "el") {
        const s = this.serie(v.r, v.p.slice(0, -1)), i = v.p[v.p.length - 1];
        const el = s[i];
        if (el.op === "BR") { el.ben.push([]); this.valgt = { type: "slot", r: v.r, p: v.p.concat(el.ben.length - 1) }; }
        else { s.splice(i, 1, { op: "BR", ben: [[el], []] }); this.valgt = { type: "slot", r: v.r, p: v.p.concat(1) }; }
      } else {
        const s = v.type === "slot" ? this.serie(v.r, v.p) : this.kilde.rungs[v.r].el;
        s.push({ op: "BR", ben: [[], []] });
        const p = (v.type === "slot" ? v.p : []).concat(s.length - 1);
        this.valgt = { type: "slot", r: v.r, p: p.concat(0) };
      }
      this.aendret();
    }
    nytBen() {
      const v = this.valgt;
      let p = null;
      if (v.type === "el" && this.hent(v.r, v.p).op === "BR") p = v.p;
      else if ((v.type === "el" || v.type === "slot") && v.p.length >= (v.type === "el" ? 3 : 2)) p = v.type === "el" ? v.p.slice(0, -2) : v.p.slice(0, -1);
      if (!p) return this.gren();
      this.gem();
      const g = this.hent(v.r, p);
      g.ben.push([]);
      this.valgt = { type: "slot", r: v.r, p: p.concat(g.ben.length - 1) };
      this.aendret();
    }
    slet() {
      const v = this.valgt;
      if (v.type === "el") {
        this.gem();
        const s = this.serie(v.r, v.p.slice(0, -1)), i = v.p[v.p.length - 1];
        s.splice(i, 1);
        if (s.length) this.valgt = { type: "el", r: v.r, p: v.p.slice(0, -1).concat(Math.min(i, s.length - 1)) };
        else this.valgt = v.p.length > 1 ? { type: "slot", r: v.r, p: v.p.slice(0, -1) } : { type: "rung", r: v.r };
        this.aendret();
      } else if (v.type === "slot" && v.p.length >= 2) {
        // Slet et tomt ben. Har grenen kun ét ben tilbage, pakkes den ud.
        this.gem();
        const gp = v.p.slice(0, -1), g = this.hent(v.r, gp);
        g.ben.splice(v.p[v.p.length - 1], 1);
        const s = this.serie(v.r, gp.slice(0, -1)), i = gp[gp.length - 1];
        if (g.ben.length === 0) s.splice(i, 1);
        else if (g.ben.length === 1) s.splice(i, 1, ...g.ben[0]);
        this.valgt = gp.length > 1 || s.length ? (s.length ? { type: "el", r: v.r, p: gp.slice(0, -1).concat(Math.min(i, s.length - 1)) } : { type: "slot", r: v.r, p: gp.slice(0, -1) }) : { type: "rung", r: v.r };
        this.aendret();
      } else if (v.type === "rung" || v.type === "slot") this.sletRung(v.r);
    }
    flyt(retning) {
      const v = this.valgt;
      if (v.type === "rung") return this.flytRung(v.r, retning);
      if (v.type !== "el") return;
      const s = this.serie(v.r, v.p.slice(0, -1)), i = v.p[v.p.length - 1], j = i + retning;
      if (j < 0 || j >= s.length) return;
      this.gem();
      [s[i], s[j]] = [s[j], s[i]];
      this.valgt = { type: "el", r: v.r, p: v.p.slice(0, -1).concat(j) };
      this.aendret();
    }
    nyRung(efter) {
      this.gem();
      const r = efter == null ? this.kilde.rungs.length : efter + 1;
      this.kilde.rungs.splice(r, 0, { kommentar: "", el: [] });
      this.valgt = { type: "rung", r };
      this.aendret();
    }
    sletRung(r) {
      this.gem();
      this.kilde.rungs.splice(r, 1);
      if (!this.kilde.rungs.length) this.kilde.rungs.push({ kommentar: "", el: [] });
      this.valgt = { type: "rung", r: Math.min(r, this.kilde.rungs.length - 1) };
      this.aendret();
    }
    flytRung(r, retning) {
      const j = r + retning;
      if (j < 0 || j >= this.kilde.rungs.length) return;
      this.gem();
      const rs = this.kilde.rungs;
      [rs[r], rs[j]] = [rs[j], rs[r]];
      this.valgt = { type: "rung", r: j };
      this.aendret();
    }
    saetArg(k, v) {
      const s = this.valgt;
      if (s.type !== "el") return;
      const el = this.hent(s.r, s.p);
      if (!el || !el.a || el.a[k] === v) return;
      this.gem();
      el.a[k] = v;
      this.aendret();
    }
    saetRungTekst(r, tekst) {
      let el;
      try { el = L.fraTekst(tekst); } catch (e) { return e.message; }
      this.gem();
      this.kilde.rungs[r].el = el;
      this.valgt = { type: "rung", r };
      this.aendret();
      return null;
    }
    saetKommentar(r, k) {
      if (this.kilde.rungs[r].kommentar === k) return;
      this.gem();
      this.kilde.rungs[r].kommentar = k;
      this.aendret();
    }
    tast(e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return false;
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.key.toLowerCase() === "z") { e.shiftKey ? this.gentagEn() : this.fortrydEn(); return true; }
      if (ctrl && e.key.toLowerCase() === "y") { this.gentagEn(); return true; }
      if (e.key === "Delete" || e.key === "Backspace") { this.slet(); return true; }
      if (e.key === "ArrowLeft" && e.altKey) { this.flyt(-1); return true; }
      if (e.key === "ArrowRight" && e.altKey) { this.flyt(1); return true; }
      return false;
    }

    /* ---------- Træk og slip ----------
       hvad: { type: "el", el } (flyt), { type: "ny", op } (fra værktøjslinjen) eller { type: "rung", r } */
    startTraek(e, hvad) {
      const x0 = e.clientX, y0 = e.clientY;
      let i_gang = false, spoegelse = null, mål = null;
      const flyt = ev => {
        if (!i_gang) {
          if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
          i_gang = true;
          spoegelse = document.createElement("div");
          spoegelse.className = "traek-spoegelse";
          spoegelse.textContent = hvad.navn;
          document.body.appendChild(spoegelse);
          document.body.classList.add("traekker");
        }
        ev.preventDefault();
        spoegelse.style.left = ev.clientX + 12 + "px";
        spoegelse.style.top = ev.clientY + 8 + "px";
        mål = this.findMål(ev.clientX, ev.clientY, hvad);
        this.visMål(mål);
        // Rul ladderen, når man trækker mod kanten
        const b = this.el.getBoundingClientRect();
        if (ev.clientY > b.bottom - 30) this.el.scrollTop += 12; else if (ev.clientY < b.top + 30 && ev.clientY > b.top - 40) this.el.scrollTop -= 12;
      };
      const slut = ev => {
        removeEventListener("pointermove", flyt);
        removeEventListener("pointerup", slut);
        removeEventListener("pointercancel", afbryd);
        if (!i_gang) return;
        spoegelse.remove(); document.body.classList.remove("traekker"); this.visMål(null);
        this.netTrukket = true; setTimeout(() => { this.netTrukket = false; }, 0);
        if (mål) this.slip(hvad, mål);
      };
      const afbryd = () => { mål = null; slut(); };
      addEventListener("pointermove", flyt);
      addEventListener("pointerup", slut);
      addEventListener("pointercancel", afbryd);
    }
    findMål(x, y, hvad) {
      const b = this.el.getBoundingClientRect();
      if (x < b.left || x > b.right || y < b.top || y > b.bottom) return null;
      const under = document.elementFromPoint(x, y);
      const rungEl = under && under.closest("[data-r]");
      if (hvad.type === "rung") {
        const alle = [...this.el.querySelectorAll("[data-r]")];
        let før = alle.length;
        for (const [i, d] of alle.entries()) { const rb = d.getBoundingClientRect(); if (y < rb.top + rb.height / 2) { før = i; break; } }
        return { type: "rung", før };
      }
      if (!rungEl) return null;
      const r = +rungEl.dataset.r;
      const slot = under.closest("[data-s]");
      if (slot) return { type: "slot", r, p: slot.dataset.s.split(",").filter(x => x !== "").map(Number), node: slot };
      const g = under.closest("[data-p]");
      if (g) {
        const p = g.dataset.p.split(",").filter(x => x !== "").map(Number);
        const gb = g.getBoundingClientRect();
        const efter = x > gb.left + gb.width / 2;
        return { type: "ved", r, p: p.slice(0, -1).concat(p[p.length - 1] + (efter ? 1 : 0)), node: g, efter };
      }
      return { type: "ende", r, node: rungEl };
    }
    visMål(m) {
      let st = document.getElementById("traek-maal");
      if (!m) { if (st) st.remove(); return; }
      if (!st) { st = document.createElement("div"); st.id = "traek-maal"; document.body.appendChild(st); }
      const lb = this.el.getBoundingClientRect();
      let x, y, w, h;
      if (m.type === "rung") {
        const alle = [...this.el.querySelectorAll("[data-r]")];
        const ref = alle[m.før] || this.el.querySelector(".rung-slut");
        const rb = ref.getBoundingClientRect();
        x = lb.left; y = rb.top - 2; w = lb.width; h = 4;
      } else if (m.type === "ved") {
        const gb = m.node.getBoundingClientRect();
        x = (m.efter ? gb.right : gb.left) - 2; y = gb.top + 4; w = 4; h = gb.height - 8;
      } else {
        const gb = m.node.getBoundingClientRect();
        if (m.type === "ende") { x = gb.right - 30; y = gb.top + 8; w = 4; h = Math.min(gb.height - 16, 60); }
        else { x = gb.left; y = gb.top + 6; w = gb.width; h = gb.height - 12; }
      }
      Object.assign(st.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
      st.className = m.type === "slot" ? "felt" : "";
    }
    indeholder(el, serie) {   // ligger serien inde i grenen el?
      if (!el || el.op !== "BR") return false;
      return el.ben.some(b => b === serie || b.some(x => this.indeholder(x, serie)));
    }
    findSti(el) {
      const søg = (s, sti) => {
        for (let i = 0; i < s.length; i++) {
          if (s[i] === el) return sti.concat(i);
          if (s[i].op === "BR") for (let b = 0; b < s[i].ben.length; b++) { const f = søg(s[i].ben[b], sti.concat(i, b)); if (f) return f; }
        }
        return null;
      };
      for (let r = 0; r < this.kilde.rungs.length; r++) { const p = søg(this.kilde.rungs[r].el, []); if (p) return { r, p }; }
      return null;
    }
    slip(hvad, m) {
      if (hvad.type === "rung") {
        const rs = this.kilde.rungs;
        let til = m.før;
        if (til === hvad.r || til === hvad.r + 1) return;
        this.gem();
        const [rung] = rs.splice(hvad.r, 1);
        if (til > hvad.r) til--;
        rs.splice(til, 0, rung);
        this.valgt = { type: "rung", r: til };
        return this.aendret();
      }
      let serie, idx;
      if (m.type === "slot") { serie = this.serie(m.r, m.p); idx = serie ? serie.length : 0; }
      else if (m.type === "ved") { serie = this.serie(m.r, m.p.slice(0, -1)); idx = m.p[m.p.length - 1]; }
      else { serie = this.kilde.rungs[m.r].el; idx = serie.length; }
      if (!serie) return;
      let el;
      if (hvad.type === "ny") {
        this.gem();
        el = this.nyInstr(hvad.op);
      } else {
        el = hvad.el;
        if (this.indeholder(el, serie)) return;               // en gren kan ikke flyttes ind i sig selv
        const fra = this.findSti(el);
        if (!fra) return;
        const fraSerie = this.serie(fra.r, fra.p.slice(0, -1)), fraIdx = fra.p[fra.p.length - 1];
        if (fraSerie === serie && (idx === fraIdx || idx === fraIdx + 1)) return;   // samme plads
        this.gem();
        fraSerie.splice(fraIdx, 1);
        if (fraSerie === serie && idx > fraIdx) idx--;
      }
      serie.splice(idx, 0, el);
      const ny = this.findSti(el);
      this.valgt = ny ? { type: "el", r: ny.r, p: ny.p } : this.valgt;
      this.aendret();
    }
    nyInstr(op) {
      const d = I[op];
      const ny = { op, a: d.args.map(a => a.t === "tal" ? "0" : "") };
      if (op === "TON" || op === "TOF" || op === "RTO") ny.a[1] = "1000";
      if (op === "CTU" || op === "CTD") ny.a[1] = "5";
      return ny;
    }

    /* ---------- Klik ---------- */
    klik(e) {
      const g = e.target.closest("[data-p],[data-s],[data-rung]");
      if (!g) return;
      const r = +g.closest("[data-r]").dataset.r;
      if (g.dataset.p != null) this.valgt = { type: "el", r, p: g.dataset.p.split(",").filter(x => x !== "").map(Number) };
      else if (g.dataset.s != null) this.valgt = { type: "slot", r, p: g.dataset.s.split(",").filter(x => x !== "").map(Number) };
      else this.valgt = { type: "rung", r };
      this.tegn();
    }

    /* ---------- Tegning ---------- */
    tegn() {
      const W = Math.max(this.el.clientWidth - 2, 560);
      const fejlPrRung = {};
      for (const f of this.fejl) if (f.rung != null) (fejlPrRung[f.rung] = fejlPrRung[f.rung] || []).push(f);
      this.el.innerHTML = this.kilde.rungs.map((rung, r) => this.tegnRung(rung, r, W, fejlPrRung[r] || [])).join("")
        + `<div class="rung-slut"><span>(End)</span></div>`;
      this.liveEl = [...this.el.querySelectorAll("[data-v]")];
      this.tegnProps();
      this.live();
    }
    tegnRung(rung, r, W, fejl) {
      const v = this.valgt, m = maalSerie(rung.el);
      const x0 = 56, bredde = Math.max(W, x0 + m.w + 40), hojde = Math.max(m.h, SH) + 8;
      const hoejre = bredde - 12;
      let svg = "";
      if (!rung.el.length) svg += this.slot(x0, 4, [], r, hoejre - x0);
      else {
        // Udgange til sidst skubbes ud til højre skinne, som i Studio 5000
        let k = rung.el.length;
        while (k > 0 && L.erUd(rung.el[k - 1])) k--;
        const ind = rung.el.slice(0, k), ud = rung.el.slice(k);
        const mi = maalSerie(ind.length ? ind : []), mu = maalSerie(ud);
        let x = x0;
        if (ind.length) { svg += this.serieSvg(ind, x, 4, [], r, 0); x += mi.w; }
        const ux = ud.length ? hoejre - mu.w : hoejre;
        svg += `<line class="traad" x1="${x}" x2="${ux}" y1="${4 + Y0}" y2="${4 + Y0}"/>`;
        if (ud.length) svg += this.serieSvg(ud, ux, 4, [], r, k);
      }
      const valgtRung = v.type === "rung" && v.r === r;
      const fejlTekst = fejl.map(f => f.tekst).join("\n");
      return `<div class="rung${valgtRung ? " valgt" : ""}${fejl.length ? " har-fejl" : ""}" data-r="${r}">
        ${rung.kommentar ? `<div class="rung-kommentar">${esc(rung.kommentar)}</div>` : ""}
        <svg width="${bredde}" height="${hojde}" viewBox="0 0 ${bredde} ${hojde}">
          <g data-rung="1" class="rung-nr"><rect x="0" y="0" width="44" height="${hojde}" class="rung-nr-felt"/>
            <text x="22" y="${4 + Y0 + 5}" text-anchor="middle">${r}</text>
            ${fejl.length ? `<text x="38" y="${4 + Y0 - 14}" class="fejl-e">e</text><title>${esc(fejlTekst)}</title>` : ""}</g>
          <line class="skinne" x1="48" x2="48" y1="0" y2="${hojde}"/>
          <line class="skinne" x1="${hoejre}" x2="${hoejre}" y1="0" y2="${hojde}"/>
          <line class="traad" x1="48" x2="${x0}" y1="${4 + Y0}" y2="${4 + Y0}"/>
          ${svg}
        </svg></div>`;
    }
    erValgt(type, r, p) {
      const v = this.valgt;
      return v.type === type && v.r === r && v.p && v.p.join(",") === p.join(",");
    }
    slot(x, y, p, r, w = SW) {
      const valgt = this.erValgt("slot", r, p);
      return `<g data-s="${p.join(",")}" class="slot${valgt ? " valgt" : ""}">
        <rect x="${x}" y="${y}" width="${w}" height="${SH - 6}" class="hit"/>
        <line class="traad" x1="${x}" x2="${x + w}" y1="${y + Y0}" y2="${y + Y0}"/>
        <rect x="${x + w / 2 - 22}" y="${y + Y0 - 13}" width="44" height="26" rx="4" class="slot-felt"/>
        <text x="${x + w / 2}" y="${y + Y0 + 4}" text-anchor="middle" class="slot-tekst">+</text></g>`;
    }
    serieSvg(serie, x, y, sti, r, start = 0) {
      if (!serie.length) return this.slot(x, y, sti, r);
      let ud = "";
      serie.forEach((el, k) => {
        const p = sti.concat(k + start), m = maal(el);
        ud += el.op === "BR" ? this.grenSvg(el, x, y, p, r, m) : this.instrSvg(el, x, y, p, r);
        x += m.w;
      });
      return ud;
    }
    grenSvg(el, x, y, p, r, m) {
      const valgt = this.erValgt("el", r, p);
      let ud = "", yy = y;
      const xl = x + 4, xr = x + m.w - 4, ys = [];
      el.ben.forEach((ben, b) => {
        const mb = maalSerie(ben);
        ys.push(yy + Y0);
        ud += `<line class="traad" x1="${xl}" x2="${x + GP}" y1="${yy + Y0}" y2="${yy + Y0}"/>`;
        ud += this.serieSvg(ben, x + GP, yy, p.concat(b), r);
        ud += `<line class="traad" x1="${x + GP + mb.w}" x2="${xr}" y1="${yy + Y0}" y2="${yy + Y0}"/>`;
        yy += mb.h;
      });
      const yb = ys[ys.length - 1] || y + Y0;
      return `<g class="gren${valgt ? " valgt" : ""}">
        <g data-p="${p.join(",")}" class="gren-hit"><rect x="${x - 2}" y="${y + Y0 - 6}" width="14" height="${yb - y - Y0 + 12}" class="hit"/><rect x="${xr - 8}" y="${y + Y0 - 6}" width="14" height="${yb - y - Y0 + 12}" class="hit"/></g>
        <line class="traad" x1="${x}" x2="${xl}" y1="${y + Y0}" y2="${y + Y0}"/><line class="traad" x1="${xr}" x2="${x + m.w}" y1="${y + Y0}" y2="${y + Y0}"/>
        <line class="gren-lod" x1="${xl}" x2="${xl}" y1="${y + Y0}" y2="${yb}"/><line class="gren-lod" x1="${xr}" x2="${xr}" y1="${y + Y0}" y2="${yb}"/>
        ${valgt ? `<rect x="${x}" y="${y + Y0 - 8}" width="${m.w}" height="${yb - y - Y0 + 16}" class="valgt-ramme"/>` : ""}
        ${ud}</g>`;
    }
    tagInfo(navn) {
      const t = this.tags();
      if (!navn) return { tekst: "?", fejl: true };
      const r = t.ref(navn);
      if (r.fejl) return { tekst: navn, fejl: true };
      return { tekst: navn, alias: r.tag.adresse && !r.medlem && r.tag.navn.toLowerCase() === navn.toLowerCase() ? r.tag.adresse : r.tag.adresse && r.tag.navn.toLowerCase() !== navn.toLowerCase() ? r.tag.navn : null };
    }
    instrSvg(el, x, y, p, r) {
      const d = I[el.op], valgt = this.erValgt("el", r, p);
      const by = y + Y0;
      if (d && d.boks) return this.boksSvg(el, x, y, p, r, valgt);
      const cx = x + CW / 2, ti = this.tagInfo(el.a[0]);
      let sym = "", halv = 10;
      const bars = `<line x1="${cx - 8}" x2="${cx - 8}" y1="${by - 12}" y2="${by + 12}"/><line x1="${cx + 8}" x2="${cx + 8}" y1="${by - 12}" y2="${by + 12}"/>`;
      const spole = (bogstav, b = 10) => `<path d="M${cx - b + 4} ${by - 12}Q${cx - b - 4} ${by} ${cx - b + 4} ${by + 12}M${cx + b - 4} ${by - 12}Q${cx + b + 4} ${by} ${cx + b - 4} ${by + 12}" />${bogstav ? `<text x="${cx}" y="${by + 4}" text-anchor="middle" class="sym-tekst">${bogstav}</text>` : ""}`;
      switch (el.op) {
        case "XIC": sym = bars; halv = 8; break;
        case "XIO": sym = bars + `<line x1="${cx - 7}" x2="${cx + 7}" y1="${by + 12}" y2="${by - 12}"/>`; halv = 8; break;
        case "OTE": sym = spole(""); break;
        case "OTL": sym = spole("L"); break;
        case "OTU": sym = spole("U"); break;
        case "RES": sym = spole("RES", 20); halv = 20; break;
        case "ONS": sym = `<rect x="${cx - 20}" y="${by - 11}" width="40" height="22" rx="2"/><text x="${cx}" y="${by + 4}" text-anchor="middle" class="sym-tekst">ONS</text>`; halv = 20; break;
        default: sym = `<text x="${cx}" y="${by + 4}" text-anchor="middle">${esc(el.op)}</text>`;
      }
      const live = el.op === "RES" ? "" : ` data-v="${esc(el.a[0] || "")}" data-m="${el.op === "XIO" ? "0" : "1"}"`;
      return `<g data-p="${p.join(",")}" class="instr${valgt ? " valgt" : ""}"${live}>
        <rect x="${x + 2}" y="${y + 2}" width="${CW - 4}" height="${CH - 6}" class="hit"/>
        ${valgt ? `<rect x="${x + 3}" y="${y + 3}" width="${CW - 6}" height="${CH - 8}" rx="3" class="valgt-ramme"/>` : ""}
        <text x="${cx}" y="${y + 16}" text-anchor="middle" class="tagnavn${ti.fejl ? " ukendt" : ""}">${esc(ti.tekst)}</text>
        ${ti.alias ? `<text x="${cx}" y="${y + 28}" text-anchor="middle" class="alias">&lt;${esc(ti.alias)}&gt;</text>` : ""}
        <line class="traad" x1="${x}" x2="${cx - halv}" y1="${by}" y2="${by}"/><line class="traad" x1="${cx + halv}" x2="${x + CW}" y1="${by}" y2="${by}"/>
        <g class="sym">${sym}</g></g>`;
    }
    boksSvg(el, x, y, p, r, valgt) {
      const d = I[el.op], by = y + Y0, bx = x + 12, bw = BW - 58, top = by - 16;
      const navn = el.a[0] || "?", ti = this.tagInfo(el.a[0]);
      const linje = (k, tekst, vaerdi, live) => `<text x="${bx + 8}" y="${top + 38 + k * 17}" class="boks-felt">${tekst}</text>
        <text x="${bx + bw - 6}" y="${top + 38 + k * 17}" text-anchor="end" class="boks-vaerdi${k === 0 && ti.fejl ? " ukendt" : ""}"${live ? ` data-v="${esc(navn)}.${live}" data-m="tal"` : ""}>${esc(vaerdi)}</text>`;
      const bits = d.bits.map((b, k) => {
        const yy = k === 0 ? by : by + 26;
        return `<g data-v="${esc(navn)}.${b}" data-m="1" class="boks-bit">
          <line class="traad${k ? " stub" : ""}" x1="${bx + bw}" x2="${x + BW}" y1="${yy}" y2="${yy}"/>
          <rect x="${bx + bw + 6}" y="${yy - 9}" width="34" height="18" rx="9" class="bit-oval"/>
          <text x="${bx + bw + 23}" y="${yy + 4}" text-anchor="middle" class="bit-navn">${b}</text></g>`;
      }).join("");
      const typeNavn = el.op[0] === "C" ? "Counter" : "Timer";
      return `<g data-p="${p.join(",")}" class="instr boks${valgt ? " valgt" : ""}">
        <rect x="${x + 2}" y="${y + 2}" width="${BW - 4}" height="${BH - 6}" class="hit"/>
        ${valgt ? `<rect x="${x + 3}" y="${y + 3}" width="${BW - 6}" height="${BH - 8}" rx="3" class="valgt-ramme"/>` : ""}
        <line class="traad" x1="${x}" x2="${bx}" y1="${by}" y2="${by}"/>
        <rect x="${bx}" y="${top}" width="${bw}" height="${(el.op === "RES" ? 40 : 88)}" class="boks-ramme"/>
        <text x="${bx + 8}" y="${top + 15}" class="boks-op">${el.op}</text>
        <text x="${bx + 44}" y="${top + 15}" class="boks-titel">${d.navn}</text>
        <line x1="${bx}" x2="${bx + bw}" y1="${top + 21}" y2="${top + 21}" class="boks-streg"/>
        ${linje(0, typeNavn, navn)}${linje(1, "Preset", el.a[1], "PRE")}${linje(2, "Accum", el.a[2], "ACC")}
        ${bits}</g>`;
    }

    /* Live-visning: grøn markering af sande instruktioner og levende ACC/PRE-værdier */
    live() {
      const t = this.tags();
      if (!t || !this.liveEl) return;
      for (const e of this.liveEl) {
        const r = t.ref(e.dataset.v);
        if (r.fejl) { e.classList.remove("sand"); continue; }
        const v = t.laes(r);
        if (e.dataset.m === "tal") { if (e.textContent !== String(v)) e.textContent = v; continue; }
        e.classList.toggle("sand", e.dataset.m === "0" ? v === 0 : v === 1);
      }
    }

    /* ---------- Egenskabslinje ---------- */
    tegnProps() {
      if (this.el.hidden) return;   // en skjult editor må ikke overskrive egenskabsfeltet
      const v = this.valgt, P = this.props;
      if (v.type === "el") {
        const el = this.hent(v.r, v.p);
        if (!el) { P.innerHTML = ""; return; }
        if (el.op === "BR") {
          P.innerHTML = `<div class="prop-hoved"><b>Gren</b> <span>Rung ${v.r} · ${el.ben.length} ben i parallel (OR)</span></div>
            <div class="prop-knapper"><button type="button" data-h="ben">+ Nyt ben</button><button type="button" data-h="venstre" title="Flyt til venstre (Alt+←)">←</button><button type="button" data-h="hoejre" title="Flyt til højre (Alt+→)">→</button><button type="button" data-h="slet" class="slet">Slet gren</button></div>`;
        } else {
          const d = I[el.op];
          const felter = d.args.map((a, k) => {
            const liste = a.t === "tal" ? "" : ` list="dl-${a.t.replace("|", "-")}"`;
            return `<label class="prop-felt"><span>${a.n}</span><input data-arg="${k}" value="${esc(el.a[k] || "")}"${liste} ${a.t === "tal" ? 'inputmode="numeric"' : 'autocomplete="off" spellcheck="false"'} placeholder="${a.t === "tal" ? "0" : "tag"}"></label>`;
          }).join("");
          P.innerHTML = `<div class="prop-hoved"><b>${el.op}</b> <span>${d.navn}</span> <em>${d.dansk}</em></div>
            <div class="prop-felter">${felter}</div>
            <div class="prop-knapper"><button type="button" data-h="venstre" title="Flyt til venstre (Alt+←)">←</button><button type="button" data-h="hoejre" title="Flyt til højre (Alt+→)">→</button><button type="button" data-h="slet" class="slet" title="Slet (Delete)">Slet</button></div>`;
        }
      } else if (v.type === "slot") {
        P.innerHTML = `<div class="prop-hoved"><b>Tomt ben</b> <span>Rung ${v.r}</span> <em>Vælg en instruktion i værktøjslinjen for at sætte den ind her.</em></div>
          <div class="prop-knapper">${v.p.length >= 2 ? '<button type="button" data-h="slet" class="slet">Slet benet</button>' : ""}</div>`;
      } else {
        const rung = this.kilde.rungs[v.r];
        P.innerHTML = `<div class="prop-hoved"><b>Rung ${v.r}</b> <em>Klik på en instruktion i værktøjslinjen for at sætte den bagerst på rungen.</em></div>
          <div class="prop-felter">
            <label class="prop-felt bred"><span>Kommentar</span><input data-kommentar value="${esc(rung.kommentar || "")}" placeholder="Hvad gør rungen?"></label>
            <label class="prop-felt bred"><span>Rung som tekst</span><input data-tekst class="mono" value="${esc(L.rungTekst(rung))}" spellcheck="false" autocomplete="off"></label>
          </div>
          <div class="prop-knapper"><button type="button" data-h="rung-op" title="Flyt rungen op">↑</button><button type="button" data-h="rung-ned" title="Flyt rungen ned">↓</button><button type="button" data-h="ny-rung">+ Ny rung under</button><button type="button" data-h="slet-rung" class="slet">Slet rung</button></div>
          <div class="prop-fejl" data-tekstfejl hidden></div>`;
      }
      P.querySelectorAll("input[data-arg]").forEach(f => {
        f.addEventListener("change", () => this.saetArg(+f.dataset.arg, f.value.trim()));
        f.addEventListener("keydown", e => { if (e.key === "Enter") { f.blur(); } if (e.key === "Escape") { f.value = ""; f.blur(); } });
      });
      const k = P.querySelector("[data-kommentar]");
      if (k) k.addEventListener("change", () => this.saetKommentar(v.r, k.value.trim()));
      const t = P.querySelector("[data-tekst]");
      if (t) {
        const anvend = () => {
          if (t.value.trim() === L.rungTekst(this.kilde.rungs[v.r])) return;
          const f = this.saetRungTekst(v.r, t.value);
          const fe = this.props.querySelector("[data-tekstfejl]");
          if (f && fe) { fe.hidden = false; fe.textContent = f; }
        };
        t.addEventListener("keydown", e => { if (e.key === "Enter") anvend(); });
        t.addEventListener("change", anvend);
      }
      P.querySelectorAll("[data-h]").forEach(b => b.addEventListener("click", () => {
        const h = b.dataset.h;
        if (h === "slet") this.slet();
        else if (h === "venstre") this.flyt(-1);
        else if (h === "hoejre") this.flyt(1);
        else if (h === "ben") this.nytBen();
        else if (h === "ny-rung") this.nyRung(v.r);
        else if (h === "slet-rung") this.sletRung(v.r);
        else if (h === "rung-op") this.flytRung(v.r, -1);
        else if (h === "rung-ned") this.flytRung(v.r, 1);
      }));
    }
  }

  PLC.LadderEditor = LadderEditor;
})(window);
