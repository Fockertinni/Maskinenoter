/* Emnetræk til mundtlig eksamen. index.html?fag=forb eller ?fag=el2; uden fag vises fagvalget.
   Hvert fag har sin egen mappe: modeller.js (tegninger, og for el2 regneopgaver) og for forb data.json og fig/. tegn.js er fælles byggeklodser. */
{
const FAGE = {
  forb: { navn: "Forbrændingsmotoranlæg", mappe: "forb/", noegle: "emnetraek-forb", hale: "", ord: ["emne", "emnet", "emner", "nyt"], minut: 10,
    intro: "30 emner ligger med bagsiden op. Vælg et kort, og svar som til eksamen.",
    hent: () => fetch("forb/data.json").then(r => r.json()).then(d => d.emner) },
  el2: { navn: "Elektroteknik 2", mappe: "el2/", guide: true, noegle: "emnetraek-el2", hale: "-el2", ord: ["emne", "emnet", "emner", "nyt"], minut: 5,
    intro: "8 emner ligger med bagsiden op. Vælg et kort, tegn, regn og svar som til den mundtlige eksamen.",
    // De 8 emner med numrene på deres sæt i eksamenskort.json. Transformerundersøgelse er to emner: tomgangs- og kortslutningsforsøg.
    // Sæt, der ikke står her (jordmodstand, 8 og 9), er ikke med i trækket. Har skolen selv skrevet eksempler på eksamensspørgsmål
    // til emnet, er det kun dem, der trækkes. Resten af læringsmålene vælges på siden
    temaer: [["Symmetrisk og usymmetrisk belastning", [1, 2]], ["Generatorundersøgelse", [3, 4]], ["Asynkronmotorens effektforhold og fasekompensering", [5, 6, 7]], ["Transformerundersøgelse", [10]], ["Transformerundersøgelse", [11]], ["Transformer Ik og koblingsciffer", [12, 13, 14]], ["Generator paralleldrift", [15, 16, 17]], ["Frekvensomformer med reluktansmotor", [18, 19]]],
    // Svarene kommer fra læringsmålene (noter/kilde/eksamenskort_el2.py). Links i dem er skrevet fra roden af siden
    hent: () => fetch("../../noter/el2/eksamenskort.json").then(r => r.json()).then(d => d.map(k => ({ ...k, titel: k.titel.replace(/ \(eksempel \d\)$/, ""), spm: k.spm.map((s, i) => ({ nr: `${k.nr}.${i + 1}`, vis: i + 1, q: s.q, lm: s.lm, a: s.a.replace(/(href|src)="noter\//g, '$1="../../noter/').replace(/<a /g, '<a target="_blank" ').replace(/<table>/g, '<div class="tbl"><table>').replace(/<\/table>/g, "</table></div>") })) }))) },
};
const fagId = new URLSearchParams(location.search).get("fag"), FAG = Object.hasOwn(FAGE, fagId || "") ? FAGE[fagId] : null;
const hentScript = src => new Promise((ok, fejl) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fejl; document.body.append(s); });
if (!FAG) document.getElementById("v-fag").hidden = false;
else {
  document.querySelectorAll("header [data-gaa], #lydKnap").forEach(x => x.hidden = false); document.getElementById("v-traek").hidden = false;
  document.title = `Emnetræk i ${FAG.navn} · Maskinenoter`; const h = document.querySelector(".hjem"); h.href = "index.html"; h.setAttribute("aria-label", "Vælg et andet fag"); h.querySelector("span").textContent = "\u00a0Fag";
  hentScript(FAG.mappe + "modeller.js").then(() => FAG.guide && hentScript(FAG.mappe + "guide.js").catch(() => {})).then(start, () => document.getElementById("bordInfo").textContent = "Siden kunne ikke hentes. Genindlæs den.");
}

function start() {
const { MODELLER, FIG, SPMFIG, NAVNE, REGN = {}, INTER = {}, NOTER = {}, GUIDE = {}, AKT = {} } = window.TRAEK;
const [ETAL, BEST, FLERTAL, NYT] = FAG.ord, Stor = t => t[0].toUpperCase() + t.slice(1), FIGDIR = FAG.mappe + "fig/";
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bland = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const medAuth = fn => window.mnAuth ? fn(window.mnAuth) : document.addEventListener("mn-auth", e => fn(e.detail), { once: true });
let EMNER = [];   // sæt af spørgsmål. I Forbrænding er et sæt det samme som et emne
let TEMAER = [];  // det, man trækker: { nr, titel, saet: [...] }

/* ---------- det, der huskes: i browseren og på profilen (tabellen studiedata, nøgle FAG.noegle) ----------
   vurd: spørgsmål (el2: læringsmål) -> ok/usikker · regn: opstilling -> r/f · model: tegning -> r/f · trukket: emne -> [antal, tid] · nu: det emne, man er i gang med */
const NOEGLE = "mn-" + FAG.noegle;
const tomG = () => ({ t: 0, vurd: {}, model: {}, trukket: {}, karakter: {}, regn: {}, minut: FAG.minut, nu: null });
let G = tomG(), bruger = null, dbTimer = null, dbKlar = false;
const laesLs = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const skrivLs = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
G = Object.assign(tomG(), laesLs(NOEGLE, {}));
function gem() {
  G.t = Date.now(); skrivLs(NOEGLE, G);
  clearTimeout(dbTimer); if (dbKlar) dbTimer = setTimeout(() => bruger.klient.from("studiedata").upsert({ bruger_id: bruger.bruger.id, noegle: FAG.noegle, data: G, opdateret: new Date().toISOString() }, { onConflict: "bruger_id,noegle" }).then(() => {}, () => {}), 1200);
}
function forbindDb() {
  medAuth(async a => {
    bruger = a;
    try {
      const r = await a.klient.from("studiedata").select("data").eq("noegle", FAG.noegle).maybeSingle();
      if (r.error) return;
      dbKlar = true;
      const d = r.data && r.data.data;
      if (d && d.t > G.t) {
        const midt = !$("v-emne").hidden || !$("v-censor").hidden, nu = G.nu;
        G = Object.assign(tomG(), d); if (midt) G.nu = nu;
        if (G.nu && !emne(G.nu.nr)) G.nu = null;
        skrivLs(NOEGLE, G); $("nEmne").hidden = !G.nu; tegnBord(); if (!$("v-overblik").hidden) tegnOverblik();
      } else if (G.t) gem();
    } catch (e) {}
  });
}

let beskedTimer;
function besked(t) { $("besked").textContent = t; $("besked").hidden = false; clearTimeout(beskedTimer); beskedTimer = setTimeout(() => $("besked").hidden = true, 3800); }

/* ---------- oplæsning ---------- */
const O = window.mnOplaes; let taler = null, koe = [], lydTil = O ? O.slaaetTil() : false;
function stilLyd() { koe = []; if (O) O.stop(); saetTaler(null); }
function saetTaler(k) { if (taler && taler.isConnected) taler.textContent = taler.dataset.tekst; taler = k; if (k) k.textContent = "Stop"; }
function stykker(t, maks) { const u = []; let b = ""; t.split(/(?<=[^\d\s][.!?:])\s+/).forEach(s => { if ((b + s).length > maks && b) { u.push(b.trim()); b = ""; } b += s + " "; }); if (b.trim()) u.push(b.trim()); return u; }
// Lange svar læses op i flere stykker, for oplæsningen tager højst 2500 tegn ad gangen
function laesOp(html, knap) {
  if (knap && taler === knap) return stilLyd();
  stilLyd(); if (!O) return;
  const d = new DOMParser().parseFromString("<body>" + html, "text/html").body;
  d.querySelectorAll("tr, li, p, pre, h3").forEach(x => x.append(". ")); d.querySelectorAll("td, th").forEach(x => x.append(", "));
  const t = O.tekstFraHtml(d.innerHTML).replace(/([.:!?,])(\s*[.,])+/g, "$1").trim();
  saetTaler(knap || null); koe = stykker(t, 1800); O.laes(koe.shift() || "");
}
if (O) O.paaTilstand(s => { if (s === "slut" && koe.length) O.laes(koe.shift()); else if (s === "slut" || s === "fejl") saetTaler(null); });
function tegnLyd() { $("lydKnap").setAttribute("aria-pressed", lydTil); $("lydKnap").textContent = "Læs op: " + (lydTil ? "til" : "fra"); }
$("lydKnap").hidden = !O;
$("lydKnap").onclick = () => { lydTil = !lydTil; O.saet(lydTil); tegnLyd(); if (!lydTil) stilLyd(); else besked("Nye spørgsmål bliver læst højt."); };
tegnLyd();

/* ---------- sider ---------- */
function vis(v) {
  if (v === "emne" && !G.nu) v = "traek";
  ["traek", "emne", "overblik", "censor"].forEach(x => $("v-" + x).hidden = x !== v);
  $("nEmne").hidden = !G.nu;
  document.querySelectorAll("nav button").forEach(b => b.dataset.gaa === (v === "censor" ? "emne" : v) ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  if (v === "traek") tegnBord(); if (v === "overblik") tegnOverblik(); if (v === "emne") tegnEmne();
  stilLyd(); scrollTo(0, 0);
}
document.querySelector("nav").onclick = e => { const b = e.target.closest("button"); if (b) vis(b.dataset.gaa); };

/* ---------- trækket ---------- */
const emne = nr => EMNER.find(e => e.nr === String(nr));
const modellerFor = nr => MODELLER.filter(m => m.nr === nr);
// En vurdering hører til spørgsmålet eller til de læringsmål, svaret bygger på. Så følger den med over på andre kort med samme læringsmål
const maalFor = s => s.lm ? s.lm.map(l => l[0]) : [s.nr];
const vurdering = s => { const v = maalFor(s).map(k => G.vurd[k]); return v.includes("usikker") ? "usikker" : v.every(x => x === "ok") ? "ok" : ""; };
const saetVurdering = (s, v) => maalFor(s).forEach(k => { if (v) G.vurd[k] = v; else delete G.vurd[k]; });
const emneModeller = e => MODELLER.filter(m => m.nr.split(".")[0] === e.nr);
function stat(e) {
  const v = e.spm.map(vurdering), m = emneModeller(e);
  return { ok: v.filter(x => x === "ok").length, usikre: v.filter(x => x === "usikker").length, fejl: m.filter(x => G.model[x.id] === "f").length + (G.regn[e.nr] === "f" ? 1 : 0), n: v.length, trukket: (G.trukket[e.nr] || [0])[0] };
}
const temaFor = e => TEMAER.find(t => t.saet.includes(e));
function lavTemaer() {
  TEMAER = FAG.temaer ? FAG.temaer.map(([titel, numre], i) => ({ nr: String(i + 1), titel, saet: EMNER.filter(e => numre.includes(+e.nr)) })) : EMNER.map(e => ({ nr: e.nr, titel: e.titel, saet: [e] }));
  EMNER = TEMAER.flatMap(t => t.saet);
  TEMAER.forEach(t => { const ex = t.saet.filter(e => e.eksempel); t.traek = ex.length ? ex : t.saet; t.saet.forEach((e, i) => e.saetNavn = !FAG.temaer ? "" : t.saet.length === 1 ? e.titel : !ex.length ? `Del ${i + 1}` : e.eksempel ? `Skolens eksempel ${ex.indexOf(e) + 1}` : "Øvrige læringsmål"); });
}
const sidst = t => Math.max(...t.saet.map(e => (G.trukket[e.nr] || [0, 0])[1]));
function vaegt(e) {
  const s = stat(e); return s.ok === s.n && !s.fejl ? .35 : 1 + 1.5 * s.usikre + s.fejl + (s.trukket ? 0 : 1);
}
const lod = (l, v) => { const w = l.map(v); let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return l[i]; } return l.find((_, i) => w[i] > 0) || l[0]; };
// Først emnet, så et af dets sæt. De sidst trukne kommer sjældnere, og det samme emne kommer aldrig to gange i træk
function traekEmne() {
  const nyligt = TEMAER.filter(sidst).sort((a, b) => sidst(b) - sidst(a)).slice(0, Math.ceil(TEMAER.length / 6));
  const t = lod(TEMAER, t => t === nyligt[0] ? 0 : t.traek.reduce((a, e) => a + vaegt(e), 0) / t.traek.length * (nyligt.includes(t) ? .3 : 1));
  const senest = t.traek.length > 1 && t.traek.find(e => (G.trukket[e.nr] || [0, 0])[1] === sidst(t) && sidst(t));
  return lod(t.traek, e => e === senest ? .3 * vaegt(e) : vaegt(e));
}
const BAGSIDER = { forb: `<svg viewBox="0 0 50 70" aria-hidden="true"><rect x="3.5" y="3.5" width="43" height="63" rx="3" fill="#d9691c"/><rect x="6" y="6" width="38" height="58" rx="2" fill="none" stroke="#f5ead9" stroke-width=".8"/><g fill="none" stroke="#f5ead9" stroke-width="1.7" stroke-linejoin="round"><path d="M16 30V13h18v17"/><path d="M18 19h14v9H18zM18 22h14M25 28l5 17"/><circle cx="25" cy="49" r="9"/><circle cx="30" cy="45" r="1.4" fill="#f5ead9"/></g></svg>`,
  el2: `<svg viewBox="0 0 50 70" aria-hidden="true"><rect x="3.5" y="3.5" width="43" height="63" rx="3" fill="#1d5fa6"/><rect x="6" y="6" width="38" height="58" rx="2" fill="none" stroke="#f5ead9" stroke-width=".8"/><g fill="none" stroke="#f5ead9" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 14v14.5M25 14v11.5M34 14v14.5"/><circle cx="25" cy="38" r="12.5"/><path d="M17 38c2.7-7.5 5.3-7.5 8 0s5.3 7.5 8 0"/><path d="M25 50.5v4M19 54.5h12M21.5 57h7M24 59.5h2"/></g><g fill="#f5ead9"><circle cx="16" cy="12.5" r="1.9"/><circle cx="25" cy="12.5" r="1.9"/><circle cx="34" cy="12.5" r="1.9"/></g></svg>` };
function tegnBord() {
  $("bord").classList.toggle("faa", TEMAER.length < 12);
  $("bord").innerHTML = Array.from({ length: TEMAER.length }, (_, i) => `<button type="button" class="kort" style="--r:${((i * 37) % 9 - 4) * .8}deg" aria-label="Kort ${i + 1} med bagsiden op">${BAGSIDER[fagId]}</button>`).join("");
  $("tid").innerHTML = [0, 5, 10, 15, 20].map(m => `<button type="button" data-m="${m}" aria-pressed="${G.minut === m}">${m ? m + " min" : "Intet ur"}</button>`).join("");
  const s = EMNER.map(stat), set = TEMAER.filter(sidst).length, usikre = s.reduce((a, x) => a + x.usikre, 0);
  $("bordInfo").textContent = set ? `Du har haft ${set} af ${TEMAER.length} ${FLERTAL}. ` + (usikre ? `${usikre} spørgsmål er markeret som usikre, og de ${FLERTAL} trækkes oftere.` : `Marker spørgsmål som usikre, så trækkes de ${FLERTAL} oftere.`) : `${Stor(FLERTAL)}, du er usikker på, bliver trukket oftere.`;
}
$("tid").onclick = e => { const b = e.target.closest("button"); if (b) { G.minut = +b.dataset.m; gem(); tegnBord(); } };
$("bord").onclick = e => {
  if (!e.target.closest(".kort") || !EMNER.length) return;
  const m = traekEmne(), t = temaFor(m), l = $("kortlag");
  l.innerHTML = `<div class="trukket"><div class="vend"><span>Du har trukket ${ETAL}</span><b>${t.nr}</b><strong lang="da">${esc(t.titel)}</strong><span>${m.saetNavn ? esc(m.saetNavn) + ", " : ""}${m.spm.length} spørgsmål</span></div><div class="raekke"><button type="button" class="knap" id="start">${G.minut ? `Start med ${G.minut} min` : "Start"}</button><button type="button" class="knap let" id="tilbage">Læg tilbage</button></div></div>`;
  l.hidden = false; $("start").focus();
  if (lydTil) laesOp(`Du har trukket ${ETAL} ${t.nr}, ${esc(t.titel)}`);
  $("start").onclick = () => { l.hidden = true; startEmne(m.nr, true); };
  $("tilbage").onclick = () => { l.hidden = true; stilLyd(); };
};
function startEmne(nr, trukket, slut = 0) {
  if (trukket) { const t = G.trukket[nr] || [0, 0]; G.trukket[nr] = [t[0] + 1, Date.now()]; }
  G.nu = { nr: String(nr), vist: 1, slut: trukket && G.minut ? Date.now() + G.minut * 60000 : slut };
  UI = {}; P = null; skrivLs(PROEVE, null); gem(); vis("emne"); startUr();
  if (lydTil) laesOp(emne(nr).spm[0].q);
}
let urTimer;
function startUr() {
  clearInterval(urTimer); const u = $("ur"); if (!G.nu || !G.nu.slut) { u.hidden = true; return; }
  const tik = () => {
    const s = Math.ceil((G.nu.slut - Date.now()) / 1000);
    u.hidden = false; u.classList.toggle("lav", s <= 60); u.textContent = s > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "Tiden er gået";
    if (s <= 0) { clearInterval(urTimer); if (s > -3) besked("Forberedelsestiden er gået. Svar højt nu."); }
  };
  tik(); if (G.nu.slut > Date.now()) urTimer = setInterval(tik, 500);
}
$("ur").onclick = () => { if (G.nu) { G.nu.slut = 0; gem(); } startUr(); };

/* ---------- emnet ---------- */
let UI = {};   // spørgsmålets åbne svar, blandede valg osv. for det aktuelle emne
const ui = k => UI[k] || (UI[k] = {});
function tegnEmne() {
  const e = emne(G.nu.nr), t = temaFor(e);
  $("v-emne").innerHTML = `<p class="emnenr">${Stor(ETAL)} ${t.nr}</p><h1>${esc(t.titel)}</h1>${t.saet.length > 1 ? `<div class="seg saetvalg" id="saetvalg">${t.saet.map(x => `<button type="button" data-saet="${x.nr}" aria-pressed="${x === e}">${esc(x.saetNavn)}</button>`).join("")}</div>` : ""}${FAG.temaer ? `<p class="saettitel">${esc(e.titel)}</p>` : ""}${e.lab ? `<div class="forsoeg"><p><b>Forsøget hører til Lab ${e.lab}.</b> ${e.eksempel ? "Spørgsmålene er skolens egne eksempler." : "Spørgsmålene er lavet ud fra læringsmålene."}</p><div class="raekke"><a class="knap" href="../../modeller/el2/lab${e.lab}.html?vis=sim" target="_blank">Åbn simulatoren til Lab ${e.lab}</a>${REGN[e.nr] ? `<button type="button" class="knap let" id="tilRegn">Regn på målingerne</button>` : ""}</div></div>` : ""}<div class="trin" id="trin"></div><div id="spm"></div><div id="videre"></div><div id="regn" hidden></div>`;
  if ($("saetvalg")) $("saetvalg").onclick = v => { const b = v.target.closest("button"); if (b && b.dataset.saet !== e.nr) startEmne(b.dataset.saet, false, G.nu.slut); };
  if ($("tilRegn")) $("tilRegn").onclick = () => { ui("regn").aaben = true; regnBoks(e); $("regn").scrollIntoView({ behavior: "smooth" }); };
  if (REGN[e.nr]) regnBoks(e);
  for (let i = 0; i < G.nu.vist; i++) tilfoej(e, i, false);
  tegnTrin();
}
function tegnTrin() {
  const e = emne(G.nu.nr);
  $("trin").innerHTML = e.spm.map((s, i) => `<button type="button" data-i="${i}" class="${vurdering(s)}" ${i < G.nu.vist ? "" : "disabled"} aria-label="Spørgsmål ${s.vis || s.nr}">${i + 1}</button>`).join("");
  $("trin").onclick = v => { const b = v.target.closest("button"); if (b) $("s" + b.dataset.i).scrollIntoView({ behavior: "smooth" }); };
  const flere = G.nu.vist < e.spm.length;
  $("videre").innerHTML = flere ? `<div class="raekke videre"><button type="button" class="knap" id="naeste">Næste spørgsmål (${G.nu.vist + 1} af ${e.spm.length})</button><button type="button" class="knap let" id="alle">Vis alle</button></div>`
    : `<div class="slut"><h2>Det var alle spørgsmål i ${BEST}</h2><p>Censor kan nu prøve dig i ${BEST}. Du fremlægger, får ${OPF} opfølgende spørgsmål og en karakter. Censor kan ikke se dine tegninger, så forklar dem med ord.</p><div class="raekke"><button type="button" class="knap" id="tilCensor">Gå til censor</button><button type="button" class="knap let" id="nytEmne">Træk ${NYT === "ny" ? "en" : "et"} ${NYT} ${ETAL}</button></div></div>`;
  if (flere) {
    $("naeste").onclick = () => { const i = G.nu.vist++; gem(); tilfoej(e, i, true); tegnTrin(); $("s" + i).scrollIntoView({ behavior: "smooth" }); if (lydTil) laesOp(e.spm[i].q); };
    $("alle").onclick = () => { while (G.nu.vist < e.spm.length) tilfoej(e, G.nu.vist++, true); gem(); tegnTrin(); };
  } else { $("tilCensor").onclick = aabnCensor; $("nytEmne").onclick = () => vis("traek"); }
}
// Hvad der skal laves og måles, før spørgsmålet kan besvares (el2/guide.js). Linket åbner aktiviteten i simulatoren
function guideBoks(e, s) {
  const g = GUIDE[s.nr]; if (!g) return "";
  return `<div class="guide"><h3>${g[0] ? "Lav det her først" : "Før du svarer"}</h3>${g[0] ? `<p><b>Lab ${e.lab}, aktivitet ${AKT[e.lab][g[0]]}</b></p>` : ""}<p>${saenk(g[1])}</p><p><b>Hav klar:</b> ${saenk(g[2])}</p>${g[0] ? `<a href="../../modeller/el2/lab${e.lab}.html?vis=sim&akt=${g[0]}" target="_blank">Åbn aktiviteten i Lab ${e.lab}</a>` : ""}</div>`;
}
const figKnap = f => `<button type="button" data-fig="${f}"><img src="${FIGDIR}${f}.jpg" alt="${esc(FIG[f])}" loading="lazy"><span>${esc(FIG[f])}</span></button>`;
function tilfoej(e, i, ny) {
  const s = e.spm[i], u = ui(s.nr), a = document.createElement("article"); a.className = "sp" + (ny ? " ny" : ""); a.id = "s" + i;
  const spil = NAVNE[s.nr], figs = (SPMFIG[s.nr] || "").split(" ").filter(f => f && !(spil && spil.fig === f));
  a.innerHTML = `<div class="nr"><span>Spørgsmål ${s.vis || s.nr}</span><button type="button" class="lyt" data-tekst="Læs op">Læs op</button></div><p class="q">${s.q}</p>
    ${figs.length ? `<div class="figs">${figs.map(figKnap).join("")}</div>` : ""}${s.lm ? `<p class="svagt lm">Læringsmål: ${s.lm.map(l => esc(l[0])).join(" · ")}</p>` : ""}${guideBoks(e, s)}<div class="spil"></div><div class="modeller"></div>
    <div class="raekke videre"><button type="button" class="knap let visSvar" aria-expanded="false">Vis svar</button></div>
    <div class="svar" hidden><button type="button" class="lyt" data-tekst="Læs svaret op">Læs svaret op</button>${s.a}<div class="inter"></div><p><b>Hvor sikker var du?</b></p><div class="raekke vurder"><button type="button" class="ok">Sikker</button><button type="button" class="usikker">Usikker</button></div></div>`;
  $("spm").append(a);
  a.querySelector(".nr .lyt").onclick = v => laesOp(s.q, v.currentTarget);
  a.querySelector(".svar .lyt").onclick = v => laesOp(s.a, v.currentTarget);
  const svar = a.querySelector(".svar"), vk = a.querySelector(".visSvar");
  const saetSvar = () => { svar.hidden = !u.svar; vk.textContent = u.svar ? "Skjul svar" : "Vis svar"; vk.setAttribute("aria-expanded", !!u.svar); if (u.svar) interaktiv(svar.querySelector(".inter"), INTER[s.nr]); };
  vk.onclick = () => { u.svar = !u.svar; saetSvar(); }; saetSvar();
  const vb = a.querySelectorAll(".vurder button"), saetV = () => vb.forEach(b => b.setAttribute("aria-pressed", vurdering(s) === b.className));
  vb.forEach(b => b.onclick = () => { saetVurdering(s, vurdering(s) === b.className ? "" : b.className); gem(); document.querySelectorAll("#spm .sp").forEach(x => x.saetV()); tegnTrin(); }); a.saetV = saetV; saetV();
  if (spil) navnespil(a.querySelector(".spil"), "Sæt navne på figuren", `<div class="plade"><img src="${FIGDIR}${spil.fig}.jpg" alt="${esc(FIG[spil.fig])} uden navne"></div>`, spil.felter, ui("navne" + s.nr), spil.fig);
  modellerFor(s.nr).forEach(m => { const b = document.createElement("div"); b.className = "boks"; a.querySelector(".modeller").append(b); modelboks(b, m); });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fig]"); if (!b) return;
  const l = $("figlag"), f = b.dataset.fig; l.className = "lag"; l.hidden = false;
  l.innerHTML = `<img src="${FIGDIR}${f}.jpg" alt="${esc(FIG[f])}"><button type="button" class="knap let zoom">Zoom</button><button type="button" class="knap luk">Luk</button>`;
  l.querySelector(".luk").focus(); l.querySelector(".zoom").onclick = () => l.classList.toggle("stor");
});
$("figlag").onclick = e => { if (!e.target.closest(".zoom") && !e.target.closest("img")) $("figlag").hidden = true; };
document.addEventListener("keydown", e => { if (e.key === "Escape") { $("figlag").hidden = true; if (!$("kortlag").hidden) $("tilbage").click(); } });

/* ---------- tegn selv, og vælg så mellem tre ---------- */
const SK = "mn-emnetraek-skitser" + FAG.hale; let skitser = laesLs(SK, {});
function malStreger(c, streger, w, h) { c.lineCap = c.lineJoin = "round"; streger.forEach(([f, p]) => { c.strokeStyle = f; c.lineWidth = w / 200; c.beginPath(); c.moveTo(p[0] * w / 1000, p[1] * h / 1000); if (p.length === 2) c.lineTo(p[0] * w / 1000 + .1, p[1] * h / 1000); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i] * w / 1000, p[i + 1] * h / 1000); c.stroke(); }); }
function skitseLaerred(id) { const k = document.createElement("canvas"); k.width = 800; k.height = 550; const c = k.getContext("2d"); c.fillStyle = "#122130"; c.fillRect(0, 0, 800, 550); malStreger(c, skitser[id], 800, 550); return k; }
const harSkitse = id => skitser[id] && skitser[id].length;
function modelboks(b, m) {
  const u = ui("m" + m.id); if (!u.trin) u.trin = 1; if (!u.orden) u.orden = bland([0, 1, 2]);
  if (u.trin === 1) {
    b.innerHTML = `<h2>Tegn selv først</h2><p>${esc(m.tegn)}</p><canvas class="tavle" aria-label="Tegnefelt"></canvas>
      <div class="raekke">${["#eef2f6", "#f08a5a", "#5ea2ff"].map((f, i) => `<button type="button" class="farve" style="--f:${f}" data-f="${f}" aria-pressed="${!i}" aria-label="${["Hvid", "Orange", "Blå"][i]} pen"></button>`).join("")}<button type="button" class="knap let fortryd">Fortryd</button><button type="button" class="knap let ryd">Ryd</button></div>
      <div class="raekke"><button type="button" class="knap valgKnap">Vis de tre muligheder</button></div>`;
    tavle(b, m.id); b.querySelector(".valgKnap").onclick = () => { u.trin = 2; modelboks(b, m); b.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
    return;
  }
  const min = harSkitse(m.id) ? `<div class="min"><img alt="Din tegning" src="${skitseLaerred(m.id).toDataURL()}"><span>Din tegning</span></div>` : "";
  if (u.trin === 2) {
    b.innerHTML = `<h2>${esc(m.spm)}</h2><p class="svagt">Kun én er rigtig. Tryk på den, du ville bruge.</p>${min}<div class="valg">${u.orden.map((o, i) => `<button type="button" data-o="${o}" aria-label="Tegning ${"ABC"[i]}"><span class="bogstav">${"ABC"[i]}</span>${m.v[o][0]}</button>`).join("")}</div><div class="raekke"><button type="button" class="knap let igen">Tilbage til tegnefeltet</button></div>`;
    b.querySelector(".valg").onclick = e => { const k = e.target.closest("button"); if (!k) return; u.valgt = +k.dataset.o; u.trin = 3; G.model[m.id] = u.valgt === 0 ? "r" : "f"; gem(); modelboks(b, m); };
    b.querySelector(".igen").onclick = () => { u.trin = 1; modelboks(b, m); };
    return;
  }
  const rigtig = u.valgt === 0;
  b.innerHTML = `<h2>${rigtig ? "Rigtigt valgt" : `Det rigtige er ${"ABC"[u.orden.indexOf(0)]}`}</h2><p class="svagt">${esc(m.spm)}</p>${min}<div class="valg svaret">${u.orden.map((o, i) => `<div class="vist ${o ? "" : "rigtig"} ${o === u.valgt ? "valgt" : ""}"><span class="bogstav">${"ABC"[i]}</span>${m.v[o][0]}<p><span class="dom">${o ? "Forkert" : "Rigtig"}${o === u.valgt ? ", dit valg" : ""}.</span> ${esc(m.v[o][1])}</p></div>`).join("")}</div>
    <div class="raekke"><button type="button" class="knap let igen">Prøv igen</button></div><div class="spil2"></div>`;
  b.querySelector(".igen").onclick = () => { delete UI["m" + m.id]; delete UI["navneModel" + m.id]; modelboks(b, m); };
  if (m.navne) {
    const felter = [...new DOMParser().parseFromString(m.v[0][0], "text/html").querySelectorAll(".nb")].map(g => { const [x, y, w, h] = g.dataset.r.split(",").map(Number); return [g.dataset.n, x / 3.2, y / 2.2, (x + w) / 3.2, (y + h) / 2.2]; });
    navnespil(b.querySelector(".spil2"), "Sæt navne på tegningen", `<div class="plade egen">${m.v[0][0]}</div>`, felter, ui("navneModel" + m.id));
  }
}
function tavle(b, id) {
  const k = b.querySelector("canvas"), c = k.getContext("2d"); let s = skitser[id] || [], farve = "#eef2f6", nu = null;
  const mal = () => { const r = k.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width) return; if (k.width !== Math.round(r.width * d)) { k.width = Math.round(r.width * d); k.height = Math.round(r.height * d); } c.clearRect(0, 0, k.width, k.height); malStreger(c, s, k.width, k.height); };
  const pkt = e => { const r = k.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 1000)]; };
  const husk = () => { skitser[id] = s; skrivLs(SK, skitser); };
  k.onpointerdown = e => { k.setPointerCapture(e.pointerId); nu = [farve, pkt(e)]; s.push(nu); mal(); e.preventDefault(); };
  k.onpointermove = e => { if (!nu) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(x => { const p = pkt(x), n = nu[1].length; if (Math.hypot(p[0] - nu[1][n - 2], p[1] - nu[1][n - 1]) > 4) nu[1].push(...p); }); mal(); };
  k.onpointerup = k.onpointercancel = () => { if (nu) { nu = null; husk(); } };
  b.querySelectorAll(".farve").forEach(f => f.onclick = () => { farve = f.dataset.f; b.querySelectorAll(".farve").forEach(x => x.setAttribute("aria-pressed", x === f)); });
  b.querySelector(".fortryd").onclick = () => { s.pop(); husk(); mal(); }; b.querySelector(".ryd").onclick = () => { s = []; husk(); mal(); };
  const ro = new ResizeObserver(mal); ro.observe(k);
}

/* ---------- sæt navne på: træk en brik hen på et felt (eller fra felt til felt), eller tryk på brikken og så på feltet ----------
   u gemmer, hvor navnene sidder, så de bliver, når man går til overblikket og tilbage igen */
function navnespil(b, titel, plade, felter, u, fig) {
  b.className = "boks navnespil";
  if (!u.sat) { u.sat = felter.map(() => null); u.orden = bland(felter.map((_, i) => i)); u.tjekket = false; }
  let valgt = null, traekkes = false;
  b.innerHTML = `<h2>${titel}</h2><p class="svagt">Træk navnene hen på felterne, eller tryk på et navn og derefter på et felt.</p><div class="rul">${plade}</div><div class="brikker"></div><div class="raekke"><button type="button" class="knap tjek" disabled>Tjek navnene</button><button type="button" class="knap let forfra">Start forfra</button>${fig ? `<button type="button" class="knap let" data-fig="${fig}">Vis figuren med navne</button>` : ""}<span class="res svagt" role="status"></span></div>`;
  const p = b.querySelector(".plade"), rul = b.querySelector(".rul"), br = b.querySelector(".brikker");
  p.insertAdjacentHTML("beforeend", felter.map((f, i) => `<button type="button" class="felt" data-i="${i}" style="left:${f[1]}%;top:${f[2]}%;width:${f[3] - f[1]}%;height:${f[4] - f[2]}%"><b>${i + 1}</b><i></i></button>`).join(""));
  const zoner = [...p.querySelectorAll(".felt")];
  // Navnet må gerne være bredere end feltet, men skal blive inde på tegningen
  const tilpas = () => { const P = p.getBoundingClientRect(); if (P.width) zoner.forEach(z => { const n = z.lastChild; n.style.translate = ""; if (!n.textContent) return; const r = n.getBoundingClientRect(); n.style.translate = `${Math.max(P.left + 1 - r.left, 0) + Math.min(P.right - 1 - r.right, 0)}px ${Math.max(P.top + 1 - r.top, 0) + Math.min(P.bottom - 1 - r.bottom, 0)}px`; }); };
  const tegn = () => {
    const { sat, tjekket } = u;
    zoner.forEach((z, i) => { const n = sat[i]; z.className = "felt" + (n == null ? "" : " fyldt" + (n === valgt ? " valgt" : "")) + (tjekket && n != null ? felter[n][0] === felter[i][0] ? " ok" : " nej" : ""); z.lastChild.textContent = n == null ? "" : felter[n][0]; z.setAttribute("aria-label", `Felt ${i + 1}: ${n == null ? "tomt" : felter[n][0]}`); });
    br.innerHTML = u.orden.map(n => { const f = sat.indexOf(n), d = tjekket && f >= 0 ? felter[n][0] === felter[f][0] ? " ok" : " nej" : ""; return `<button type="button" class="brik${f >= 0 ? " sat" : ""}${d}" data-n="${n}" aria-pressed="${valgt === n}">${f >= 0 ? `${f + 1}. ` : ""}${esc(felter[n][0])}</button>`; }).join("");
    const r = sat.filter((n, i) => n != null && felter[n][0] === felter[i][0]).length;
    b.querySelector(".tjek").disabled = sat.some(x => x == null); b.querySelector(".res").textContent = !tjekket ? "" : r === felter.length ? "Alle navne sidder rigtigt." : `${r} af ${felter.length} er rigtige. Flyt de røde.`;
    tilpas();
  };
  const saet = (n, i) => { const { sat } = u, fra = sat.indexOf(n); if (fra >= 0) sat[fra] = null; if (i != null) sat[i] = n; valgt = null; u.tjekket = false; tegn(); };
  zoner.forEach((z, i) => {
    z.onclick = () => { if (traekkes) return; if (valgt != null && valgt !== u.sat[i]) saet(valgt, i); else { valgt = valgt == null ? u.sat[i] : null; tegn(); } };
    z.onpointerdown = e => { if (!e.button && u.sat[i] != null) traek(e, u.sat[i]); };
  });
  const naermest = (x, y) => { let bedst = null, d = 30; zoner.forEach((z, i) => { const r = z.getBoundingClientRect(), a = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (a < d) { d = a; bedst = i; } }); return bedst; };
  // Under en finger vises navnet lige over fingeren, så man kan se det. Det lander dér, hvor navnet er, ellers under fingeren
  function traek(e, n) {
    const x0 = e.clientX, y0 = e.clientY, loeft = e.pointerType === "mouse" ? 0 : 46; let g = null, x = x0, y = y0, maal = null, ramme;
    traekkes = false;
    const sigt = () => { const m = naermest(x, y - loeft); return m == null && loeft ? naermest(x, y) : m; };
    const vis = () => { g.style.left = x + "px"; g.style.top = y - loeft + "px"; maal = sigt(); zoner.forEach((z, i) => z.classList.toggle("maal", i === maal)); };
    const rulMed = () => {   // ruller, så længe man holder navnet ved kanten
      const dy = y - loeft < 100 ? -9 : y > innerHeight - 60 ? 9 : 0, R = rul.getBoundingClientRect(), dx = y - loeft > R.top && y - loeft < R.bottom ? x < R.left + 36 ? -7 : x > R.right - 36 ? 7 : 0 : 0;
      if (dy) scrollBy(0, dy); if (dx) rul.scrollLeft += dx; if (dy || dx) vis(); ramme = requestAnimationFrame(rulMed);
    };
    const flyt = v => {
      if (v.pointerId !== e.pointerId) return; x = v.clientX; y = v.clientY;
      if (!g) { if (Math.hypot(x - x0, y - y0) <= 7) return; traekkes = true; g = document.createElement("div"); g.className = "brik flyver"; g.textContent = felter[n][0]; document.body.append(g); ramme = requestAnimationFrame(rulMed); }
      vis();
    };
    const slip = v => {
      if (v.pointerId !== e.pointerId) return;
      removeEventListener("pointermove", flyt); removeEventListener("pointerup", slip); removeEventListener("pointercancel", slip); cancelAnimationFrame(ramme);
      zoner.forEach(z => z.classList.remove("maal")); setTimeout(() => traekkes = false);
      if (g) { g.remove(); if (v.type === "pointerup" && (maal != null || u.sat.includes(n))) saet(n, maal); }
      else if (v.type === "pointerup" && e.target.closest(".brik")) { valgt = valgt === n ? null : n; tegn(); }
    };
    addEventListener("pointermove", flyt); addEventListener("pointerup", slip); addEventListener("pointercancel", slip);
  }
  br.onpointerdown = e => { const k = e.target.closest(".brik"); if (k && !e.button) traek(e, +k.dataset.n); };
  br.onkeydown = e => { const k = e.target.closest(".brik"); if (k && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const n = +k.dataset.n; valgt = valgt === n ? null : n; tegn(); (br.querySelector(`[data-n="${n}"]`) || br).focus(); } };
  b.querySelector(".tjek").onclick = () => { u.tjekket = true; tegn(); };
  b.querySelector(".forfra").onclick = () => { u.sat = felter.map(() => null); valgt = null; u.tjekket = false; tegn(); };
  tegn(); new ResizeObserver(tilpas).observe(p);
}

/* ---------- overblik ---------- */
let svagest = false, visMaal = true;
function tegnOverblik() {
  const samlet = t => t.saet.map(stat).reduce((a, x) => { Object.keys(x).forEach(k => a[k] = (a[k] || 0) + x[k]); return a; }, {});
  const s = TEMAER.map(e => ({ e, s: samlet(e) })), N = TEMAER.length, enhed = FAG === FAGE.el2 ? "læringsmål" : "spørgsmål";
  const maal = new Map(); EMNER.forEach(e => e.spm.forEach((q, i) => (q.lm || [[q.nr, ""]]).forEach(l => { if (!maal.has(l[0])) maal.set(l[0], { gruppe: l[1], steder: [] }); maal.get(l[0]).steder.push([e, i]); })));
  const antal = v => [...maal.keys()].filter(k => G.vurd[k] === v).length, ok = antal("ok"), usikre = antal("usikker");
  if (svagest) s.sort((a, b) => (b.s.usikre * 1.5 + b.s.fejl - b.s.ok * .2) - (a.s.usikre * 1.5 + a.s.fejl - a.s.ok * .2));
  const seg = (id, valg, nr) => `<div class="seg" id="${id}">${valg.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${i === nr}">${t}</button>`).join("")}</div>`;
  const harMaal = FAG === FAGE.el2, m = harMaal && visMaal;
  const maalListe = () => { const g = {}; [...maal].forEach(([k, x]) => (g[x.gruppe] = g[x.gruppe] || []).push([k, x]));
    return Object.keys(g).sort((a, b) => a.localeCompare(b, "da", { numeric: true })).map(n => `<section class="maalgruppe"><h2>${esc(n)} <small>${g[n].filter(([k]) => G.vurd[k] === "ok").length} af ${g[n].length} sikker</small></h2>${(svagest ? g[n].sort((a, b) => (G.vurd[b[0]] === "usikker") - (G.vurd[a[0]] === "usikker")) : g[n]).map(([k, x]) => `<button type="button" class="maal ${G.vurd[k] || ""}" data-maal="${esc(k)}"><i></i><span>${esc(k)}</span><small>${{ ok: "Sikker", usikker: "Usikker" }[G.vurd[k]] || "Ikke vurderet"}</small></button>`).join("")}</section>`).join(""); };
  const kortListe = () => `<div class="liste">${s.map(({ e, s: x }) => `<button type="button" data-nr="${e.nr}"><span class="n">${e.nr}</span><span class="t">${esc(e.titel)}${FAG.temaer && e.saet.length === 1 ? `<br><small>${esc(e.saet[0].titel)}</small>` : ""}</span><span class="felter">${e.saet.flatMap(x => x.spm).map(q => `<i class="${vurdering(q)}"></i>`).join("")}</span><small>${[x.trukket ? `trukket ${x.trukket} ${x.trukket === 1 ? "gang" : "gange"}` : "ikke trukket", x.ok ? `${x.ok} sikker` : "", x.usikre ? `${x.usikre} usikker` : "", e.saet.flatMap(emneModeller).some(y => G.model[y.id] === "f") ? "forkert model valgt sidst" : "", e.saet.some(x => G.regn[x.nr] === "f") ? "regnefejl sidst" : e.saet.some(x => G.regn[x.nr] === "r") ? "regnet rigtigt" : "", ...e.saet.filter(x => G.karakter[x.nr]).map(x => "censor: " + esc(G.karakter[x.nr]))].filter(Boolean).join(" · ")}</small></button>`).join("")}</div>`;
  $("v-overblik").innerHTML = `<h1>${harMaal ? "Overblik over læringsmålene" : `Overblik over de ${N} ${FLERTAL}`}</h1><div class="tal"><div><b>${s.filter(x => x.s.trukket).length}/${N}</b><span>${FLERTAL} trukket</span></div><div><b>${ok}</b><span>${enhed} sikker</span></div><div><b>${usikre}</b><span>${enhed} usikker</span></div><div><b>${maal.size - ok - usikre}</b><span>ikke vurderet</span></div></div>
    <div class="raekke">${harMaal ? seg("segVis", ["Læringsmål", "Emner"], visMaal ? 0 : 1) : ""}${seg("segOrden", ["I rækkefølge", "Svageste først"], svagest ? 1 : 0)}</div>
    ${m ? maalListe() : kortListe()}
    <p class="svagt">${m ? "Tryk på et læringsmål for at åbne det spørgsmål, hvor det bruges." : `Tryk på ${NYT === "ny" ? "en" : "et"} ${ETAL} for at åbne ${NYT === "ny" ? "den" : "det"} uden ur.`}</p>`;
  if (harMaal) $("segVis").onclick = e => { const b = e.target.closest("button"); if (b) { visMaal = b.dataset.i === "0"; tegnOverblik(); } };
  $("segOrden").onclick = e => { const b = e.target.closest("button"); if (b) { svagest = b.dataset.i === "1"; tegnOverblik(); } };
  $("v-overblik").onclick = e => {
    const b = e.target.closest("[data-nr], [data-maal]"); if (!b) return;
    if (b.dataset.nr) return startEmne(lod(TEMAER.find(t => t.nr === b.dataset.nr).traek, vaegt).nr, false);
    const st = maal.get(b.dataset.maal).steder, [k, i] = st[Math.floor(Math.random() * st.length)];
    startEmne(k.nr, false); while (G.nu.vist <= i) tilfoej(k, G.nu.vist++, false); gem(); tegnTrin(); $("s" + i).scrollIntoView();
  };
}

/* ---------- regn på målingerne (el2) ---------- */
const saenk = t => esc(t).replace(/_([\p{L}\d]+(?:&#39;\p{L})?)/gu, "<sub>$1</sub>");
// Læser dansk tal: komma som decimaltegn. "1.234" kan være både tusinder og decimaler, så begge læsninger godtages
function laesTal(t) { t = t.replace(/[\s\u00a0]/g, "").replace("−", "-"); if (!/^-?[\d.,]+$/.test(t)) return []; return (t.includes(",") ? [t.replace(/\./g, "").replace(",", ".")] : [t, t.replace(/\./g, "")]).map(Number).filter(isFinite); }
function regnBoks(e) {
  const b = $("regn"), u = ui("regn"); if (!u.aaben) { b.hidden = true; return; }
  if (!u.o) { u.o = REGN[e.nr](); u.svar = u.o.felter.map(() => ""); u.tjek = false; u.facit = false; }
  const o = u.o, rigtig = i => { const [, f, , d, tol = 2] = o.felter[i]; return laesTal(u.svar[i]).some(x => Math.abs(x - f) <= Math.max(Math.abs(f) * tol / 100, .5001 * 10 ** -d)); };
  const tal = (x, d) => x.toLocaleString("da-DK", { minimumFractionDigits: d, maximumFractionDigits: d });
  b.hidden = false; b.className = "sp";
  b.innerHTML = `<h2>Regn på målingerne</h2><p>${saenk(o.q)}</p><dl class="maalt">${o.givet.map(([n, v]) => `<div><dt>${saenk(n)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <div class="regnfelter">${o.felter.map(([n, f, en, d], i) => `<label class="${u.tjek && u.svar[i] ? rigtig(i) ? "ok" : "nej" : ""}"><span>${saenk(n)}</span><span class="ind"><input type="text" inputmode="decimal" autocomplete="off" data-i="${i}" value="${esc(u.svar[i])}"><em>${esc(en)}</em></span><small>${u.facit ? `Facit: ${tal(f, d)} ${esc(en)}` : u.tjek && u.svar[i] ? rigtig(i) ? "Rigtigt" : "Ikke rigtigt endnu" : ""}</small></label>`).join("")}</div>
    <div class="raekke"><button type="button" class="knap" id="rTjek">Tjek</button><button type="button" class="knap let" id="rFacit">${u.facit ? "Skjul facit" : "Vis facit"}</button><button type="button" class="knap let" id="rNy">Nye målinger</button><a class="knap let" target="_blank" href="../../noter/el2/${NOTER[e.lab]}.html?vis=formler">Formler til emnet</a></div>
    ${u.facit ? `<ol class="facit">${o.trin.map(t => `<li>${saenk(t)}</li>`).join("")}</ol>` : `<p class="svagt">Tallene er øvetal og ikke dine egne målinger. Brug komma som decimaltegn. Små afrundinger er i orden.</p>`}`;
  const felter = [...b.querySelectorAll("input")];
  felter.forEach(f => { f.oninput = () => u.svar[f.dataset.i] = f.value; f.onkeydown = k => { if (k.key === "Enter") $("rTjek").click(); }; });
  $("rTjek").onclick = () => { if (!u.svar.some(x => x.trim())) return besked("Skriv mindst ét resultat først."); u.tjek = true; if (!u.facit) { G.regn[e.nr] = o.felter.every((_, i) => rigtig(i)) ? "r" : "f"; gem(); } regnBoks(e); };
  $("rFacit").onclick = () => { u.facit = !u.facit; regnBoks(e); };
  $("rNy").onclick = () => { u.o = null; regnBoks(e); };
}
// De interaktive modeller fra noterne hentes først, når et svar med en model bliver åbnet
let interHentet;
function interaktiv(b, navn) {
  if (!navn || b.firstChild) return; const m = document.createElement("div"); m.className = "m"; m.dataset.m = navn; b.append(m);
  (interHentet = interHentet || hentScript("../../noter/el2/modeller.js")).then(() => { if (!m.firstChild) window.el2Model(m); }, () => { interHentet = null; m.remove(); });
}

/* ---------- censor ---------- */
// Censor er Maskinmester-botten (samme tilstand som studie/mock.html): den finder selv emnet og modelsvaret i noterne ud fra nr
const PROEVE = "mn-emnetraek-proeve" + FAG.hale, OPF = 4; const UDKAST = "mn-emnetraek-udkast" + FAG.hale; let P = null;   // P: { nr, h: [{rolle, tekst}], dom }
function kald(p, trin) {
  const a = window.mnAuth; if (!a || !a.klient) return Promise.reject(new Error("Du skal være logget ind for at bruge censor."));
  return a.klient.functions.invoke("maskinmester-botten", { body: { tilstand: "censor", trin, fag: fagId, nr: p.nr, historik: p.h } }).then(async r => {
    if (!r.error && r.data) return r.data;
    const c = r.error && r.error.context, d = c && typeof c.json === "function" ? await c.json().catch(() => null) : null;
    throw new Error((d && d.fejl) || (navigator.onLine ? "Censor kunne ikke svare lige nu. Prøv igen om lidt." : "Ingen forbindelse. Tjek dit net."));
  });
}
const Genkend = window.SpeechRecognition || window.webkitSpeechRecognition; let gk = null;
function stopTale() { const g = gk; gk = null; if (g) try { g.stop(); } catch (e) {} const k = $("cTal"); if (k) k.textContent = "Tal"; }
function startTale() {
  stilLyd(); const g = new Genkend(), felt = $("cSvar"), foer = felt.value.trim(); let fast = "";
  g.lang = "da-DK"; g.continuous = g.interimResults = true;
  g.onresult = e => { let midl = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript.trim(); if (e.results[i].isFinal) fast += " " + t; else midl += " " + t; } felt.value = (foer + fast + midl).trim(); felt.oninput(); };
  g.onerror = e => { if (/not-allowed/.test(e.error) && $("cInfo")) $("cInfo").textContent = "Browseren må ikke bruge mikrofonen. Giv adgang, eller skriv dit svar."; };
  g.onend = () => { if (gk === g) stopTale(); };
  gk = g; $("cTal").textContent = "Stop"; try { g.start(); } catch (e) { stopTale(); }
}
function aabnCensor() { if (!P) P = laesLs(PROEVE, null); if (!P || P.nr !== G.nu.nr) P = { nr: G.nu.nr, h: [], dom: null }; vis("censor"); tegnCensor(); }
function tegnCensor() {
  skrivLs(PROEVE, P);
  const e = emne(P.nr), tm = temaFor(e), v = $("v-censor"), sk = emneModeller(e).filter(m => harSkitse(m.id)), figs = [...new Set(e.spm.flatMap(s => (SPMFIG[s.nr] || "").split(" ").filter(Boolean)))];
  const spurgt = P.h.filter(x => x.rolle === "bot").length, udkast = laesLs(UDKAST, {});
  v.innerHTML = `<p class="emnenr">Censor · ${ETAL} ${tm.nr}</p><h1>${esc(tm.titel)}</h1>${FAG.temaer ? `<p class="saettitel">${tm.saet.length > 1 ? esc(e.saetNavn) + ": " : ""}${esc(e.titel)}</p>` : ""}
    <details ${P.h.length ? "" : "open"}><summary>Underspørgsmål</summary><ol>${e.spm.map(s => `<li>${s.q}</li>`).join("")}</ol></details>
    ${figs.length || sk.length ? `<details><summary>Figurer${sk.length ? " og dine tegninger" : ""}</summary><div class="figs">${sk.map(m => `<div class="min"><img alt="Din tegning til spørgsmål ${(e.spm.find(q => q.nr === m.nr) || m).vis || m.nr}" src="${skitseLaerred(m.id).toDataURL()}"><span>Din tegning til spørgsmål ${(e.spm.find(q => q.nr === m.nr) || m).vis || m.nr}</span></div>`).join("")}${figs.map(figKnap).join("")}</div></details>` : ""}
    <div class="log" aria-live="polite"></div><div id="cBund"></div>`;
  const log = v.querySelector(".log");
  const boble = (rolle, t) => { const d = document.createElement("div"); d.className = "b" + (rolle === "bruger" ? " mig" : ""); const n = document.createElement("b"), x = document.createElement("span"); n.textContent = rolle === "bruger" ? "Dig" : "Censor"; x.textContent = t; d.append(n, x); log.append(d); return x; };
  boble("bot", `Velkommen til. Du har trukket ${ETAL} ${tm.nr}, ${tm.titel}. Du må gerne starte med at fremlægge.`);
  P.h.forEach(x => boble(x.rolle, x.tekst));
  const bund = $("cBund");
  if (P.dom) return tegnDom(bund, e);
  bund.innerHTML = `<label for="cSvar">${P.h.length ? "Dit svar" : "Din fremlæggelse"}</label><textarea id="cSvar" maxlength="8000" placeholder="${Genkend ? "Skriv, eller tryk på Tal, og sig det højt" : "Skriv det, du ville sige"}"></textarea>
    <div class="raekke" style="margin-top:10px"><button type="button" class="knap" id="cSend">Send svar</button>${Genkend ? '<button type="button" class="knap let" id="cTal">Tal</button>' : ""}<button type="button" class="knap let" id="cDom" ${P.h.length ? "" : "disabled"}>Afslut og få karakter</button><button type="button" class="knap let" id="cTilbage">Tilbage til ${BEST}</button></div><p class="svagt" id="cInfo">${spurgt ? `Opfølgende spørgsmål ${Math.min(spurgt, OPF)} af ${OPF}.` : "Censor kender spørgsmålene og modelsvaret, men kan ikke se dine tegninger."}</p>`;
  const felt = $("cSvar"), info = $("cInfo"); felt.value = udkast[P.nr] || "";
  felt.oninput = () => skrivLs(UDKAST, { [P.nr]: felt.value });
  $("cTilbage").onclick = () => { stopTale(); vis("emne"); };
  if (Genkend) $("cTal").onclick = () => gk ? stopTale() : startTale();
  const laas = l => bund.querySelectorAll("button, textarea").forEach(x => x.disabled = l);
  const denne = P;
  $("cSend").onclick = async () => {
    stopTale();
    const t = felt.value.trim(); if (!t) { info.textContent = "Skriv eller sig dit svar først."; return; }
    P.h.push({ rolle: "bruger", tekst: t }); boble("bruger", t); felt.value = ""; laas(true);
    if (P.h.filter(x => x.rolle === "bot").length >= OPF) { skrivLs(UDKAST, {}); return doem(); }
    const x = boble("bot", "Tænker …"); x.scrollIntoView({ block: "center", behavior: "smooth" });
    try {
      const r = await kald(denne, "samtale"); if (!r.svar) throw new Error("Censor kunne ikke svare. Prøv igen.");
      denne.h.push({ rolle: "bot", tekst: r.svar }); skrivLs(PROEVE, denne); skrivLs(UDKAST, {});
      if (P !== denne || $("v-censor").hidden) return;
      tegnCensor(); $("cSvar").scrollIntoView({ block: "center" }); if (lydTil) laesOp(esc(r.svar));
    } catch (f) { denne.h.pop(); if (P !== denne || $("v-censor").hidden) return; tegnCensor(); $("cSvar").value = t; $("cInfo").textContent = f.message; }
  };
  $("cDom").onclick = () => { stopTale(); const t = felt.value.trim(); if (t) { P.h.push({ rolle: "bruger", tekst: t }); boble("bruger", t); skrivLs(UDKAST, {}); } laas(true); doem(); };
  async function doem() {
    const x = boble("bot", "Voterer …"); x.scrollIntoView({ block: "center" });
    try {
      const { bedoemmelse: d } = await kald(denne, "bedoem"); if (!d) throw new Error("Censor kunne ikke give karakter. Prøv igen.");
      const kar = String(d.karakter); denne.dom = { karakter: ["12", "10", "7", "4", "02", "00", "-3"].includes(kar) ? kar : kar === "2" ? "02" : kar === "0" ? "00" : "?", begrundelse: String(d.begrundelse || ""), godt: [].concat(d.godt || []).map(String), mangler: [].concat(d.mangler || []).map(String), tip: String(d.tip || "") };
      G.karakter[denne.nr] = denne.dom.karakter; gem(); if (P === denne && !$("v-censor").hidden) tegnCensor();
    } catch (f) { if (P !== denne || $("v-censor").hidden) return; tegnCensor(); $("cInfo").textContent = f.message; }
  }
}
function tegnDom(b, e) {
  const d = P.dom, l = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  b.innerHTML = `<div class="sp"><p class="karakter">${esc(d.karakter)}</p><p>${esc(d.begrundelse)}</p><h3>Det gjorde du godt</h3>${l(d.godt)}<h3>Det manglede</h3>${l(d.mangler)}<h3>Til næste gang</h3><p>${esc(d.tip)}</p><p class="svagt">Karakteren er et bud fra Maskinmester-botten og kan tage fejl.</p><div class="raekke"><button type="button" class="knap" id="dNy">Træk ${NYT === "ny" ? "en" : "et"} ${NYT} ${ETAL}</button><button type="button" class="knap let" id="dIgen">Prøv ${BEST} igen</button><button type="button" class="knap let" id="dEmne">Tilbage til ${BEST}</button></div></div>`;
  $("dNy").onclick = () => vis("traek"); $("dEmne").onclick = () => vis("emne"); $("dIgen").onclick = () => { P = { nr: e.nr, h: [], dom: null }; tegnCensor(); };
  b.scrollIntoView({ block: "start" });
}

/* ---------- start ---------- */
$("fagNavn").textContent = "Eksamen i " + FAG.navn; $("traekTitel").textContent = `Træk ${NYT === "ny" ? "en" : "et"} ${ETAL}`; $("introTekst").textContent = FAG.intro; $("nEmne").textContent = Stor(ETAL);
$("nEmne").hidden = !G.nu;
FAG.hent().then(d => { EMNER = d; lavTemaer(); tegnBord(); forbindDb(); if (G.nu && emne(G.nu.nr)) { startUr(); vis("emne"); } else { G.nu = null; vis("traek"); } })
  .catch(f => { console.error(f); $("bordInfo").textContent = "Kortene kunne ikke hentes. Genindlæs siden."; });
}
}
