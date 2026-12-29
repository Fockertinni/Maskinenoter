// Maskinmester-botten: besvarer spørgsmål ud fra noterne til ét fag.
//
// Kører som Supabase Edge Function. Browseren (bot/bot.js) kalder den med brugerens login.
// API-nøglen til Claude ligger KUN som Supabase secret (ANTHROPIC_API_KEY) og aldrig på hjemmesiden.
//
// Secrets (Edge Functions > Secrets i Supabase):
//   ANTHROPIC_API_KEY   påkrævet: nøglen fra platform.claude.com
//   MN_SIDE_URL         valgfri: hjemmesidens adresse, standard https://maskinenoter.dk
//   BOT_MODEL           valgfri: standard claude-haiku-5-5
// SUPABASE_URL, SUPABASE_ANON_KEY og SUPABASE_SERVICE_ROLE_KEY sætter Supabase selv.
//
// Kræver supabase/migrationer/2026-12-05-maskinmester-botten.sql (lofter og forbrugslog).
//
// To tilstande (feltet "tilstand" i forespørgslen):
//   "chat"    (standard) almindelige spørgsmål fra chatknappen (bot/bot.js)
//   "censor"  mock-eksamen (studie/mock.html): botten er eksaminator og censor ved den mundtlige prøve.
//             trin "samtale" giver et opfølgende spørgsmål, trin "bedoem" giver karakter på 7-trinsskalaen.
//             Hver tur tæller som ét spørgsmål i loftet og logges med sti "mock-eksamen/<fag>/<nr>".

import Anthropic from "npm:@anthropic-ai/sdk@1";
import { createClient } from "npm:@supabase/supabase-js@2";

const FAG: Record<string, string> = {
  el1: "M4 Elektroteknik 1",
  term: "M4 Grundlæggende termodynamik",
  stud: "M4 Studiekompetence og metode",
  el2: "M5 Elektroteknik 2",
  pa1: "M5 Procesanalyse og automation 1",
  forb: "M5 Forbrændingsmotoranlæg",
  drift: "M5 Driftsøkonomi",
};

const MODEL = Deno.env.get("BOT_MODEL") || "claude-haiku-5-5";
const SIDE_URL = (Deno.env.get("MN_SIDE_URL") || "https://maskinenoter.dk").replace(/\/+$/, "");
// Pris i USD pr. million tokens for Claude Haiku 5.5 (prompts under 100K tokens). Bruges kun til forbrugsloggen.
const PRIS = { input: 0.10, output: 0.50, cacheSkriv: 0.125, cacheLaes: 0.01 };

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function svar(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}

// Fagets noter hentes fra hjemmesiden og gemmes i en time
const cache = new Map<string, { tekst: string; tid: number }>();
async function noter(fag: string): Promise<string> {
  const c = cache.get(fag);
  if (c && Date.now() - c.tid < 3600_000) return c.tekst;
  const r = await fetch(`${SIDE_URL}/bot/kontekst/${fag}.md`);
  if (!r.ok) throw new Error(`Kunne ikke hente noterne (${r.status})`);
  const tekst = await r.text();
  cache.set(fag, { tekst, tid: Date.now() });
  return tekst;
}

function instruks(fag: string) {
  return `Du er Maskinmester-botten på Maskinenoter.dk. Du hjælper maskinmesterstuderende med faget ${FAG[fag]}.

Sådan svarer du:
- Svar på dansk, kort og præcist, som en erfaren medstuderende der forklarer det ved tavlen. Brug fagudtrykkene fra noterne.
- Byg svaret på noterne herunder. Når du bruger et emne fra noterne, så link til siden med markdown, fx [Trefaset belastning](noter/el2/trefaset.html). Brug kun stier, der står i noterne.
- Står svaret ikke i noterne, så sig det tydeligt ("Det står ikke i noterne, men ..."), og giv et kort svar ud fra almindelig maskinmesterviden, eller foreslå at spørge underviseren.
- Ved regneopgaver: vis formlen, indsæt tal med enheder, og regn trin for trin. Skriv formler som almindelig tekst, fx P = √3 · U · I · cos φ, ikke LaTeX.
- Hjælp den studerende med at forstå, ikke bare med at aflevere. Ved afleveringsopgaver: forklar fremgangsmåden og lad gerne den studerende regne det sidste selv.
- Hold dig til faget og studiet. Afvis høfligt alt, der ikke har med uddannelsen at gøre.
- Brug kun simpel markdown: fed, punktlister, nummererede lister, links og \`kode\`. Ingen tabeller og ingen overskrifter.

Noter til faget:`;
}

// ---------- Mock-eksamen ----------
// Fag med mock-eksamen og hvor prøvespørgsmålene med svar står i fagets noter (bot/kontekst/<fag>.md).
// Nyt fag: tilføj en linje her og i MOCK i studie/mock.html.
const MOCK: Record<string, { emne: string; proeve: string }> = {
  forb: { emne: "Eksamen 2026", proeve: "mundtlig prøve i Forbrændingsmotoranlæg (M5) på maskinmesteruddannelsen" },
  el2: { emne: "Eksamenskort", proeve: "mundtlig prøve i Elektroteknik 2 (M5) på maskinmesteruddannelsen, hvor den studerende har trukket en forsøgsopstilling fra laboratoriet" },
};

function afsnit(kontekst: string, navn: string) {
  const i = kontekst.indexOf(`\n### ${navn}\n`);
  if (i < 0) return navn;
  const rest = kontekst.slice(i + navn.length + 6), slut = rest.search(/^##+ /m);
  return (slut < 0 ? rest : rest.slice(0, slut)).trim();
}

// Finder ét prøvespørgsmål med underspørgsmål og modelsvar i noterne, fx "## 7 · To-takts dieselmotoren"
function proeveSpoergsmaal(kontekst: string, fag: string, nr: string): string | null {
  const start = kontekst.indexOf(`## Emne: ${MOCK[fag].emne}`);
  if (start < 0) return null;
  const del = kontekst.slice(start);
  const m = del.match(new RegExp(`^## ${nr.replace(/[^0-9a-z]/gi, "")} · .*$`, "m"));
  if (!m || m.index === undefined) return null;
  const rest = del.slice(m.index);
  const slut = rest.slice(3).search(/^## (\d+ · |Emne: )/m);
  const tekst = (slut < 0 ? rest : rest.slice(0, slut + 3)).replace(/^sider:.*$/m, "").trim();
  // "Modelsvar: A | B" henviser til afsnit med overskriften "### A" i noterne (Elektroteknik 2)
  return tekst.replace(/^Modelsvar: (.*)$/gm, (_, navne: string) => "Modelsvar:\n" + navne.split(" | ").map((n) => afsnit(kontekst, n)).join("\n\n"));
}

function censorInstruks(fag: string) {
  return `Du er eksaminator og censor ved en ${MOCK[fag].proeve}. Det er en øve-eksamen (mock-eksamen) på Maskinenoter.dk.

Sådan foregår prøven:
- Den studerende har trukket ét prøvespørgsmål med underspørgsmål og starter med at fremlægge sit svar. Derefter stiller du opfølgende spørgsmål, som en eksaminator gør til en mundtlig eksamen.
- Du får prøvespørgsmålet og modelsvaret fra noterne herunder. Modelsvaret er kun til dig. Afslør det aldrig og ret ikke den studerende undervejs. Det er en eksamen, ikke undervisning.

Sådan stiller du spørgsmål:
- Skriv på dansk, kort og mundtligt, som når man taler ved bordet. Højst 2-3 sætninger og kun ét spørgsmål ad gangen.
- Kvitter kort og neutralt for svaret ("Okay.", "Godt, tak."), uden at sige om det var rigtigt.
- Spørg ind til det, der manglede eller var uklart i svaret, eller til underspørgsmål, den studerende ikke kom ind på. Bed om begrundelser, sammenhænge og praktiske eksempler fra maskinrummet ("Hvad sker der, hvis ...", "Hvorfor ...", "Hvordan vil du opdage det om bord?").
- Er der en beregning i spørgsmålet, så bed den studerende forklare fremgangsmåden og formlen, og eventuelt regne den.
- Svarer den studerende godt, så gå et niveau dybere. Kører den studerende fast, så stil et lettere spørgsmål, der kan hjælpe videre.
- Hold dig til det trukne spørgsmål og det, der naturligt hænger sammen med det i faget.
- Ingen markdown-overskrifter, ingen lister og ingen formler i LaTeX. Teksten bliver måske læst højt.

Fagets noter står ovenfor. Det trukne prøvespørgsmål med modelsvar står herunder.`;
}

function bedoemInstruks(fag: string) {
  return `Du er censor ved en ${MOCK[fag].proeve}. Det er en øve-eksamen på Maskinenoter.dk. Prøven er slut, og du skal give karakter og feedback.

Bedøm efter 7-trinsskalaen ud fra hele samtalen og sammenlign med modelsvaret fra noterne:
- 12: fremragende, demonstrerer udtømmende opfyldelse af målene, ingen eller få uvæsentlige mangler.
- 10: fortrinlig, omfattende opfyldelse med nogle mindre væsentlige mangler.
- 7: god, opfylder målene med en del mangler.
- 4: jævn, en mindre grad af opfyldelse med adskillige væsentlige mangler.
- 02: tilstrækkelig, den minimalt acceptable grad af opfyldelse.
- 00: utilstrækkelig, ikke den minimalt acceptable grad.
- -3: helt uacceptabel.

Regler:
- Bedøm kun det, den studerende faktisk har sagt. Det, censor har sagt, tæller ikke.
- Faglig korrekthed, forståelse af sammenhænge, brug af fagudtryk, og hvor godt underspørgsmålene blev dækket, vægter mest.
- Har den studerende kun skrevet meget lidt, så giv en lav karakter og sig det ærligt.
- Skriv på dansk, direkte til den studerende ("du"), konkret og venligt. Henvis til konkrete ting fra svaret.
- I "mangler" skal du nævne de vigtigste faglige punkter fra modelsvaret, som manglede eller var forkerte, med den korrekte forklaring kort.
- Ingen markdown i felterne, kun almindelig tekst.

Fagets noter står ovenfor. Det trukne prøvespørgsmål med modelsvar står herunder.`;
}

const KARAKTERER = ["12", "10", "7", "4", "02", "00", "-3"];
const BEDOEM_SKEMA = {
  type: "object",
  properties: {
    karakter: { type: "string", enum: KARAKTERER },
    begrundelse: { type: "string", description: "2-4 sætninger om hvorfor karakteren blev denne" },
    godt: { type: "array", items: { type: "string" }, description: "2-4 ting den studerende gjorde godt" },
    mangler: { type: "array", items: { type: "string" }, description: "2-5 faglige mangler eller fejl med den korrekte forklaring" },
    tip: { type: "string", description: "Ét konkret råd til næste gang" },
  },
  required: ["karakter", "begrundelse", "godt", "mangler", "tip"],
  additionalProperties: false,
};

type Historik = { rolle: "bruger" | "bot"; tekst: string };

// Samtalen skal starte med brugeren og skifte mellem de to
function somBeskeder(h: Historik[], antal: number, maks: number) {
  const liste = h
    .filter((x) => x && (x.rolle === "bruger" || x.rolle === "bot") && typeof x.tekst === "string" && x.tekst.trim())
    .slice(-antal)
    .map((x) => ({ role: x.rolle === "bruger" ? "user" as const : "assistant" as const, content: x.tekst.slice(0, maks) }));
  while (liste.length && liste[0].role !== "user") liste.shift();
  const ud: { role: "user" | "assistant"; content: string }[] = [];
  for (const x of liste) {
    const sidste = ud[ud.length - 1];
    if (sidste && sidste.role === x.role) sidste.content += "\n\n" + x.content;
    else ud.push({ ...x });
  }
  return ud;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return svar({ fejl: "Kun POST" }, 405);

  const apiNoegle = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiNoegle) return svar({ fejl: "Botten er ikke sat op endnu (mangler ANTHROPIC_API_KEY)." }, 503);

  // 1. Hvem spørger? (kun indloggede brugere)
  const auth = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const brugerKlient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: u } = await brugerKlient.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (!u?.user) return svar({ fejl: "Du skal være logget ind." }, 401);

  // 2. Tjek forespørgslen
  let body: { tilstand?: string; trin?: string; nr?: string; fag?: string; sti?: string; spoergsmaal?: string; historik?: Historik[] };
  try { body = await req.json(); } catch { return svar({ fejl: "Ugyldig forespørgsel" }, 400); }
  const fag = String(body.fag || "");
  if (!FAG[fag]) return svar({ fejl: "Ukendt fag" }, 400);
  const censor = body.tilstand === "censor";
  const bedoem = censor && body.trin === "bedoem";
  const nr = String(body.nr || "").replace(/[^0-9a-z]/gi, "").slice(0, 6);
  const historik = Array.isArray(body.historik) ? body.historik : [];

  let beskeder: { role: "user" | "assistant"; content: string }[];
  let spoergsmaal: string, sti: string;
  if (censor) {
    if (!MOCK[fag]) return svar({ fejl: "Der er ingen mock-eksamen i dette fag endnu." }, 400);
    if (!nr) return svar({ fejl: "Mangler spørgsmålets nummer." }, 400);
    beskeder = somBeskeder(historik, 30, 6000);
    if (!beskeder.length) return svar({ fejl: "Start med at svare på spørgsmålet." }, 400);
    if (!bedoem && beskeder[beskeder.length - 1].role !== "user") return svar({ fejl: "Mangler dit svar." }, 400);
    const sidsteSvar = [...beskeder].reverse().find((b) => b.role === "user")!.content;
    spoergsmaal = (bedoem ? "[Bedømmelse] " : "") + sidsteSvar.slice(0, 1500);
    sti = `mock-eksamen/${fag}/${nr}`;
    if (bedoem) {
      // Hele prøven sendes som én udskrift, og censor svarer med karakter og feedback
      const udskrift = beskeder.map((b) => (b.role === "user" ? "STUDERENDE: " : "EKSAMINATOR: ") + b.content).join("\n\n");
      beskeder = [{ role: "user", content: `Her er udskriften af prøven:\n\n${udskrift}\n\nGiv nu karakter og feedback.` }];
    }
  } else {
    spoergsmaal = String(body.spoergsmaal || "").trim();
    sti = String(body.sti || "").slice(0, 300);
    if (!spoergsmaal || spoergsmaal.length > 1500) return svar({ fejl: "Spørgsmålet skal være mellem 1 og 1500 tegn." }, 400);
    beskeder = somBeskeder(historik, 8, 4000);
    if (beskeder.length && beskeder[beskeder.length - 1].role === "user") beskeder.pop();
    beskeder.push({ role: "user", content: spoergsmaal });
  }

  // 3. Dagligt loft (tælles i databasen, dansk tid)
  const { data: st, error: stFejl } = await brugerKlient.rpc("bot_status");
  if (stFejl) return svar({ fejl: "Botten er ikke sat op i databasen endnu." }, 503);
  const status = Array.isArray(st) ? st[0] : st;
  if (!status?.slaaet_til) return svar({ fejl: "Maskinmester-botten holder pause lige nu." }, 503);
  if (status.brugt_i_dag >= status.loft_pr_bruger) {
    return svar({ fejl: `Du har brugt dine ${status.loft_pr_bruger} spørgsmål for i dag. Prøv igen i morgen.`, brugt: status.brugt_i_dag, loft: status.loft_pr_bruger }, 429);
  }
  if (status.i_alt_i_dag >= status.loft_i_alt) {
    return svar({ fejl: "Botten har nået dagens samlede loft. Prøv igen i morgen." }, 429);
  }

  // 4. Spørg Claude
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const start = Date.now();
  try {
    const kontekst = await noter(fag);
    const claude = new Anthropic({ apiKey: apiNoegle });
    let system;
    if (censor) {
      const proeve = proeveSpoergsmaal(kontekst, fag, nr);
      if (!proeve) return svar({ fejl: `Fandt ikke spørgsmål ${nr} i noterne.` }, 400);
      system = [
        // Noterne først, så de caches på tværs af alle prøver i faget
        { type: "text" as const, text: kontekst, cache_control: { type: "ephemeral" as const } },
        { type: "text" as const, text: (bedoem ? bedoemInstruks(fag) : censorInstruks(fag)) + "\n\n" + proeve },
      ];
    } else {
      system = [
        { type: "text" as const, text: instruks(fag) },
        // Noterne er ens for alle spørgsmål i faget, så de caches (billigere og hurtigere)
        { type: "text" as const, text: kontekst, cache_control: { type: "ephemeral" as const } },
      ];
    }
    const r = await claude.messages.create({
      model: MODEL,
      max_tokens: bedoem ? 6000 : 4000,
      output_config: bedoem
        ? { effort: "medium", format: { type: "json_schema", schema: BEDOEM_SKEMA } }
        : { effort: "low" },
      system,
      messages: beskeder,
    });

    let tekst = r.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("").trim();
    let resultat: unknown = null;
    if (bedoem) {
      try { resultat = JSON.parse(tekst); } catch { resultat = null; }
      if (r.stop_reason === "refusal" || !resultat) throw new Error("Bedømmelsen kunne ikke læses (" + r.stop_reason + ")");
    } else {
      if (r.stop_reason === "refusal" || !tekst) tekst = "Det kan jeg desværre ikke svare på. Prøv at spørge på en anden måde.";
      if (r.stop_reason === "max_tokens") tekst += "\n\n(Svaret blev for langt og er kortet af. Spørg gerne mere præcist.)";
    }

    const brug = r.usage;
    const cacheSkrevet = brug.cache_creation_input_tokens || 0;
    const cacheLaest = brug.cache_read_input_tokens || 0;
    const pris = (brug.input_tokens * PRIS.input + brug.output_tokens * PRIS.output + cacheSkrevet * PRIS.cacheSkriv + cacheLaest * PRIS.cacheLaes) / 1e6;

    await admin.from("bot_forbrug").insert({
      bruger_id: u.user.id, fag, sti, spoergsmaal: spoergsmaal.slice(0, 1500), svar: tekst.slice(0, 8000), model: MODEL,
      input_tokens: brug.input_tokens, output_tokens: brug.output_tokens, cache_skrevet: cacheSkrevet, cache_laest: cacheLaest,
      pris_usd: pris, varighed_ms: Date.now() - start,
    });

    const taeller = { brugt: status.brugt_i_dag + 1, loft: status.loft_pr_bruger };
    return svar(bedoem ? { bedoemmelse: resultat, ...taeller } : { svar: tekst, ...taeller });
  } catch (e) {
    const besked = e instanceof Error ? e.message : String(e);
    console.error("Maskinmester-botten:", besked);
    await admin.from("bot_forbrug").insert({
      bruger_id: u.user.id, fag, sti, spoergsmaal: spoergsmaal.slice(0, 1500), model: MODEL,
      fejl: besked.slice(0, 500), varighed_ms: Date.now() - start,
    });
    return svar({ fejl: "Botten kunne ikke svare lige nu. Prøv igen om lidt." }, 502);
  }
});
