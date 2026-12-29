# Maskinmester-botten: sådan sætter du den op

Botten er et chatfelt på alle sider undtagen forsiden. Den svarer med Claude Haiku ud fra noterne til det fag, man står i. På sider uden et fag (fx profilen) bruger den det senest brugte fag, eller man vælger et. Kun indloggede kan bruge den, og hver bruger har et dagligt loft.

**Vigtigt:** API-nøglen må aldrig ligge på hjemmesiden eller i GitHub. Den skal kun ind i Supabase (trin 3). Send den heller ikke til Kalle.

Du skal bruge ca. 15 minutter. Rækkefølgen er vigtig.

## 1. Kør databasen (2 min)

1. Åbn [Supabase](https://supabase.com/dashboard) og dit projekt.
2. Gå til **SQL Editor** > **New query**.
3. Åbn filen `supabase/migrationer/2026-12-05-maskinmester-botten.sql` på GitHub, tryk **Copy raw file**, og indsæt den.
4. Tryk **Run**. Der skal stå "Success".

## 2. Hent en API-nøgle hos Claude (5 min)

1. Gå til [platform.claude.com](https://platform.claude.com) og log ind (eller opret en konto).
2. **Billing**: indsæt fx 10 dollar i kredit. Botten koster kun øre pr. spørgsmål (se nederst).
3. **Limits**: sæt gerne en månedlig grænse, fx 10 dollar. Så kan det aldrig løbe løbsk.
4. **API Keys** > **Create Key**. Kald den "Maskinenoter". Kopiér nøglen (starter med `sk-ant-`). Den vises kun én gang.

## 3. Gem nøglen i Supabase (1 min)

1. I Supabase: **Edge Functions** > **Secrets** (står i menuen under Edge Functions).
2. Tilføj en ny secret:
   - Name: `ANTHROPIC_API_KEY`
   - Value: nøglen fra trin 2
3. Tryk **Save**.

## 4. Læg funktionen op (3 min)

1. I Supabase: **Edge Functions** > **Deploy a new function** > **Via Editor**.
2. Navnet skal være præcis: `maskinmester-botten`
3. Slet den eksempelkode, der står i editoren.
4. Åbn `supabase/functions/maskinmester-botten/index.ts` på GitHub, tryk **Copy raw file**, og indsæt det hele.
5. Tryk **Deploy function**. Lad "Verify JWT" (eller "Enforce JWT") stå slået til.

## 5. Merge pull requesten

Når PR'en er merget, kommer knappen **Spørg botten** frem nederst til højre på alle sider undtagen forsiden. GitHub Pages er normalt opdateret efter 1–2 minutter.

## 6. Test

1. Åbn fx en EL2-side og tryk **Spørg botten**. Stil et spørgsmål.
2. Gå til `maskinenoter.dk/admin-bot.html` (eller linket **Botten** på admin-siden). Her ser du spørgsmål, svar, forbrug og pris, og du kan ændre lofterne eller slå botten fra.

Står der en fejl i chatten, så tag et skærmbillede og send til Kalle. I Supabase under **Edge Functions** > **maskinmester-botten** > **Logs** kan man se, hvad der gik galt.

## Lofter og pris

- Standard: 20 spørgsmål pr. bruger pr. dag og 500 i alt pr. dag. Ret det på `admin-bot.html`. Du selv har intet loft.
- Claude Haiku 5.5 koster 0,10 dollar pr. million tokens ind og 0,50 dollar ud. Fagets noter (op til ca. 60.000 tokens) gemmes i Claudes cache i 5 minutter, så spørgsmål tæt på hinanden er ekstra billige.
- Groft regnet koster et spørgsmål mellem 1 og 6 øre. 500 spørgsmål på en dag koster højst omkring 25–30 kr., normalt meget mindre.

## Når noterne ændres

Botten læser `bot/kontekst/<fag>.md`. Filerne bygges automatisk, når noterne bygges (`python3 noter/kilde/byg.py`), eller alene med `python3 bot/byg.py`. Funktionen henter dem fra hjemmesiden og gemmer dem i op til en time, så nye noter er med senest en time efter, de er lagt op.

## Teknik (til Kalle)

- `bot/bot.js` hentes af `auth/vagt.js` efter login. Den vises på alle sider undtagen selve forsiden (og `login.html` og `privatliv.html`, som ikke kræver login). Faget læses af adressen (`noter/<fag>/`, `modeller/el2/`, `plc/`, `?fag=<fag>`, `#m5-el2`); ellers vælger man faget i chatten. Slå fra på en side med `data-bot="nej"` på vagt.js-tagget.
- `supabase/functions/maskinmester-botten/index.ts`: tjekker login, kalder `bot_status()` (loft), henter noterne, spørger Claude med prompt caching, logger i `bot_forbrug` med service role.
- Valgfrie secrets: `BOT_MODEL` (standard `claude-haiku-5-5`), `MN_SIDE_URL` (standard `https://maskinenoter.dk`).

## Mock-eksamen (botten som censor)

Siden `studie/mock.html?fag=forb` er en øve-eksamen til den mundtlige prøve. Den studerende trækker et prøvespørgsmål, får forberedelsestid med stikord, fremlægger sit svar (skrevet eller talt ind med mikrofonen), svarer på 4 opfølgende spørgsmål og får karakter på 7-trinsskalaen med feedback. Censors spørgsmål kan læses op (samme oplæsning som eksamenstilstanden).

- Den bruger samme Edge Function (`maskinmester-botten`) med `tilstand: "censor"`. Ingen ny SQL og ingen nye secrets.
- Censor ser prøvespørgsmålet med modelsvar fra noterne (afsnittet "Eksamen 2026" i `bot/kontekst/forb.md`) men afslører det ikke.
- Hver tur tæller som ét spørgsmål i dagens loft. En hel prøve er 5 kald (4 opfølgende spørgsmål + karakter), så med loftet 20 kan en studerende tage 4 prøver om dagen. Loftet rettes på admin-bot.html.
- I admin-bot.html står prøverne med stien `mock-eksamen/forb/<nr>`.
- Nyt fag: tilføj en linje i `MOCK` i både `studie/mock.html` og `supabase/functions/maskinmester-botten/index.ts`, og `mock: true` på fagets `traek` i index.html.
