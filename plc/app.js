/* Maskinenoter PLC-simulator: siden (niveauer, opgaver, controller-loop, tags, testcases og fremskridt).
   Fremskridt gemmes i localStorage og i Supabase-tabellen plc_fremskridt (vises ikke på profilen). */
(function () {
  "use strict";
  const PLC = window.PLC, L = PLC.ladder, N = PLC.niveauer;
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const NOEGLE = "mn-plc-v1";

  /* ---------- Gemt tilstand ---------- */
  let gemt = (() => { try { return JSON.parse(localStorage.getItem(NOEGLE)) || {}; } catch (e) { return {}; } })();
  gemt.prog = gemt.prog || {};     // opgave-id -> { tags, rungs:[{k,t}], tid }
  gemt.klaret = gemt.klaret || {}; // opgave-id -> ISO-tid
  const gemLokalt = () => { try { localStorage.setItem(NOEGLE, JSON.stringify(gemt)); } catch (e) {} };

  // Program <-> kompakt lagring. Ladder gemmes som neutral text pr. rung, de andre sprog som deres kilde-objekt.
  // En opgave kan have flere rutiner (niveau 6): opgave.rutiner = [{ navn, sprog }]. Ellers én MainRoutine.
  const rutineDefs = o => o.rutiner || [{ navn: "MainRoutine", sprog: o.sprog || "ladder" }];
  const loesningAf = (o, navn) => o.rutiner ? o.loesning[navn] : o.loesning;
  const rutineTilLager = r => r.sprog === "ladder"
    ? { navn: r.navn, sprog: r.sprog, rungs: r.kilde.rungs.map(x => ({ k: x.kommentar || "", t: L.rungTekst(x) })) }
    : { navn: r.navn, sprog: r.sprog, kilde: r.kilde };
  function tilLager(p) {
    const l = { tags: p.tags, alias: p.alias || {}, sprog: p.rutiner[0].sprog };
    if (p.rutiner.length === 1) Object.assign(l, rutineTilLager(p.rutiner[0]));
    else l.rutiner = p.rutiner.map(rutineTilLager);
    delete l.navn;
    return l;
  }
  function rutineFraLager(x, sprog) {
    if (sprog === "ladder") {
      const rungs = ((x && x.rungs) || []).map(r => { let el = []; try { el = L.fraTekst(r.t); } catch (e) {} return { kommentar: r.k || "", el }; });
      return { rungs: rungs.length ? rungs : [{ kommentar: "", el: [] }] };
    }
    return (x && x.kilde) || PLC.sprog[sprog].tom();
  }
  // Startprogrammet: tomt, eller et program med fejl i (fejlfindingsopgaver har opgave.start)
  function startKilde(o, d) {
    const st = o.start && (o.rutiner ? o.start[d.navn] : o.start);
    return st != null ? LOESNING[d.sprog].kilde(st) : rutineFraLager(null, d.sprog);
  }
  function fraLager(l, o) {
    const defs = rutineDefs(o);
    const gemte = l ? (l.rutiner || [{ navn: defs[0].navn, sprog: l.sprog || "ladder", rungs: l.rungs, kilde: l.kilde }]) : [];
    const rutiner = defs.map(d => {
      const x = gemte.find(g => g.navn === d.navn && (g.sprog || "ladder") === d.sprog);
      return { navn: d.navn, sprog: d.sprog, kilde: x ? rutineFraLager(x, d.sprog) : startKilde(o, d) };
    });
    return { tags: (l && l.tags) || [], alias: Object.assign({}, l && l.alias), rutiner };
  }
  let aktivR = 0;
  const rutine = () => program.rutiner[aktivR];
  const sprogAf = () => PLC.sprog[rutine().sprog];

  /* ---------- Supabase ---------- */
  let sb = null;
  function medAuth(fn) { if (window.mnAuth) fn(window.mnAuth); else document.addEventListener("mn-auth", () => fn(window.mnAuth), { once: true }); }
  medAuth(a => {
    sb = a;
    a.klient.from("plc_fremskridt").select("opgave,klaret,klaret_tid,program,opdateret").then(r => {
      if (r.error) { console.warn("PLC: kunne ikke hente fremskridt", r.error.message); return; }
      let nyt = false;
      for (const row of r.data || []) {
        if (row.klaret && !gemt.klaret[row.opgave]) { gemt.klaret[row.opgave] = row.klaret_tid || row.opdateret; nyt = true; }
        const lok = gemt.prog[row.opgave];
        if (row.program && (!lok || (lok.tid || "") < (row.opdateret || ""))) {
          gemt.prog[row.opgave] = Object.assign({}, row.program, { tid: row.opdateret });
          nyt = true;
          if (row.opgave === aktiv.id) visOpgave(aktiv.id, true);
        }
      }
      if (nyt) { gemLokalt(); tegnNiveauer(); tegnListe(); }
    });
  });
  const venter = new Map();
  function gemServer(id, straks) {
    if (!sb) return;
    clearTimeout(venter.get(id));
    const send = () => {
      venter.delete(id);
      const l = gemt.prog[id];
      const række = { bruger_id: sb.bruger.id, opgave: id, klaret: !!gemt.klaret[id], klaret_tid: gemt.klaret[id] || null,
                      program: l ? Object.assign({}, l, { tid: undefined }) : null, opdateret: new Date().toISOString() };
      sb.klient.from("plc_fremskridt").upsert(række, { onConflict: "bruger_id,opgave" })
        .then(r => { if (r.error) console.warn("PLC: kunne ikke gemme", r.error.message); });
    };
    if (straks) send(); else venter.set(id, setTimeout(send, 4000));
  }
  addEventListener("pagehide", () => { for (const [id, t] of venter) { clearTimeout(t); venter.set(id, null); gemServer(id, true); } });

  /* ---------- Controller, anlæg og editor ---------- */
  // Hvert anlæg har sin egen controller med sin I/O-konfiguration
  const KLASSE = { motor: PLC.MotorAnlaeg, tank: PLC.TankAnlaeg, kasse: PLC.KasseAnlaeg, sorter: PLC.SorterAnlaeg };
  let anlaegNavn = "motor";
  let ctrl = new PLC.Controller(N.MOTOR_IO);
  let anlaeg = new PLC.MotorAnlaeg($("#anlaeg"));
  const IO = () => N.ANLAEG[anlaegNavn].io;
  function skiftAnlaeg(navn) {
    if (navn === anlaegNavn) return;
    anlaegNavn = navn;
    ctrl = new PLC.Controller(IO());
    anlaeg = new KLASSE[navn]($("#anlaeg"));
    $("#anlaeg-navn").innerHTML = `${esc(N.ANLAEG[navn].navn)} <span>${esc(N.ANLAEG[navn].under)}</span>`;
  }
  let program = { tags: [], alias: {}, rutiner: [{ navn: "MainRoutine", sprog: "ladder", kilde: { rungs: [{ kommentar: "", el: [] }] } }] };
  const onAendring = kilde => { rutine().kilde = kilde; programAendret(); };
  const EDITORER = {
    ladder: new PLC.LadderEditor({ el: $("#ladder"), props: $("#egenskaber"), tags: () => ctrl.tags, onAendring }),
    fbd: new PLC.FbdEditor({ el: $("#fbd"), props: $("#egenskaber"), tags: () => ctrl.tags, onAendring }),
    sfc: new PLC.SfcEditor({ el: $("#sfc"), props: $("#egenskaber"), tags: () => ctrl.tags, onAendring, omdoeb: (g, n) => omdoeb(g, n) }),
    st: new PLC.StEditor({ el: $("#st"), props: $("#egenskaber"), tags: () => ctrl.tags, onAendring }),
  };
  let editor = EDITORER.ladder;
  let aktiv = N.OPGAVER[0];

  function synkTags() {
    const findes = n => { const t = ctrl.tags.find(n); return !!(t && t.fast) || program.tags.some(t => t.navn.toLowerCase() === n.toLowerCase()); }
    const typeAf = n => { const t = ctrl.tags.find(n) || program.tags.find(x => x.navn.toLowerCase() === n.toLowerCase()); return t ? t.type : null; };
    for (const r of program.rutiner)
      for (const t of PLC.sprog[r.sprog].nyeTags(r.kilde, findes, typeAf)) program.tags.push({ navn: t.navn, type: t.type, beskrivelse: "" });
  }
  function indlaes() {
    synkTags();
    const res = ctrl.indlaes(program);
    const før = JSON.stringify(editor.fejl);
    editor.fejl = res.fejl.filter(f => !f.rutine || f.rutine === rutine().navn);
    tegnRutiner(res);
    // Kun diagrammet tegnes om (ikke egenskabspanelet), så et felt man skriver i beholder fokus
    if (før !== JSON.stringify(editor.fejl)) editor.tegn(document.activeElement && $("#egenskaber").contains(document.activeElement));
    tegnFejl(res);
    tegnTags();
    tegnDatalister();
    return res;
  }
  function programAendret() {
    indlaes();
    gemt.prog[aktiv.id] = Object.assign(tilLager(program), { tid: new Date().toISOString() });
    gemLokalt();
    gemServer(aktiv.id);
    $("#testresultat").innerHTML = "";
  }

  // Scan-loop: 10 ms scan, anlæg og visning opdateres hver frame
  let sidst = performance.now(), tagTik = 0, vistFault = null;
  function loop(nu) {
    let dt = Math.min(100, nu - sidst);
    sidst = nu;
    while (dt > 0) {
      const s = Math.min(10, dt);
      if (anlaeg.base) anlaeg.base(ctrl, s);   // fx et vision-kamera, der læser og skriver base tags
      const ind = anlaeg.indgange();
      for (const k in ind) ctrl.saetInd(k, ind[k]);
      ctrl.scan(s);
      anlaeg.trin(s, ctrl.udgange());
      dt -= s;
    }
    anlaeg.tegn(ctrl);
    editor.live();
    if (ctrl.fault !== vistFault) { vistFault = ctrl.fault; tegnStatus(); tegnFejl({ fejl: ctrl.fejl, advarsler: ctrl.advarsler }); }
    if (++tagTik % 4 === 0) liveTags();
    requestAnimationFrame(loop);
  }

  /* ---------- Status-bar ---------- */
  function tegnStatus() {
    const k = ctrl.koerer, ok = !ctrl.fejl.length;
    if (ctrl.fault) {
      $("#ctrl-tilstand").textContent = "Faulted";
      $("#ctrl-tilstand").className = "tilstand fejl";
      $("#ctrl-skift").textContent = "Ryd fejl og kør";
      return;
    }
    $("#ctrl-tilstand").textContent = k ? (ok ? "Rem Run" : "Rem Run · ændring med fejl") : "Rem Prog";
    $("#ctrl-tilstand").className = "tilstand " + (k ? (ok ? "run" : "fejl") : "prog");
    $("#ctrl-skift").textContent = k ? "Skift til Program" : "Skift til Run";
  }
  $("#ctrl-skift").addEventListener("click", () => {
    if (ctrl.fault) { ctrl.nulstil(); ctrl.koerer = true; indlaes(); } else ctrl.koerer = !ctrl.koerer;
    tegnStatus();
  });
  $("#ctrl-genstart").addEventListener("click", () => { ctrl.nulstil(); anlaeg.nulstil(); anlaeg.byg(); indlaes(); });

  /* ---------- Fejlvindue (som Errors-vinduet i Studio 5000) ---------- */
  function tegnFejl(res) {
    const el = $("#fejlvindue");
    const linje = (f, type) => `<li class="${type}"><b>${type === "fejl" ? "Fejl" : "Advarsel"}</b>${program.rutiner.length > 1 && f.rutine ? ` · ${esc(f.rutine)}` : ""}${f.linje != null ? ` · Linje ${f.linje}` : f.rung != null ? ` · Rung ${f.rung}` : f.blok && !/^(oref|tran)/.test(f.blok) ? ` · ${esc(String(f.blok).split(".")[0])}` : ""}: ${esc(f.tekst)}</li>`;
    const fault = ctrl.fault ? `<div class="fv-hoved fault"><b>Major fault:</b> ${esc(ctrl.fault)}. Controlleren er stoppet, og udgangene er slukket. Ret programmet og tryk "Ryd fejl og kør".</div>` : "";
    el.innerHTML = fault + (res.fejl.length || res.advarsler.length
      ? `<div class="fv-hoved">Verificering: ${res.fejl.length} fejl, ${res.advarsler.length} ${res.advarsler.length === 1 ? "advarsel" : "advarsler"}${res.fejl.length ? ". Ændringen hentes først ned i controlleren, når fejlene er rettet. Indtil da kører den sidste fejlfri version" : ""}</div><ul>${res.fejl.map(f => linje(f, "fejl")).join("")}${res.advarsler.map(f => linje(f, "adv")).join("")}</ul>`
      : `<div class="fv-hoved ok">Verificering: 0 fejl, 0 advarsler</div>`);
    tegnStatus();
  }

  /* ---------- Controller Tags ---------- */
  function tegnDatalister() {
    const tags = ctrl.tags.liste();
    const bool = [];
    for (const t of tags) {
      if (t.type === "BOOL") bool.push(t.navn);
      else if (PLC.BLOK_UD && PLC.BLOK_UD[t.type]) { for (const m of PLC.BLOK_UD[t.type]) if (m !== "ACC") bool.push(t.navn + "." + m); }
      else if (PLC.MEDLEMMER[t.type]) for (const [m, mt] of Object.entries(PLC.MEDLEMMER[t.type])) if (mt === "BOOL") bool.push(t.navn + "." + m);
    }
    // FBD: også udgangene på blokke, der lige er sat ind (før tagget er oprettet)
    const fbdKilder = bool.slice();
    for (const r of program.rutiner) if (r.sprog === "fbd") for (const b of r.kilde.blokke || []) for (const m of PLC.BLOKKE[b.op].ud) if (m !== "ACC" && !fbdKilder.includes(b.id + "." + m)) fbdKilder.push(b.id + "." + m);
    const opt = l => l.map(n => `<option value="${esc(n)}">`).join("");
    $("#datalister").innerHTML = `<datalist id="dl-BOOL">${opt(bool)}</datalist><datalist id="dl-FBD">${opt(fbdKilder)}</datalist>
      <datalist id="dl-TIMER">${opt(tags.filter(t => t.type === "TIMER").map(t => t.navn))}</datalist>
      <datalist id="dl-COUNTER">${opt(tags.filter(t => t.type === "COUNTER").map(t => t.navn))}</datalist>
      <datalist id="dl-TIMER-COUNTER">${opt(tags.filter(t => t.type === "TIMER" || t.type === "COUNTER").map(t => t.navn))}</datalist>`;
  }
  function brugteTags() {
    const brugt = new Set();
    for (const r of program.rutiner) PLC.sprog[r.sprog].mapRefs(JSON.parse(JSON.stringify(r.kilde)), a => { brugt.add(String(a).split(".")[0].toLowerCase()); return a; });
    return brugt;
  }
  function tegnTags() {
    const brugt = brugteTags();
    const række = t => {
      const io = !!t.retning;
      const v = `<td class="tv" data-tag="${esc(t.navn)}"></td>`;
      return `<tr class="${io ? "io" : ""}${!io && !brugt.has(t.navn.toLowerCase()) ? " ubrugt" : ""}">
        <td class="tn"><button type="button" class="tn-knap" data-omdoeb="${esc(t.navn)}" title="Klik for at give tagget et nyt navn">${esc(t.navn)}</button>${io && t.navn !== kanonNavn(t) ? `<small class="std">standard: ${esc(kanonNavn(t))}</small>` : ""}</td>${v}<td class="tt">${io ? t.type : `<select data-type-tag="${esc(t.navn)}" aria-label="Datatype for ${esc(t.navn)}">${PLC.TYPER.map(x => `<option${x === t.type ? " selected" : ""}>${x}</option>`).join("")}</select>`}</td>
        <td class="tb">${io ? `<span class="adr">${esc(t.adresse)}</span> ${esc(t.beskrivelse)}` : (!brugt.has(t.navn.toLowerCase()) ? "Bruges ikke" : "")}</td>
        <td class="tx">${io || brugt.has(t.navn.toLowerCase()) ? "" : `<button type="button" data-slet-tag="${esc(t.navn)}" title="Slet tag" aria-label="Slet ${esc(t.navn)}">×</button>`}</td></tr>`;
    };
    const alle = ctrl.tags.liste();
    const egne = alle.filter(t => !t.retning).sort((a, b) => a.navn.localeCompare(b.navn));
    const opgAdr = new Set((aktiv.io || []).map(n => (IO().find(s => s.navn === n) || {}).adresse));
    const io = alle.filter(t => t.retning && opgAdr.has(t.adresse));
    const andreIo = alle.filter(t => t.retning && !io.includes(t));
    $("#tagtabel").innerHTML = `<table><thead><tr><th>Navn</th><th>Værdi</th><th>Type</th><th>Alias for / beskrivelse</th><th></th></tr></thead>
      <tbody><tr class="gruppe"><td colspan="5">Dine tags</td></tr>${egne.map(række).join("") || '<tr class="tom"><td colspan="5">Ingen endnu. Skriv et nyt navn i en instruktion, så oprettes tagget automatisk.</td></tr>'}
      <tr class="gruppe"><td colspan="5">I/O til denne opgave</td></tr>${io.map(række).join("")}
      <tr class="gruppe lukket" data-vis-io><td colspan="5">Øvrige I/O på anlægget (${andreIo.length}) ▸</td></tr>${andreIo.map(t => række(t).replace("<tr class=\"io", "<tr hidden class=\"io andet")).join("")}</tbody></table>`;
    liveTags();
  }
  function liveTags() {
    for (const td of document.querySelectorAll("#tagtabel td.tv")) {
      const t = ctrl.tags.find(td.dataset.tag);
      if (!t) continue;
      let h;
      if (t.type === "BOOL") h = `<button type="button" class="bit${t.v ? " til" : ""}" ${t.retning === "ind" ? "disabled title=\"Kommer fra anlægget\"" : 'title="Klik for at ændre værdien"'} data-skift="${esc(t.navn)}">${t.v}</button>`;
      else if (t.type === "TIMER" || t.type === "COUNTER") {
        const bits = t.type === "TIMER" ? ["EN", "TT", "DN"] : ["CU", "CD", "DN"];
        h = `<span class="acc">${t.v.ACC} / ${t.v.PRE}</span> ${bits.map(b => `<span class="flag${t.v[b] ? " til" : ""}">${b}</span>`).join("")}`;
      } else if (PLC.BLOK_UD && PLC.BLOK_UD[t.type]) {
        const ud = PLC.BLOK_UD[t.type];
        h = (ud.includes("ACC") ? `<span class="acc">${t.v.ACC} / ${t.v.PRE}</span> ` : "") + ud.filter(b => b !== "ACC").map(b => `<span class="flag${t.v[b] ? " til" : ""}">${b}</span>`).join("");
      } else if (t.type === "SFC_STEP") h = `<span class="flag${t.v.X ? " til" : ""}">X</span> <span class="acc">T ${Math.round(t.v.T)}</span>${t.v.PRE ? ` <span class="flag${t.v.DN ? " til" : ""}">DN</span>` : ""}`;
      else if (t.type === "REAL") h = `<span class="acc">${(Math.round(t.v * 100) / 100).toString().replace(".", ",")}</span>`;
      else h = `<span class="acc">${t.v}</span>`;
      if (td.innerHTML !== h) td.innerHTML = h;
    }
  }
  $("#tagtabel").addEventListener("click", e => {
    const s = e.target.closest("[data-skift]");
    if (s && !s.disabled) { const t = ctrl.tags.find(s.dataset.skift); if (t) t.v = t.v ? 0 : 1; liveTags(); return; }
    const d = e.target.closest("[data-slet-tag]");
    if (d) {
      const n = d.dataset.sletTag;
      program.tags = program.tags.filter(t => t.navn.toLowerCase() !== n.toLowerCase());
      ctrl.tags.slet(n);
      indlaes(); editor.tegn();
      gemt.prog[aktiv.id] = Object.assign(tilLager(program), { tid: new Date().toISOString() }); gemLokalt(); gemServer(aktiv.id);
      return;
    }
    const g = e.target.closest("[data-vis-io]");
    if (g) { g.classList.toggle("lukket"); document.querySelectorAll("#tagtabel tr.andet").forEach(r => r.hidden = g.classList.contains("lukket")); }
  });
  $("#tagtabel").addEventListener("change", e => {
    const s = e.target.closest("[data-type-tag]");
    if (!s) return;
    const d = program.tags.find(x => x.navn.toLowerCase() === s.dataset.typeTag.toLowerCase());
    if (!d) return;
    d.type = s.value;
    indlaes(); editor.tegn();
    gemt.prog[aktiv.id] = Object.assign(tilLager(program), { tid: new Date().toISOString() }); gemLokalt(); gemServer(aktiv.id);
  });
  $("#nyt-tag").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#nyt-tag-navn").value.trim(), type = $("#nyt-tag-type").value, fb = $("#nyt-tag-fejl");
    fb.textContent = "";
    if (!PLC.gyldigtNavn(n)) { fb.textContent = "Ugyldigt navn. Brug bogstaver, tal og _, start med et bogstav. Ingen mellemrum og ingen æ, ø eller å."; return; }
    if (ctrl.tags.find(n)) { fb.textContent = `Der findes allerede et tag, der hedder ${n}.`; return; }
    program.tags.push({ navn: n, type, beskrivelse: "" });
    $("#nyt-tag-navn").value = "";
    indlaes(); editor.tegn();
    gemt.prog[aktiv.id] = Object.assign(tilLager(program), { tid: new Date().toISOString() }); gemLokalt(); gemServer(aktiv.id);
  });

  /* ---------- Omdøb tags (også I/O-alias, som i Studio 5000) ---------- */
  const kanonNavn = t => (IO().find(s => s.adresse === t.adresse) || t).navn;
  const nuNavn = navn => { const s = IO().find(x => x.navn === navn); return (s && program.alias[s.adresse]) || navn; };
  function erstatNavn(kilde, gammel, ny, sprog) {
    const g = gammel.toLowerCase();
    (sprog ? PLC.sprog[sprog] : sprogAf()).mapRefs(kilde, v => {
      const l = v.toLowerCase();
      if (l === g) return ny;
      if (l.startsWith(g + ".")) return ny + v.slice(gammel.length);
      return v;
    });
  }
  function tegnIoTabel() {
    const el = $("#io-tabel");
    if (!el) return;
    el.innerHTML = "<tbody>" + aktiv.io.map(n => { const s = IO().find(x => x.navn === n), nu = nuNavn(n);
      return `<tr><td><code>${esc(nu)}</code>${nu !== n ? `<small class="std">${esc(n)}</small>` : ""}</td><td>${s.retning === "ind" ? "Ind" : "Ud"}${s.type ? `<small class="std">${s.type}</small>` : ""}</td><td>${esc(s.tekst)}</td></tr>`; }).join("") + "</tbody>";
  }
  function omdoeb(gammel, ny) {
    const t = ctrl.tags.find(gammel);
    if (!t) return "Tagget findes ikke";
    ny = ny.trim();
    if (ny === t.navn) return null;
    if (!PLC.gyldigtNavn(ny)) return "Ugyldigt navn. Brug bogstaver, tal og _, start med et bogstav. Ingen mellemrum og ingen æ, ø eller å.";
    const anden = ctrl.tags.find(ny);
    if (anden && anden !== t) return `Der findes allerede et tag, der hedder ${anden.navn}.`;
    const før = t.navn;
    if (t.retning) {
      if (ny === kanonNavn(t)) delete program.alias[t.adresse]; else program.alias[t.adresse] = ny;
    } else {
      const d = program.tags.find(x => x.navn.toLowerCase() === før.toLowerCase());
      if (d) d.navn = ny;
      ctrl.tags.omdoeb(t, ny);   // behold værdien
    }
    // Alle steder i programmet, der bruger tagget, får det nye navn (som i Studio 5000)
    program.rutiner.forEach((r, i) => { if (i !== aktivR) erstatNavn(r.kilde, før, ny, r.sprog); });
    const k = JSON.parse(JSON.stringify(editor.kilde));
    erstatNavn(k, før, ny);
    editor.fortryd = []; editor.gentag = [];
    editor.kilde = k;
    editor.aendret();
    tegnIoTabel();
    return null;
  }
  $("#tagtabel").addEventListener("click", e => {
    const b = e.target.closest("[data-omdoeb]");
    if (!b) return;
    const gammel = b.dataset.omdoeb, td = b.parentNode;
    td.innerHTML = `<input class="tn-input" value="${esc(gammel)}" spellcheck="false" autocomplete="off" aria-label="Nyt navn til ${esc(gammel)}">`;
    const f = td.querySelector("input");
    f.focus(); f.select();
    let færdig = false;
    const gem = annuller => {
      if (færdig) return; færdig = true;
      const fejl = annuller ? null : omdoeb(gammel, f.value);
      $("#nyt-tag-fejl").textContent = fejl || "";
      tegnTags();
    };
    f.addEventListener("keydown", ev => { if (ev.key === "Enter") gem(false); if (ev.key === "Escape") gem(true); });
    f.addEventListener("blur", () => gem(false));
  });

  /* ---------- Værktøjslinje ---------- */
  document.querySelectorAll("#vaerktoej [data-op]").forEach(b => {
    const d = L.INSTR[b.dataset.op];
    if (d) b.title = `${b.dataset.op} · ${d.navn}\n${d.dansk}`;
    b.addEventListener("click", () => { if (!editor.netTrukket) editor.indsaet(b.dataset.op); });
    // Træk en instruktion fra værktøjslinjen direkte ind på en rung
    b.addEventListener("pointerdown", e => { if (e.button === 0) editor.startTraek(e, { type: "ny", op: b.dataset.op, navn: b.dataset.op }); });
  });
  document.querySelectorAll("[data-fbd-op]").forEach(b => {
    const d = PLC.BLOKKE[b.dataset.fbdOp];
    b.title = `${b.dataset.fbdOp} · ${d.navn}\n${d.dansk}`;
    b.addEventListener("click", () => editor.indsaet(b.dataset.fbdOp));
  });
  $("#fbd-oref").addEventListener("click", () => editor.nyUdgang());
  document.querySelectorAll("[data-sfc]").forEach(b => b.addEventListener("click", () => editor.indsaet(b.dataset.sfc)));
  document.querySelectorAll("[data-st]").forEach(b => b.addEventListener("click", () => editor.indsaet(b.dataset.st)));
  document.querySelectorAll("[data-fortryd]").forEach(b => b.addEventListener("click", () => editor.fortrydEn()));
  document.querySelectorAll("[data-gentag]").forEach(b => b.addEventListener("click", () => editor.gentagEn()));
  $("#vt-rung").addEventListener("click", () => editor.nyRung(editor.valgt ? editor.valgt.r : null));
  $("#vt-gren").addEventListener("click", () => editor.gren());
  $("#vt-ben").addEventListener("click", () => editor.nytBen());
  $("#vt-fortryd").addEventListener("click", () => editor.fortrydEn());
  $("#vt-gentag").addEventListener("click", () => editor.gentagEn());
  document.addEventListener("keydown", e => { if (!e.target.closest || !e.target.closest("#anlaeg")) { if (editor.tast(e)) e.preventDefault(); } });

  /* ---------- Niveauer og opgaver ---------- */
  function tegnNiveauer() {
    $("#niveauer").innerHTML = N.NIVEAUER.map(n => {
      const op = N.OPGAVER.filter(o => o.niveau === n.n), kl = op.filter(o => gemt.klaret[o.id]).length;
      return `<button type="button" class="niv${n.n === aktiv.niveau ? " aktiv" : ""}${n.klar ? "" : " snart"}" data-niv="${n.n}" ${n.klar ? "" : "disabled"}>
        <span class="niv-n">${n.vis}</span><span class="niv-t"><b>${esc(n.navn)}</b><small>${n.klar ? `${kl} af ${op.length} klaret` : "Kommer snart"}</small></span></button>`;
    }).join("");
  }
  $("#niveauer").addEventListener("click", e => {
    const b = e.target.closest("[data-niv]");
    if (!b || b.disabled) return;
    const n = +b.dataset.niv, op = N.OPGAVER.filter(o => o.niveau === n);
    visOpgave((op.find(o => !gemt.klaret[o.id]) || op[0]).id);
  });
  function tegnListe() {
    placerOpgave();
    const niv = N.NIVEAUER.find(n => n.n === aktiv.niveau);
    $("#niv-intro").innerHTML = `<h2>Niveau ${niv.vis} · ${esc(niv.navn)}</h2><p>${esc(niv.intro)}</p>`;
    $("#opgaveliste").innerHTML = N.OPGAVER.filter(o => o.niveau === aktiv.niveau).map(o =>
      `<li><button type="button" data-opg="${o.id}" class="${o.id === aktiv.id ? "aktiv" : ""}${gemt.klaret[o.id] ? " klaret" : ""}">
        <span class="opg-nr">${N.visNr(o)}</span><span class="opg-t">${esc(o.titel)}</span><span class="opg-flueben" aria-label="${gemt.klaret[o.id] ? "Klaret" : ""}">${gemt.klaret[o.id] ? "✓" : ""}</span></button></li>`).join("");
  }
  $("#opgaveliste").addEventListener("click", e => { const b = e.target.closest("[data-opg]"); if (b) visOpgave(b.dataset.opg); });

  function visOpgave(id, fraServer) {
    const o = N.OPGAVER.find(x => x.id === id) || N.OPGAVER[0];
    aktiv = o;
    try { history.replaceState(null, "", "#" + o.id); } catch (e) {}
    program = fraLager(gemt.prog[o.id] || null, o);
    historik = [];
    skiftAnlaeg(o.anlaeg || "motor");
    // Opgaver med SFC åbner i Program-tilstand, så sekvensen ikke kører, før man selv skifter til Run
    ctrl.nulstil(); ctrl.koerer = !rutineDefs(o).some(r => r.sprog === "sfc"); ctrl.rutiner = [];
    anlaeg.nulstil(); anlaeg.byg();
    visRutine(0, true);
    indlaes();
    tegnNiveauer(); tegnListe();
    $("#opgave").innerHTML = `
      <div class="opg-kicker">Opgave ${N.visNr(o)}${gemt.klaret[o.id] ? ' · <span class="klaret-maerke">✓ Klaret</span>' : ""}</div>
      <h2>${esc(o.titel)}</h2>
      <p>${esc(o.historie)}</p>
      ${o.start ? `<p class="fejl-note">Programmet ligger allerede i editoren, men der er en fejl i det. Kør testcases og prøv anlægget for at finde den. "Start forfra" henter det oprindelige program med fejlen.</p>` : ""}
      <h3>Programmet skal</h3><ul class="krav">${o.krav.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      <h3>I/O</h3><div class="tw"><table class="io-tabel" id="io-tabel"></table></div>
      <div class="opg-knapper">
        <button type="button" class="hoved" id="koer-test">Kør testcases</button>
        <button type="button" id="vis-hint">Hint</button>
        <button type="button" id="vis-loesning">Løsningsforslag</button>
        <button type="button" id="nulstil-prog" class="diskret">Start forfra</button>
      </div>
      <div id="testresultat" aria-live="polite"></div>
      <div id="hints"></div>
      <div id="loesning"></div>`;
    let hintN = 0;
    $("#vis-hint").addEventListener("click", () => {
      if (hintN >= o.hints.length) return;
      hintN++;
      $("#hints").innerHTML = o.hints.slice(0, hintN).map((h, i) => `<div class="hint"><b>Hint ${i + 1}</b> ${esc(h)}</div>`).join("");
      if (hintN >= o.hints.length) $("#vis-hint").disabled = true;
    });
    $("#vis-loesning").addEventListener("click", () => {
      const el = $("#loesning");
      if (el.innerHTML) { el.innerHTML = ""; return; }
      const defs = rutineDefs(o), flere = defs.length > 1;
      el.innerHTML = `<div class="loesning"><b>Løsningsforslag</b>
        ${defs.map(d => `${flere ? `<h4>${esc(d.navn)} <small>(${esc(PLC.sprog[d.sprog].navn)})</small></h4>` : ""}${LOESNING[d.sprog].vis(loesningAf(o, d.navn))}`).join("")}
        <p>${esc(o.forklaring)}</p>
        <p class="lille">${flere ? "" : LOESNING[defs[0].sprog].note + " "}Der er altid flere rigtige løsninger.</p>
        <button type="button" id="indlaes-loesning">Hent løsningen ind i editoren</button></div>`;
      $("#indlaes-loesning").addEventListener("click", () => {
        // Løsningen bruger standardnavnene. Har man omdøbt I/O, bruges ens egne navne.
        const hent = d => { const k = LOESNING[d.sprog].kilde(loesningAf(o, d.navn)); for (const s of IO()) { const ny = program.alias[s.adresse]; if (ny) erstatNavn(k, s.navn, ny, d.sprog); } return k; };
        rutineDefs(o).forEach((d, i) => { if (i !== aktivR) program.rutiner[i].kilde = hent(d); });
        editor.gem();
        editor.kilde = hent(rutineDefs(o)[aktivR]);
        editor.valgt = startValg();
        editor.aendret();
      });
    });
    $("#nulstil-prog").addEventListener("click", () => {
      if (!confirm("Slet dit program til denne opgave og start forfra? (Du kan fortryde med Ctrl+Z)")) return;
      rutineDefs(o).forEach((d, i) => { if (i !== aktivR) program.rutiner[i].kilde = startKilde(o, d); });
      editor.gem();
      editor.kilde = startKilde(o, rutineDefs(o)[aktivR]);
      program.tags = [];
      program.alias = {};
      tegnIoTabel();
      editor.valgt = startValg();
      editor.aendret();
    });
    $("#koer-test").addEventListener("click", koerTest);
    tegnIoTabel();
    if (fraServer) tegnTags();
  }

  /* ---------- Rutiner (faner, når en opgave har flere programmer) ---------- */
  let historik = [];   // fortryd-historik pr. rutine
  function visRutine(i, ny) {
    if (!ny) historik[aktivR] = { fortryd: editor.fortryd, gentag: editor.gentag };
    aktivR = i;
    const r = rutine();
    editor = EDITORER[r.sprog];
    for (const [k, e] of Object.entries(EDITORER)) e.el.hidden = k !== r.sprog;
    document.querySelectorAll("[data-vaerktoej]").forEach(v => { v.hidden = v.dataset.vaerktoej !== r.sprog; });
    editor.fejl = (ctrl.fejl || []).filter(f => !f.rutine || f.rutine === r.navn);
    editor.saet(r.kilde);
    r.kilde = JSON.parse(JSON.stringify(editor.kilde));
    const h = historik[i];
    if (h) { editor.fortryd = h.fortryd; editor.gentag = h.gentag; }
    tegnRutiner();
  }
  function tegnRutiner(res) {
    const fejl = (res || ctrl).fejl || [];
    const el = $("#rutine-faner");
    if (program.rutiner.length === 1) {
      el.innerHTML = `<span class="vindue-navn">MainProgram · <b>MainRoutine</b> <small>(${esc(PLC.sprog[rutine().sprog].navn)})</small></span>`;
      return;
    }
    el.innerHTML = program.rutiner.map((r, i) => `<button type="button" class="rfane${i === aktivR ? " aktiv" : ""}${fejl.some(f => f.rutine === r.navn) ? " fejl" : ""}" data-rutine="${i}" title="Program ${esc(r.navn)} · ${esc(PLC.sprog[r.sprog].navn)}"><b>${esc(r.navn)}</b> <small>${esc(PLC.sprog[r.sprog].navn)}</small></button>`).join("");
  }
  $("#rutine-faner").addEventListener("click", e => { const b = e.target.closest("[data-rutine]"); if (b && +b.dataset.rutine !== aktivR) visRutine(+b.dataset.rutine); });

  // Opgaven øverst, mens man arbejder på den. Listen øverst igen, når den er klaret
  function placerOpgave() { document.querySelector(".opgave-kol").classList.toggle("igang", !gemt.klaret[aktiv.id]); }
  const startValg = () => editor === EDITORER.ladder ? { type: "rung", r: 0 } : { type: "ingen" };
  const LOESNING = {
    ladder: {
      kilde: l => ({ rungs: l.map(([k, t]) => ({ kommentar: k, el: L.fraTekst(t) })) }),
      vis: l => `<ol start="0">${l.map(([k, t]) => `<li><span class="lk">${esc(k)}</span><code>${esc(t)}</code></li>`).join("")}</ol>`,
      note: "Rungs er skrevet som tekst, ligesom når du dobbeltklikker på en rung i Studio 5000.",
    },
    sfc: {
      kilde: l => PLC.sfc.fraTekst(l),
      vis: l => `<pre class="kode">${esc(String(l).trim())}</pre>`,
      note: "Diagrammet er skrevet som tekst: STEP er et trin med dets actions under, og TRAN er en transition med sin betingelse. Du kan også indsætte teksten under \"Diagram som tekst\".",
    },
    st: {
      kilde: l => ({ tekst: l }),
      vis: l => `<pre class="kode">${esc(String(l).trim())}</pre>`,
      note: "Linjer, der starter med //, er kommentarer.",
    },
    fbd: {
      kilde: l => PLC.fbd.fraTekst(l),
      vis: l => `<pre class="kode">${esc(String(l).trim())}</pre>`,
      note: "Diagrammet er skrevet som tekst: hver linje er en blok med sine indgange, og de sidste linjer er udgangene (OREF).",
    },
  };

  function koerTest() {
    synkTags();
    const res = N.koerTest(aktiv, program);
    const el = $("#testresultat");
    if (res.fejl.length) {
      el.innerHTML = `<div class="test fejlet"><b>Programmet har fejl</b><p>Ret fejlene i verificeringen under editoren, før testcases kan køre.</p></div>`;
      return;
    }
    const trin = res.trin.map(t => `<li class="${t.ok ? "ok" : "nej"}"><span>${t.ok ? "✓" : "✗"}</span><div>${esc(t.t)}${t.besked ? `<small>${esc(t.besked)}</small>` : ""}</div></li>`).join("");
    el.innerHTML = `<div class="test ${res.ok ? "bestaaet" : "fejlet"}"><b>${res.ok ? "Alle testcases bestået" : "En testcase fejlede"}</b><ol class="trin">${trin}</ol>
      ${res.ok ? `<p>Flot! Opgaven er gemt som klaret.${naeste() ? ` <button type="button" id="naeste">Næste opgave ›</button>` : ""}</p>` : "<p>Prøv selv i anlægget til højre, og se hvad programmet gør. Testen stopper ved den første fejl.</p>"}</div>`;
    if (res.ok) {
      const ny = !gemt.klaret[aktiv.id];
      gemt.klaret[aktiv.id] = gemt.klaret[aktiv.id] || new Date().toISOString();
      gemLokalt(); gemServer(aktiv.id, true);
      if (ny) { tegnNiveauer(); tegnListe(); const k = document.querySelector(".opg-kicker"); if (k && !k.querySelector(".klaret-maerke")) k.insertAdjacentHTML("beforeend", ' · <span class="klaret-maerke">✓ Klaret</span>'); }
      const n = $("#naeste");
      if (n) n.addEventListener("click", () => visOpgave(naeste().id));
    } else gemServer(aktiv.id, true);
  }
  function naeste() { const i = N.OPGAVER.indexOf(aktiv); const n = N.OPGAVER[i + 1]; return n && N.NIVEAUER.find(x => x.n === n.niveau).klar ? n : null; }

  /* ---------- Start ---------- */
  const fraHash = decodeURIComponent(location.hash.slice(1));
  visOpgave(N.OPGAVER.some(o => o.id === fraHash) ? fraHash : (N.OPGAVER.find(o => !gemt.klaret[o.id]) || N.OPGAVER[0]).id);
  // Mobil: hop mellem opgave, program og anlæg uden at ændre adressen (den husker opgaven)
  document.querySelector(".plc-hop").addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a) return;
    e.preventDefault(); document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
  });
  addEventListener("hashchange", () => { const h = decodeURIComponent(location.hash.slice(1)); if (h !== aktiv.id && N.OPGAVER.some(o => o.id === h)) visOpgave(h); });
  requestAnimationFrame(loop);
})();
