/* Maskinenoter PLC-simulator: tankanlægget (niveau 4 og frem).
   En procestank med fødepumpe P1, reguleringsventil FCV1 på tilløbet, afløbsventil V2, et forbrug med
   håndventil, varmelegeme E1, niveautransmitter LT1 (analog), temperaturtransmitter TT1 (analog) og
   overløbsvagt LSHH. Samme betjeningspanel som motoranlægget (S0, S1, S3, S5, H1-H3 og horn). */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  const KNAPPER = [
    { navn: "Stop_PB",  kode: "S0", tekst: "Stop",  farve: "roed", nc: true },
    { navn: "Start_PB", kode: "S1", tekst: "Start", farve: "groen" },
    { navn: "Reset_PB", kode: "S3", tekst: "Reset", farve: "blaa" },
  ];
  const LAMPER = [
    { navn: "Lamp_Run",   kode: "H1", tekst: "Drift", farve: "groen" },
    { navn: "Lamp_Fault", kode: "H2", tekst: "Alarm", farve: "roed" },
    { navn: "Lamp_Info",  kode: "H3", tekst: "Info",  farve: "gul" },
  ];
  // Tankens placering i tegningen
  const T = { x0: 190, x1: 320, y0: 34, y1: 214 };
  const HOEJ = T.y1 - T.y0;
  const yAf = pct => T.y1 - HOEJ * pct / 100;

  class TankAnlaeg {
    constructor(el) {
      this.el = el;
      this.io = PLC.niveauer.TANK_IO;
      this.nulstil();
      this.byg();
    }
    nulstil() {
      this.trykket = new Set();
      this.auto = false;
      this.niveau = 20;       // %
      this.temp = 20;         // °C
      this.forbrug = this.forbrug != null ? this.forbrug : 0;   // håndventil på forbruget, 0-100 %
      this.haandLT = false; this.haandLTv = 50;
      this.haandTT = false; this.haandTTv = 20;
      this.ud = {};
      this.flow = { p1: 0, fcv: 0, v2: 0, forbrug: 0 };
      this.overloeb = 0;
      this.toer = 0;
    }
    indgange() {
      const lt = this.haandLT ? this.haandLTv : this.niveau;
      return {
        Stop_PB: this.trykket.has("Stop_PB") ? 0 : 1,
        Start_PB: +this.trykket.has("Start_PB"),
        Reset_PB: +this.trykket.has("Reset_PB"),
        Auto_SW: this.auto ? 1 : 0,
        Level_HH: this.niveau >= 95 ? 0 : 1,
        Level_LT: Math.round(lt * 100) / 100,
        Temp_TT: Math.round((this.haandTT ? this.haandTTv : this.temp) * 100) / 100,
      };
    }
    trin(dt, ud) {
      this.ud = ud;
      const s = dt / 1000, L = this.niveau;
      const fcv = Math.max(0, Math.min(100, +ud.Valve_FCV || 0));
      const ind = (ud.Pump_P1 ? 6 : 0) + 6 * fcv / 100;                      // %/s
      const rod = Math.sqrt(Math.max(0, L) / 100);
      const ud2 = (ud.Valve_V2 ? 9 : 0) * rod + 5 * (this.forbrug / 100) * rod;  // %/s
      this.flow = { p1: ud.Pump_P1 && L < 100 ? 1 : 0, fcv: fcv > 0.5 && L < 100 ? 1 : 0, v2: ud.Valve_V2 && L > 0.2 ? 1 : 0, forbrug: this.forbrug > 0 && L > 0.2 ? 1 : 0 };
      let ny = L + (ind - ud2) * s;
      if (ny >= 100) { ny = 100; this.overloeb += s * (ind > 0 ? 1 : 0); } else this.overloeb = Math.max(0, this.overloeb - s);
      this.niveau = Math.max(0, ny);
      // Temperatur: varmelegemet varmer hurtigere i lidt vand, tilløbet (15 °C) køler, og tanken taber varme til omgivelserne
      const masse = Math.max(this.niveau, 4);
      let dT = (ud.Heater_E1 ? 160 / (masse + 20) : 0) - 0.012 * (this.temp - 20);
      dT += ind * (15 - this.temp) / masse;
      this.temp = Math.max(5, Math.min(140, this.temp + dT * s));
      if (ud.Heater_E1 && this.niveau < 8) this.toer += s; else this.toer = Math.max(0, this.toer - s);
    }

    /* ---------- Tegning ---------- */
    byg() {
      const knap = k => `<div class="knap-hus"><button type="button" class="tryk ${k.farve}" data-knap="${k.navn}" aria-label="${k.kode} ${k.tekst}"></button>
        <span class="skilt"><b>${k.kode}</b> ${k.tekst}${k.nc ? ' <i>NC</i>' : ""}</span></div>`;
      const lampe = l => `<div class="lampe-hus"><span class="lampe ${l.farve}" data-lampe="${l.navn}"></span><span class="skilt"><b>${l.kode}</b> ${l.tekst}</span></div>`;
      const dig = r => this.io.filter(s => s.retning === r && !s.type).map(s => `<span class="led" data-io="${s.navn}" title="${s.adresse} · ${s.navn}"><i></i>${s.adresse.split(".").pop()}</span>`).join("");
      const ana = r => this.io.filter(s => s.retning === r && s.type).map(s => `<span class="analog" title="${s.adresse} · ${s.navn}"><small>${s.adresse.split(".").pop()}</small><b data-analog="${s.navn}">0.0</b></span>`).join("");
      const skala = [0, 25, 50, 75, 100].map(p => `<line x1="${T.x1}" x2="${T.x1 + 6}" y1="${yAf(p)}" y2="${yAf(p)}" class="skala"/><text x="${T.x1 + 9}" y="${yAf(p) + 3}" class="skala-t">${p}</text>`).join("");
      this.el.innerHTML = `
      <div class="rack">
        <div class="rack-mod cpu"><b>CPU</b><span class="led run" data-run><i></i>RUN</span><span class="led ok"><i></i>OK</span></div>
        <div class="rack-mod"><b>Local:1 · DI</b><div class="leds">${dig("ind")}</div></div>
        <div class="rack-mod"><b>Local:2 · DO</b><div class="leds">${dig("ud")}</div></div>
        <div class="rack-mod"><b>Local:3 · AI</b><div class="leds">${ana("ind")}</div></div>
        <div class="rack-mod"><b>Local:4 · AO</b><div class="leds">${ana("ud")}</div></div>
      </div>
      <div class="panel-front">
        <div class="panel-titel">Betjeningspanel</div>
        <div class="lamper">${LAMPER.map(lampe).join("")}
          <div class="lampe-hus"><span class="horn" data-lampe="Horn"><svg viewBox="0 0 40 28"><path class="horn-krop" d="M4 10h7l10-7v22l-10-7H4z"/><path class="horn-lyd" d="M26 8q4 6 0 12M30 4q8 10 0 20"/></svg></span><span class="skilt"><b>P2</b> Horn</span></div>
        </div>
        <div class="knapper">${KNAPPER.map(knap).join("")}
          <div class="knap-hus"><button type="button" class="noegle" data-noegle aria-label="S5 Auto"><span></span></button>
            <span class="skilt"><b>S5</b> Auto <i data-noegle-tekst>Fra</i></span></div>
        </div>
      </div>
      <div class="baand-hus tank-hus">
        <svg class="tank" viewBox="0 0 500 262" role="img" aria-label="Procestank med pumpe, ventiler, varmelegeme og transmittere">
          <defs>
            <clipPath id="tank-clip"><rect x="${T.x0 + 2}" y="${T.y0 + 2}" width="${T.x1 - T.x0 - 4}" height="${HOEJ - 4}" rx="10"/></clipPath>
            <linearGradient id="vand" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4aa3e0"/><stop offset="1" stop-color="#1d5f99"/></linearGradient>
          </defs>
          <!-- Tilløb 1: fødepumpe P1 -->
          <path d="M8 76H${T.x0}" class="roer" data-roer="p1"/>
          <g transform="translate(78 76)" data-pumpe>
            <circle r="15" class="pumpe"/><path d="M-9 -11L13 0L-9 11" class="pumpe-pil"/>
          </g>
          <text x="78" y="52" class="mrk" text-anchor="middle">P1</text>
          <!-- Tilløb 2: reguleringsventil FCV1 -->
          <path d="M8 130H${T.x0}" class="roer" data-roer="fcv"/>
          <g transform="translate(118 130)">
            <path d="M-12 -8L12 8V-8L-12 8Z" class="ventil" data-ventil="fcv"/>
            <path d="M0 0V-16M-8 -16h16" class="aktuator"/><rect x="-9" y="-27" width="18" height="11" rx="3" class="aktuator-hus"/>
          </g>
          <text x="118" y="158" class="mrk" text-anchor="middle">FCV1</text>
          <text x="118" y="170" class="mrk lille" text-anchor="middle" data-fcv-tekst>0 %</text>
          <!-- Tanken -->
          <rect x="${T.x0}" y="${T.y0}" width="${T.x1 - T.x0}" height="${HOEJ}" rx="12" class="tank-krop"/>
          <g clip-path="url(#tank-clip)">
            <rect x="${T.x0}" y="${yAf(20)}" width="${T.x1 - T.x0}" height="${HOEJ}" fill="url(#vand)" data-vand/>
          </g>
          <path d="M${T.x0 + 22} ${T.y1 - 14}l8 -10l8 10l8 -10l8 10l8 -10l8 10l8 -10l8 10l8 -10l8 10" class="varme" data-varme/>
          <text x="${T.x0 + 66}" y="${T.y1 - 24}" class="mrk lille" text-anchor="middle">E1</text>
          <rect x="${T.x0}" y="${T.y0}" width="${T.x1 - T.x0}" height="${HOEJ}" rx="12" class="tank-kant"/>
          ${skala}
          <text x="${(T.x0 + T.x1) / 2}" y="${T.y0 + 30}" class="tank-pct" text-anchor="middle" data-pct>20 %</text>
          <text x="${(T.x0 + T.x1) / 2}" y="${T.y0 + 48}" class="tank-temp" text-anchor="middle" data-temp>20 °C</text>
          <!-- LSHH ved 95 % -->
          <path d="M${T.x0} ${yAf(95)}h-14" class="instr-linje"/><circle cx="${T.x0 - 26}" cy="${yAf(95)}" r="12" class="instr-cirkel" data-lshh/><text x="${T.x0 - 26}" y="${yAf(95) + 3}" class="instr-t" text-anchor="middle">LSHH</text>
          <!-- LT1 og TT1 -->
          <path d="M${T.x1 + 26} ${T.y0 + 20}h20" class="instr-linje"/><circle cx="${T.x1 + 60}" cy="${T.y0 + 20}" r="14" class="instr-cirkel"/><text x="${T.x1 + 60}" y="${T.y0 + 18}" class="instr-t" text-anchor="middle">LT</text><text x="${T.x1 + 60}" y="${T.y0 + 27}" class="instr-t" text-anchor="middle">1</text>
          <text x="${T.x1 + 80}" y="${T.y0 + 24}" class="mrk lille" data-lt-tekst></text>
          <path d="M${T.x1} ${T.y1 - 40}h46" class="instr-linje"/><circle cx="${T.x1 + 60}" cy="${T.y1 - 40}" r="14" class="instr-cirkel"/><text x="${T.x1 + 60}" y="${T.y1 - 42}" class="instr-t" text-anchor="middle">TT</text><text x="${T.x1 + 60}" y="${T.y1 - 33}" class="instr-t" text-anchor="middle">1</text>
          <text x="${T.x1 + 80}" y="${T.y1 - 36}" class="mrk lille" data-tt-tekst></text>
          <!-- Forbrug (håndventil) og afløb V2 -->
          <path d="M${T.x1 - 30} ${T.y1}V246H492" class="roer" data-roer="v2"/>
          <g transform="translate(400 246)"><path d="M-12 -8L12 8V-8L-12 8Z" class="ventil" data-ventil="v2"/><rect x="-6" y="-24" width="12" height="10" class="spole" data-spole/><path d="M0 0V-14" class="aktuator"/></g>
          <text x="430" y="238" class="mrk">V2</text>
          <path d="M${T.x0 + 30} ${T.y1}V234H8" class="roer" data-roer="forbrug"/>
          <g transform="translate(90 234)"><path d="M-12 -8L12 8V-8L-12 8Z" class="ventil" data-ventil="forbrug"/><path d="M0 0V-13M-7 -13h14" class="aktuator"/></g>
          <text x="90" y="258" class="mrk lille" text-anchor="middle">Forbrug</text>
          <text x="492" y="20" text-anchor="end" class="mrk" data-status></text>
        </svg>
        <div class="tank-knapper">
          <label class="skyder"><span>Forbrug (håndventil)</span><input type="range" min="0" max="100" step="5" value="${this.forbrug}" data-forbrug><output data-forbrug-v>${this.forbrug} %</output></label>
          <label class="skyder"><span><input type="checkbox" data-haand="LT"> Simulér LT1</span><input type="range" min="0" max="100" step="0.5" value="${this.haandLTv}" data-haand-v="LT" disabled><output data-haand-o="LT">${this.haandLTv} %</output></label>
          <label class="skyder"><span><input type="checkbox" data-haand="TT"> Simulér TT1</span><input type="range" min="0" max="120" step="0.5" value="${this.haandTTv}" data-haand-v="TT" disabled><output data-haand-o="TT">${this.haandTTv} °C</output></label>
          <button type="button" data-tank-nulstil>Tøm tanken til 20 %</button>
        </div>
      </div>
      <div class="advarsel" data-advarsel hidden></div>`;

      const $ = s => this.el.querySelector(s);
      this.dom = {
        lamper: [...this.el.querySelectorAll("[data-lampe]")], leds: [...this.el.querySelectorAll("[data-io]")],
        analog: [...this.el.querySelectorAll("[data-analog]")], run: $("[data-run]"),
        knapper: [...this.el.querySelectorAll("[data-knap]")], noegle: $("[data-noegle]"), noegleTekst: $("[data-noegle-tekst]"),
        vand: $("[data-vand]"), pct: $("[data-pct]"), temp: $("[data-temp]"), varme: $("[data-varme]"),
        roer: [...this.el.querySelectorAll("[data-roer]")], ventiler: [...this.el.querySelectorAll("[data-ventil]")],
        pumpe: $("[data-pumpe]"), spole: $("[data-spole]"), lshh: $("[data-lshh]"),
        fcvTekst: $("[data-fcv-tekst]"), ltTekst: $("[data-lt-tekst]"), ttTekst: $("[data-tt-tekst]"),
        status: $("[data-status]"), advarsel: $("[data-advarsel]"),
      };
      for (const b of this.dom.knapper) {
        const navn = b.dataset.knap;
        const ned = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} this.trykket.add(navn); };
        const op = () => this.trykket.delete(navn);
        b.addEventListener("pointerdown", ned);
        b.addEventListener("pointerup", op);
        b.addEventListener("pointercancel", op);
        b.addEventListener("lostpointercapture", op);
        b.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); this.trykket.add(navn); } });
        b.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") this.trykket.delete(navn); });
        b.addEventListener("contextmenu", e => e.preventDefault());
      }
      this.dom.noegle.addEventListener("click", () => { this.auto = !this.auto; });
      $("[data-forbrug]").addEventListener("input", e => { this.forbrug = +e.target.value; $("[data-forbrug-v]").textContent = this.forbrug + " %"; });
      for (const c of this.el.querySelectorAll("[data-haand]")) c.addEventListener("change", () => {
        const k = c.dataset.haand;
        this["haand" + k] = c.checked;
        $(`[data-haand-v="${k}"]`).disabled = !c.checked;
        if (c.checked) { const v = k === "LT" ? this.niveau : this.temp; this["haand" + k + "v"] = Math.round(v * 2) / 2; $(`[data-haand-v="${k}"]`).value = this["haand" + k + "v"]; }
        $(`[data-haand-o="${k}"]`).textContent = this["haand" + k + "v"] + (k === "LT" ? " %" : " °C");
      });
      for (const r of this.el.querySelectorAll("[data-haand-v]")) r.addEventListener("input", () => {
        const k = r.dataset.haandV;
        this["haand" + k + "v"] = +r.value;
        $(`[data-haand-o="${k}"]`).textContent = r.value + (k === "LT" ? " %" : " °C");
      });
      $("[data-tank-nulstil]").addEventListener("click", () => { this.niveau = 20; this.temp = 20; });
    }
    tegn(c) {
      const ud = this.ud || {}, ind = this.indgange(), d = this.dom;
      for (const l of d.lamper) l.classList.toggle("til", !!ud[l.dataset.lampe]);
      for (const l of d.leds) { const n = l.dataset.io; l.classList.toggle("til", !!(n in ind ? ind[n] : ud[n])); }
      for (const a of d.analog) { const n = a.dataset.analog; const v = n in ind ? ind[n] : (+ud[n] || 0); a.textContent = v.toFixed(1); }
      d.run.classList.toggle("til", !!(c && c.koerer));
      for (const b of d.knapper) b.classList.toggle("nede", this.trykket.has(b.dataset.knap));
      d.noegle.classList.toggle("til", this.auto);
      d.noegleTekst.textContent = this.auto ? "Til" : "Fra";
      d.vand.setAttribute("y", yAf(this.niveau).toFixed(1));
      d.pct.textContent = this.niveau.toFixed(1).replace(".", ",") + " %";
      d.temp.textContent = this.temp.toFixed(1).replace(".", ",") + " °C";
      d.varme.classList.toggle("til", !!ud.Heater_E1);
      for (const r of d.roer) r.classList.toggle("flyder", !!this.flow[r.dataset.roer]);
      const aaben = { fcv: (+ud.Valve_FCV || 0) > 0.5, v2: !!ud.Valve_V2, forbrug: this.forbrug > 0 };
      for (const v of d.ventiler) v.classList.toggle("aaben", !!aaben[v.dataset.ventil]);
      d.pumpe.classList.toggle("til", !!ud.Pump_P1);
      d.spole.classList.toggle("til", !!ud.Valve_V2);
      d.lshh.classList.toggle("fejl", ind.Level_HH === 0);
      d.fcvTekst.textContent = Math.max(0, Math.min(100, +ud.Valve_FCV || 0)).toFixed(0) + " %";
      d.ltTekst.textContent = (this.haandLT ? "Sim. " : "") + ind.Level_LT.toFixed(1).replace(".", ",") + " %";
      d.ttTekst.textContent = (this.haandTT ? "Sim. " : "") + ind.Temp_TT.toFixed(1).replace(".", ",") + " °C";
      d.status.textContent = ud.Pump_P1 ? "P1 kører" : "";
      let adv = "";
      if (this.overloeb > 0.5) adv = "Tanken løber over! Pumpen eller ventilen fylder stadig, selvom tanken er fuld. Programmet skal stoppe tilløbet, fx ved Level_HH = 0.";
      else if (this.toer > 1) adv = "Varmelegemet E1 er tændt, men der er næsten intet vand i tanken. Det brænder over! Tænd kun E1, når det er dækket af vand.";
      else if (this.temp > 100) adv = "Vandet koger! Temperaturen er over 100 °C.";
      d.advarsel.hidden = !adv;
      d.advarsel.textContent = adv;
    }
  }

  PLC.TankAnlaeg = TankAnlaeg;
})(window);
