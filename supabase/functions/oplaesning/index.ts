// Oplæsning: laver tale (mp3) af en dansk tekst til eksamenstilstanden (studie/oev.html).
//
// Kører som Supabase Edge Function. Browseren (studie/oplaes.js) kalder den med brugerens login.
// Nøglen til taletjenesten ligger KUN som Supabase secret og aldrig på hjemmesiden.
// Hver tekst laves kun én gang: lyden gemmes i Storage-bucket "oplaesning" og genbruges derefter.
// Er funktionen ikke sat op, bruger siden browserens egen danske stemme.
//
// Secrets (Edge Functions > Secrets i Supabase). Sæt ÉN af de to tjenester:
//   GOOGLE_TTS_KEY       API-nøgle til Google Cloud Text-to-Speech
//   GOOGLE_TTS_STEMME    valgfri, standard da-DK-Chirp3-HD-Aoede
//   AZURE_SPEECH_KEY     nøgle til Azure AI Speech
//   AZURE_SPEECH_REGION  fx northeurope eller westeurope
//   AZURE_STEMME         valgfri, standard da-DK-ChristelNeural (mandestemme: da-DK-JeppeNeural)
// SUPABASE_URL, SUPABASE_ANON_KEY og SUPABASE_SERVICE_ROLE_KEY sætter Supabase selv.
//
// Kræver supabase/migrationer/2026-12-10-oplaesning.sql (opretter bucket'en).

import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const BUCKET = "oplaesning";
const MAKS_TEGN = 2500;

function fejl(besked: string, status: number) {
  return new Response(JSON.stringify({ fejl: besked }), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}
function lyd(data: ArrayBuffer | Uint8Array, kilde: string) {
  return new Response(data, { headers: { ...CORS, "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=86400", "X-Kilde": kilde } });
}
function xml(s: string) {
  return s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!));
}
async function sha256(s: string) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

type Tjeneste = { navn: string; stemme: string; lav: (tekst: string) => Promise<Uint8Array> };

function vaelgTjeneste(): Tjeneste | null {
  const gKey = Deno.env.get("GOOGLE_TTS_KEY");
  if (gKey) {
    const stemme = Deno.env.get("GOOGLE_TTS_STEMME") || "da-DK-Chirp3-HD-Aoede";
    return {
      navn: "google", stemme,
      lav: async (tekst) => {
        const r = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Goog-Api-Key": gKey },
          body: JSON.stringify({ input: { text: tekst }, voice: { languageCode: "da-DK", name: stemme }, audioConfig: { audioEncoding: "MP3" } }),
        });
        if (!r.ok) throw new Error(`Google ${r.status}: ${(await r.text()).slice(0, 300)}`);
        const j = await r.json();
        return Uint8Array.from(atob(j.audioContent), (c) => c.charCodeAt(0));
      },
    };
  }
  const aKey = Deno.env.get("AZURE_SPEECH_KEY"), region = Deno.env.get("AZURE_SPEECH_REGION");
  if (aKey && region) {
    const stemme = Deno.env.get("AZURE_STEMME") || "da-DK-ChristelNeural";
    return {
      navn: "azure", stemme,
      lav: async (tekst) => {
        const ssml = `<speak version="1.0" xml:lang="da-DK"><voice name="${xml(stemme)}">${xml(tekst)}</voice></speak>`;
        const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
          method: "POST",
          headers: {
            "Ocp-Apim-Subscription-Key": aKey,
            "Content-Type": "application/ssml+xml",
            "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
            "User-Agent": "maskinenoter",
          },
          body: ssml,
        });
        if (!r.ok) throw new Error(`Azure ${r.status}: ${(await r.text()).slice(0, 300)}`);
        return new Uint8Array(await r.arrayBuffer());
      },
    };
  }
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return fejl("Kun POST", 405);

  const tjeneste = vaelgTjeneste();
  if (!tjeneste) return fejl("Oplæsning er ikke sat op (mangler nøgle til taletjenesten).", 503);

  // Kun indloggede brugere
  const auth = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const brugerKlient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: u } = await brugerKlient.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (!u?.user) return fejl("Du skal være logget ind.", 401);

  let body: { tekst?: string };
  try { body = await req.json(); } catch { return fejl("Ugyldig forespørgsel", 400); }
  const tekst = String(body.tekst || "").replace(/\s+/g, " ").trim();
  if (!tekst || tekst.length > MAKS_TEGN) return fejl(`Teksten skal være mellem 1 og ${MAKS_TEGN} tegn.`, 400);

  // Findes lyden allerede?
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const sti = `${tjeneste.navn}/${tjeneste.stemme}/${await sha256(tekst)}.mp3`;
  const gemt = await admin.storage.from(BUCKET).download(sti);
  if (gemt.data && gemt.data.size) return lyd(await gemt.data.arrayBuffer(), "cache");

  try {
    const mp3 = await tjeneste.lav(tekst);
    const op = await admin.storage.from(BUCKET).upload(sti, mp3, { contentType: "audio/mpeg", upsert: true });
    if (op.error) console.warn("Oplæsning: kunne ikke gemme", op.error.message);
    return lyd(mp3, tjeneste.navn);
  } catch (e) {
    console.error("Oplæsning:", e instanceof Error ? e.message : String(e));
    return fejl("Oplæsningen kunne ikke laves lige nu.", 502);
  }
});
