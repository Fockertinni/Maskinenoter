/* Maskinenoter PLC-simulator: SFC-editoren. Trinnene stilles op lodret i den rækkefølge, de står i.
   Transitionerne står under deres trin. Flere transitioner under ét trin er en selektiv gren (venstre har forrang).
   Går en transition ikke til trinnet lige under, vises den som et hop (pil med navnet på trinnet).
   Valg: { type: "trin", id } | { type: "tran", i } | { type: "ingen" } */
(function (root) {
  "use strict";
  const PLC = root.PLC;
  const X0 = 36, SW = 132, SH = 40, CX = X0 + SW / 2, AX = X0 + SW + 24, AW = 330, TDX = 210;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kopi = o => JSON.parse(JSON.stringify(o));
  const kort = (s, n) => (s = String(s || "")).length > n ? s.slice(0, n - 1) + "…" : s;
  const lig = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();

  class SfcEditor {
    constructor(o) {
      this.el = o.el; this.props = o.props; this.tags = o.tags; this.onAendring = o.onAendring || (() => {});
      this.omdoebTag = o.omdoeb || null;
      this.kilde = PLC.sprog.sfc.tom();
      this.valgt = { type: "ingen" };
      this.fortryd = []; this.gentag = []; this.fejl = [];
      this.el.addEventListener("click", e => this.klik(e));
    }
    saet(kilde, nulstil = true) {
      this.kilde = kopi(kilde && kilde.trin ? kilde : PLC.sprog.sfc.tom());
      if (nulstil) { this.fortryd = []; this.gentag = []; }
      this.valgt = { type: "ingen" };
      this.tegn();
    }
    gem() { this.fortryd.push(JSON.stringify(this.kilde)); if (this.fortryd.length > 200) this.fortryd.shift(); this.gentag = []; }
    aendret(udenProps) { this.onAendring(kopi(this.kilde)); this.tegn(udenProps); }
    fortrydEn() { if (!this.fortryd.length) return; this.gentag.push(JSON.stringify(this.kilde)); this.kilde = JSON.parse(this.fortryd.pop()); this.retValg(); this.aendret(); }
    gentagEn() { if (!this.gentag.length) return; this.fortryd.push(JSON.stringify(this.kilde)); this.kilde = JSON.parse(this.gentag.pop()); this.retValg(); this.aendret(); }
    retValg() {
      const v = this.valgt;
      if (v.type === "trin" && !this.trin(v.id)) this.valgt = { type: "ingen" };
      if (v.type === "tran" && !this.kilde.overgange[v.i]) this.valgt = { type: "ingen" };
    }
    trin(id) { return this.kilde.trin.find(t => lig(t.id, id)); }
    nytId() {
      for (let n = 0; ; n++) {
        const id = "Step_" + String(n).padStart(3, "0");
        if (!this.trin(id) && !(this.tags() && this.tags().find(id))) return id;
      }
    }

    /* ---------- Handlinger ---------- */
    valgtTrin() {
      const v = this.valgt;
      if (v.type === "trin") return this.trin(v.id);
      if (v.type === "tran") return this.trin(this.kilde.overgange[v.i].til);
      return this.kilde.trin[this.kilde.trin.length - 1];
    }
    // Nyt trin lige under det valgte. Den første transition ud af det valgte trin flyttes ned under det nye.
    nyTrin() {
      const S = this.valgtTrin();
      this.gem();
      const N = { id: this.nytId(), initial: !this.kilde.trin.length, pre: 0, actions: [] };
      if (!S) { this.kilde.trin.push(N); this.valgt = { type: "trin", id: N.id }; this.aendret(); return; }
      this.kilde.trin.splice(this.kilde.trin.indexOf(S) + 1, 0, N);
      const ud = this.kilde.overgange.find(o => lig(o.fra, S.id));
      if (ud) ud.fra = N.id;
      const t = { fra: S.id, til: N.id, bet: "" };
      this.kilde.overgange.splice(ud ? this.kilde.overgange.indexOf(ud) : this.kilde.overgange.length, 0, t);
      this.valgt = { type: "tran", i: this.kilde.overgange.indexOf(t) };
      this.aendret();
      const f = this.props.querySelector("[data-bet]"); if (f) f.focus();
    }
    // En transition mere fra det valgte trin (selektiv gren) til et nyt trin nederst
    gren() {
      const S = this.valgtTrin();
      if (!S) return this.nyTrin();
      this.gem();
      const N = { id: this.nytId(), initial: false, pre: 0, actions: [] };
      this.kilde.trin.push(N);
      const t = { fra: S.id, til: N.id, bet: "" };
      const sidste = this.kilde.overgange.map((o, i) => lig(o.fra, S.id) ? i : -1).filter(i => i >= 0).pop();
      this.kilde.overgange.splice(sidste == null ? this.kilde.overgange.length : sidste + 1, 0, t);
      this.valgt = { type: "tran", i: this.kilde.overgange.indexOf(t) };
      this.aendret();
      const f = this.props.querySelector("[data-bet]"); if (f) f.focus();
    }
    nyAction(q = "N") {
      const S = this.valgt.type === "trin" ? this.trin(this.valgt.id) : null;
      if (!S) return;
      this.gem();
      S.actions.push({ q, tekst: "" });
      this.aendret();
      const fs = this.props.querySelectorAll("[data-at]"); if (fs.length) fs[fs.length - 1].focus();
    }
    slet() {
      const v = this.valgt;
      if (v.type === "trin") {
        const S = this.trin(v.id);
        if (!S) return;
        this.gem();
        // Bind trinnet før og efter sammen, så sekvensen ikke knækker
        const ind = this.kilde.overgange.filter(o => lig(o.til, S.id)), ud = this.kilde.overgange.filter(o => lig(o.fra, S.id));
        if (ind.length && ud.length === 1) for (const o of ind) o.til = ud[0].til;
        this.kilde.overgange = this.kilde.overgange.filter(o => !lig(o.fra, S.id) && !lig(o.til, S.id));
        this.kilde.trin.splice(this.kilde.trin.indexOf(S), 1);
        if (S.initial && this.kilde.trin.length) this.kilde.trin[0].initial = true;
        this.valgt = { type: "ingen" };
        this.aendret();
      } else if (v.type === "tran") {
        this.gem();
        this.kilde.overgange.splice(v.i, 1);
        this.valgt = { type: "ingen" };
        this.aendret();
      }
    }
    saetTekst(t) {
      let k;
      try { k = PLC.sfc.fraTekst(t); } catch (e) { return e.message; }
      if (!k.trin.length) return "Diagrammet skal have mindst ét trin";
      this.gem(); this.kilde = k; this.valgt = { type: "ingen" }; this.aendret();
      return null;
    }
    omdoeb(S, ny) {
      ny = ny.trim();
      if (lig(ny, S.id)) return null;
      if (!PLC.gyldigtNavn(ny)) return "Ugyldigt navn. Brug bogstaver, tal og _, start med et bogstav. Ingen æ, ø eller å.";
      if (this.trin(ny) || (this.tags() && this.tags().find(ny))) return `Navnet ${ny} er allerede brugt`;
      const før = S.id;
      // Omdøb gennem tag-tabellen (så tagget beholder sin værdi og alle referencer følger med)
      if (this.omdoebTag && this.tags().find(før) && !this.omdoebTag(før, ny)) { this.valgt = { type: "trin", id: ny }; this.tegn(); return null; }
      this.gem();
      PLC.sprog.sfc.mapRefs(this.kilde, v => lig(v, før) ? ny : v.toLowerCase().startsWith(før.toLowerCase() + ".") ? ny + v.slice(før.length) : v);
      this.valgt = { type: "trin", id: ny };
      this.aendret();
      return null;
    }
    tast(e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return false;
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.key.toLowerCase() === "z") { e.shiftKey ? this.gentagEn() : this.fortrydEn(); return true; }
      if (ctrl && e.key.toLowerCase() === "y") { this.gentagEn(); return true; }
      if (e.key === "Delete") { this.slet(); return true; }
      return false;
    }
    klik(e) {
      const g = e.target.closest("[data-trin],[data-tran]");
      if (!g) this.valgt = { type: "ingen" };
      else if (g.dataset.trin != null) this.valgt = { type: "trin", id: g.dataset.trin };
      else this.valgt = { type: "tran", i: +g.dataset.tran };
      this.tegn();
    }
    indsaet(op) { if (op === "trin") this.nyTrin(); else if (op === "gren") this.gren(); else if (op === "action") this.nyAction(); else if (op === "slet") this.slet(); }

    /* ---------- Tegning ---------- */
    tegn(udenProps) {
      const v = this.valgt, k = this.kilde;
      const fejlBlok = new Set((this.fejl || []).map(f => String(f.blok || "").toLowerCase()));
      let y = 18, s = "", maxX = AX + AW;
      k.trin.forEach((t, ti) => {
        const linjer = [];
        for (const a of t.actions) { const l = String(a.tekst || "").split("\n").filter(x => x.trim()); (l.length ? l : [""]).forEach((x, j) => linjer.push({ q: j ? "" : a.q, x })); }
        const aH = linjer.length ? linjer.length * 17 + 8 : 0, rH = Math.max(SH, aH);
        const valgt = v.type === "trin" && lig(v.id, t.id), fejl = fejlBlok.has(t.id.toLowerCase());
        s += `<g data-trin="${esc(t.id)}" class="sfc-trin${valgt ? " valgt" : ""}${fejl ? " fejl" : ""}" data-x="${esc(t.id)}">
          <rect x="${X0}" y="${y}" width="${SW}" height="${SH}" class="sfc-boks"/>
          ${t.initial ? `<rect x="${X0 + 4}" y="${y + 4}" width="${SW - 8}" height="${SH - 8}" class="sfc-init"/>` : ""}
          <text x="${CX}" y="${y + 17}" text-anchor="middle" class="sfc-navn">${esc(kort(t.id, 16))}</text>
          <text x="${CX}" y="${y + 31}" text-anchor="middle" class="sfc-tid" data-t="${esc(t.id)}">${t.pre ? "PRE " + t.pre + " ms" : ""}</text>`;
        if (linjer.length) {
          s += `<line x1="${X0 + SW}" x2="${AX}" y1="${y + SH / 2}" y2="${y + SH / 2}" class="sfc-linje"/>
            <rect x="${AX}" y="${y}" width="${AW}" height="${aH}" class="sfc-akt"/><line x1="${AX + 28}" x2="${AX + 28}" y1="${y}" y2="${y + aH}" class="sfc-akt-skille"/>`;
          linjer.forEach((l, j) => { s += `<text x="${AX + 14}" y="${y + 17 + j * 17}" text-anchor="middle" class="sfc-q">${l.q}</text><text x="${AX + 34}" y="${y + 17 + j * 17}" class="sfc-st">${esc(kort(l.x, 46)) || '<tspan class="sfc-tom">(tom)</tspan>'}</text>`; });
        }
        s += "</g>";
        // Transitioner under trinnet
        const ud = k.overgange.map((o, i) => [o, i]).filter(([o]) => lig(o.fra, t.id));
        const yd = y + rH + 14;
        if (rH > SH || ud.length) s += `<line x1="${CX}" x2="${CX}" y1="${y + SH}" y2="${ud.length ? yd : y + rH}" class="sfc-linje"/>`;
        if (ud.length > 1) s += `<line x1="${CX}" x2="${CX + (ud.length - 1) * TDX}" y1="${yd}" y2="${yd}" class="sfc-linje"/>`;
        const næste = k.trin[ti + 1];
        ud.forEach(([o, i], j) => {
          const tx = CX + j * TDX, vt = v.type === "tran" && v.i === i, fe = fejlBlok.has("tran" + i);
          maxX = Math.max(maxX, tx + 190);
          const lige = j === 0 && næste && lig(o.til, næste.id);
          s += `<g data-tran="${i}" class="sfc-tran${vt ? " valgt" : ""}${fe ? " fejl" : ""}">
            <rect x="${tx - 14}" y="${yd}" width="${TDX - 20}" height="34" class="sfc-tran-hit"/>
            <line x1="${tx}" x2="${tx}" y1="${yd}" y2="${yd + 34}" class="sfc-linje"/>
            <line x1="${tx - 12}" x2="${tx + 12}" y1="${yd + 17}" y2="${yd + 17}" class="sfc-bar"/>
            <text x="${tx + 18}" y="${yd + 21}" class="sfc-bet">${o.bet ? esc(kort(o.bet, 26)) : '<tspan class="sfc-tom">? betingelse</tspan>'}</text>
            ${o.bet && o.bet.length > 26 ? `<title>${esc(o.bet)}</title>` : ""}
            ${lige ? "" : `<path d="M${tx - 6} ${yd + 34}h12l-6 9z" class="sfc-hop"/><text x="${tx + 10}" y="${yd + 46}" class="sfc-hop-t">${esc(kort(o.til, 18))}</text>`}</g>`;
        });
        const nyY = yd + (ud.length ? 58 : 6);
        if (ud.length && ud[0] && næste && lig(ud[0][0].til, næste.id)) s += `<line x1="${CX}" x2="${CX}" y1="${yd + 34}" y2="${nyY}" class="sfc-linje"/>`;
        y = ud.length ? nyY : y + rH + 30;
      });
      this.el.innerHTML = `<svg class="sfc-ark" width="${maxX + 20}" height="${Math.max(y + 10, 220)}" viewBox="0 0 ${maxX + 20} ${Math.max(y + 10, 220)}">${s}
        ${k.trin.length ? "" : `<text x="24" y="40" class="fbd-tom">Ingen trin. Klik på Trin i værktøjslinjen.</text>`}</svg>`;
      this.liveTrin = [...this.el.querySelectorAll("[data-x]")];
      this.liveTid = [...this.el.querySelectorAll("[data-t]")];
      if (!udenProps) this.tegnProps();
      this.live(true);
    }
    live(nu) {
      if (!nu && (this.tik = (this.tik || 0) + 1) % 4) return;
      const T = this.tags();
      if (!T || !this.liveTrin) return;
      for (const g of this.liveTrin) { const t = T.find(g.dataset.x); g.classList.toggle("aktiv", !!(t && t.type === "SFC_STEP" && t.v.X)); }
      for (const e of this.liveTid) {
        const t = T.find(e.dataset.t), d = this.trin(e.dataset.t);
        const txt = t && t.type === "SFC_STEP" && t.v.X ? `T = ${(t.v.T / 1000).toFixed(1).replace(".", ",")} s` : d && d.pre ? `PRE ${d.pre} ms` : "";
        if (e.textContent !== txt) e.textContent = txt;
      }
    }

    tegnProps() {
      if (this.el.hidden) return;
      const v = this.valgt, P = this.props, k = this.kilde;
      if (v.type === "trin") {
        const S = this.trin(v.id);
        if (!S) { this.valgt = { type: "ingen" }; return this.tegnProps(); }
        P.innerHTML = `<div class="prop-hoved"><b>Trin</b> <span>${esc(S.id)} · SFC_STEP</span> <em>Actions kører, mens trinnet er aktivt. ${esc(S.id)}.X er 1, når det er aktivt, og ${esc(S.id)}.T er tiden i trinnet (ms).</em></div>
          <div class="prop-felter"><label class="prop-felt"><span>Navn</span><input data-navn value="${esc(S.id)}" autocomplete="off" spellcheck="false"></label>
            <label class="prop-felt"><span>PRE (ms)</span><input data-pre value="${S.pre || ""}" inputmode="numeric" placeholder="0" style="width:80px"></label>
            <label class="prop-felt sfc-check"><input type="checkbox" data-init ${S.initial ? "checked" : ""}> Initialtrin</label></div>
          <div class="sfc-actions">${S.actions.map((a, i) => `<div class="sfc-action"><select data-aq="${i}" aria-label="Kvalifikator">${PLC.sfc.Q.map(q => `<option${q === a.q ? " selected" : ""}>${q}</option>`).join("")}</select>
            <textarea data-at="${i}" rows="${Math.max(1, Math.min(6, String(a.tekst).split("\n").length))}" spellcheck="false" placeholder="ST, fx Pump_P1 := 1;">${esc(a.tekst)}</textarea>
            <button type="button" data-adel="${i}" title="Slet action" aria-label="Slet action">×</button></div>`).join("") || '<div class="sfc-ingen">Ingen actions endnu.</div>'}</div>
          <div class="prop-fejl" data-navnfejl hidden></div>
          <div class="prop-knapper"><button type="button" data-h="action">+ Action</button><button type="button" data-h="trin">+ Trin under</button><button type="button" data-h="gren">+ Gren</button><button type="button" data-h="slet" class="slet">Slet trin</button></div>
          <div class="sfc-q-hjaelp"><b>N</b> kører i hvert scan, mens trinnet er aktivt. BOOL-tags sættes til 0, når trinnet forlades. <b>P1</b> kører én gang, når trinnet bliver aktivt. <b>P0</b> kører én gang, når det forlades.</div>`;
      } else if (v.type === "tran") {
        const o = k.overgange[v.i];
        P.innerHTML = `<div class="prop-hoved"><b>Transition</b> <span>${esc(o.fra)} → ${esc(o.til)}</span> <em>Når betingelsen (ST) er sand, og ${esc(o.fra)} er aktivt, går sekvensen videre.</em></div>
          <div class="prop-felter"><label class="prop-felt sfc-bet-felt"><span>Betingelse</span><input data-bet value="${esc(o.bet)}" list="dl-BOOL" placeholder="fx Start_PB AND Level_LT < 50.0" autocomplete="off" spellcheck="false"></label>
            <label class="prop-felt"><span>Til trin</span><select data-til>${k.trin.map(t => `<option${lig(t.id, o.til) ? " selected" : ""}>${esc(t.id)}</option>`).join("")}</select></label></div>
          <div class="prop-knapper"><button type="button" data-h="venstre" title="Højere prioritet i grenen">◀ Flyt til venstre</button><button type="button" data-h="slet" class="slet">Slet transition</button></div>`;
      } else {
        P.innerHTML = `<div class="prop-hoved"><b>SFC</b> <em>Klik på et trin for at give det actions, eller på en transition for at skrive betingelsen. Trin laver et nyt trin under det valgte, og Gren laver en ekstra vej.</em></div>
          <details class="fbd-tekst"${this.tekstAaben ? " open" : ""}><summary>Diagram som tekst</summary>
            <textarea data-tekst rows="${Math.min(14, Math.max(4, PLC.sfc.tilTekst(k).split("\n").length))}" spellcheck="false">${esc(PLC.sfc.tilTekst(k))}</textarea>
            <div class="prop-knapper"><button type="button" data-h="tekst">Anvend tekst</button></div><div class="prop-fejl" data-tekstfejl hidden></div></details>`;
      }
      const $ = s => P.querySelector(s);
      const det = $("details.fbd-tekst");
      if (det) det.addEventListener("toggle", () => { this.tekstAaben = det.open; });
      const enter = f => f.addEventListener("keydown", e => { if (e.key === "Enter") f.blur(); });
      if (v.type === "trin") {
        const S = this.trin(v.id);
        const n = $("[data-navn]");
        enter(n);
        n.addEventListener("change", () => { const f = this.omdoeb(S, n.value); if (f) { const fe = $("[data-navnfejl]"); fe.hidden = false; fe.textContent = f; } });
        const pre = $("[data-pre]"); enter(pre);
        pre.addEventListener("change", () => { const x = Math.max(0, parseInt(pre.value, 10) || 0); if (x !== (S.pre || 0)) { this.gem(); S.pre = x; this.aendret(); } });
        $("[data-init]").addEventListener("change", e => { this.gem(); for (const t of k.trin) t.initial = false; S.initial = true; if (!e.target.checked) S.initial = true; this.aendret(); });
        P.querySelectorAll("[data-aq]").forEach(f => f.addEventListener("change", () => { this.gem(); S.actions[+f.dataset.aq].q = f.value; this.aendret(); }));
        P.querySelectorAll("[data-at]").forEach(f => {
          let gemt = false, t;
          f.addEventListener("input", () => {
            if (!gemt) { this.gem(); gemt = true; }
            S.actions[+f.dataset.at].tekst = f.value;
            f.rows = Math.max(1, Math.min(6, f.value.split("\n").length));
            clearTimeout(t); t = setTimeout(() => this.aendret(true), 350);
          });
          f.addEventListener("blur", () => { gemt = false; });
          f.addEventListener("keydown", e => e.stopPropagation());
        });
        P.querySelectorAll("[data-adel]").forEach(b => b.addEventListener("click", () => { this.gem(); S.actions.splice(+b.dataset.adel, 1); this.aendret(); }));
      }
      if (v.type === "tran") {
        const o = k.overgange[v.i], b = $("[data-bet]");
        let t;
        b.addEventListener("input", () => { if (!b.dataset.g) { this.gem(); b.dataset.g = 1; } o.bet = b.value.trim(); clearTimeout(t); t = setTimeout(() => this.aendret(true), 350); });
        b.addEventListener("blur", () => { delete b.dataset.g; });
        b.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") b.blur(); });
        $("[data-til]").addEventListener("change", e => { this.gem(); o.til = e.target.value; this.aendret(); });
      }
      P.querySelectorAll("[data-h]").forEach(b => b.addEventListener("click", () => {
        const h = b.dataset.h;
        if (h === "slet") this.slet();
        else if (h === "action") this.nyAction();
        else if (h === "trin") this.nyTrin();
        else if (h === "gren") this.gren();
        else if (h === "venstre") {
          const o = k.overgange[v.i], før = k.overgange.map((x, i) => lig(x.fra, o.fra) && i < v.i ? i : -1).filter(i => i >= 0).pop();
          if (før == null) return;
          this.gem(); k.overgange.splice(v.i, 1); k.overgange.splice(før, 0, o); this.valgt = { type: "tran", i: før }; this.aendret();
        } else if (h === "tekst") {
          const f = this.saetTekst($("[data-tekst]").value), fe = $("[data-tekstfejl]");
          if (f && fe) { fe.hidden = false; fe.textContent = f; }
        }
      }));
    }
  }
  PLC.SfcEditor = SfcEditor;
})(window);
