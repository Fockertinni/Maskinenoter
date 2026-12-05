// Maskinmester-botten: besvarer spørgsmål ud fra Martins noter til ét fag.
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
- Byg svaret på Martins noter herunder. Når du bruger et emne fra noterne, så link til siden med markdown, fx [Trefaset belastning](noter/el2/trefaset.html). Brug kun stier, der står i noterne.
- Står svaret ikke i noterne, så sig det tydeligt ("Det står ikke i noterne, men ..."), og giv et kort svar ud fra almindelig maskinmesterviden, eller foreslå at spørge underviseren.
- Ved regneopgaver: vis formlen, indsæt tal med enheder, og regn trin for trin. Skriv formler som almindelig tekst, fx P = √3 · U · I · cos φ, ikke LaTeX.
- Hjælp den studerende med at forstå, ikke bare med at aflevere. Ved afleveringsopgaver: forklar fremgangsmåden og lad gerne den studerende regne det sidste selv.
- Hold dig til faget og studiet. Afvis høfligt alt, der ikke har med uddannelsen at gøre.
- Brug kun simpel markdown: fed, punktlister, nummererede lister, links og \`kode\`. Ingen tabeller og ingen overskrifter.

Martins noter til faget:`;
}

type Historik = { rolle: "bruger" | "bot"; tekst: string };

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

  // 2. Tjek spørgsmålet
  let body: { fag?: string; sti?: string; spoergsmaal?: string; historik?: Historik[] };
  try { body = await req.json(); } catch { return svar({ fejl: "Ugyldig forespørgsel" }, 400); }
  const fag = String(body.fag || "");
  const spoergsmaal = String(body.spoergsmaal || "").trim();
  const sti = String(body.sti || "").slice(0, 300);
  if (!FAG[fag]) return svar({ fejl: "Ukendt fag" }, 400);
  if (!spoergsmaal || spoergsmaal.length > 1500) return svar({ fejl: "Spørgsmålet skal være mellem 1 og 1500 tegn." }, 400);
  const historik = (Array.isArray(body.historik) ? body.historik : [])
    .filter((h) => h && (h.rolle === "bruger" || h.rolle === "bot") && typeof h.tekst === "string" && h.tekst.trim())
    .slice(-8)
    .map((h) => ({ role: h.rolle === "bruger" ? "user" as const : "assistant" as const, content: h.tekst.slice(0, 4000) }));
  // Samtalen skal starte med brugeren og skifte mellem de to
  while (historik.length && historik[0].role !== "user") historik.shift();
  const beskeder: { role: "user" | "assistant"; content: string }[] = [];
  for (const h of historik) {
    const sidste = beskeder[beskeder.length - 1];
    if (sidste && sidste.role === h.role) sidste.content += "\n\n" + h.content;
    else beskeder.push({ ...h });
  }
  if (beskeder.length && beskeder[beskeder.length - 1].role === "user") beskeder.pop();
  beskeder.push({ role: "user", content: spoergsmaal });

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
    const r = await claude.messages.create({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "low" },
      system: [
        { type: "text", text: instruks(fag) },
        // Noterne er ens for alle spørgsmål i faget, så de caches (billigere og hurtigere)
        { type: "text", text: kontekst, cache_control: { type: "ephemeral" } },
      ],
      messages: beskeder,
    });

    let tekst = r.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("").trim();
    if (r.stop_reason === "refusal" || !tekst) tekst = "Det kan jeg desværre ikke svare på. Prøv at spørge på en anden måde.";
    if (r.stop_reason === "max_tokens") tekst += "\n\n(Svaret blev for langt og er kortet af. Spørg gerne mere præcist.)";

    const brug = r.usage;
    const cacheSkrevet = brug.cache_creation_input_tokens || 0;
    const cacheLaest = brug.cache_read_input_tokens || 0;
    const pris = (brug.input_tokens * PRIS.input + brug.output_tokens * PRIS.output + cacheSkrevet * PRIS.cacheSkriv + cacheLaest * PRIS.cacheLaes) / 1e6;

    await admin.from("bot_forbrug").insert({
      bruger_id: u.user.id, fag, sti, spoergsmaal: spoergsmaal.slice(0, 1500), svar: tekst.slice(0, 8000), model: MODEL,
      input_tokens: brug.input_tokens, output_tokens: brug.output_tokens, cache_skrevet: cacheSkrevet, cache_laest: cacheLaest,
      pris_usd: pris, varighed_ms: Date.now() - start,
    });

    return svar({ svar: tekst, brugt: status.brugt_i_dag + 1, loft: status.loft_pr_bruger });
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
