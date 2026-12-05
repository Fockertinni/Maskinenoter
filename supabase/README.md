# Login og brugsstatistik med Supabase

Siden kræver login, så vi kan se hvor mange og hvem der bruger noterne. Det er ikke en rigtig beskyttelse: filerne ligger stadig offentligt på GitHub, og den der kender en direkte adresse og slår JavaScript fra, kan stadig læse dem. Det er bevidst.

## Sådan virker det

| Fil | Hvad den gør |
| --- | --- |
| `auth/config.js` | Supabase-adressen og den offentlige nøgle. Er felterne tomme, er login slået fra, og siden virker som før. |
| `auth/vagt.js` | Står øverst i `<head>` på alle sider. Skjuler siden, tjekker login, sender til `login.html` hvis man ikke er logget ind, og gemmer hver sidevisning. |
| `auth/supabase.js` | Supabase' JavaScript-bibliotek (v2.119.1, MIT-licens), lagt i repoet så siden ikke afhænger af et CDN. |
| `login.html` | Log ind, opret profil (navn, e-mail, kode, skole, semester), glemt kode. |
| `admin.html` | Kun for admin: overblik, sider pr. fag, brugere, quizstatistik, indbakke og ugerapport. Kræver `migrationer/01-overvaagning.sql` (se [migrationer/README.md](migrationer/README.md)). |
| `underviser.html`, `materiale.html`, `admin-undervisning.html` | Undervisere uploader materiale, admin godkender, studerende henter. Se `supabase/migrationer/README.md`. |
| `supabase/schema.sql` | Tabellerne `profiler` og `sidevisninger`, adgangsregler og funktionerne bag `admin.html`. |

Nye sider skal have `<script src="(sti til roden)auth/vagt.js"></script>` som første linje i `<head>`. Sider bygget af `noter/kilde/byg.py` får den automatisk fra skabelonerne.

## Opsætning, trin for trin

### 1. Opret Supabase-projektet (ca. 5 min)

1. Gå til [supabase.com](https://supabase.com) og tryk **Start your project**. Log ind med GitHub (Fockertinni).
2. Tryk **New project**.
   - Name: `maskinenoter`
   - Database password: tryk **Generate a password** og gem koden et sikkert sted (du skal sjældent bruge den).
   - Region: **Central EU (Frankfurt)** eller **North EU (Stockholm)**.
   - Plan: Free.
3. Tryk **Create new project** og vent et par minutter, til projektet er klar.

### 2. Lav databasen (1 min)

1. Vælg **SQL Editor** i menuen til venstre, og tryk **New query**.
2. Åbn [`supabase/schema.sql`](schema.sql), kopier hele indholdet ind, og tryk **Run**.
3. Der skal stå *Success. No rows returned*.

### 3. Indstil login (2 min)

1. **Authentication > Sign In / Providers**: Tjek at **Email** er slået til. Slå **Confirm email** fra.
   *Hvorfor:* Supabase' indbyggede mail sender kun ganske få mails i timen, så medstuderende ville ikke få deres bekræftelsesmail. Med "Confirm email" slået fra er man logget ind med det samme, når profilen er oprettet.
2. **Authentication > URL Configuration**:
   - Site URL: `https://maskinenoter.dk`
   - Redirect URLs: tilføj `https://maskinenoter.dk/**` og `https://www.maskinenoter.dk/**`

### 4. Find adresse og nøgle

1. Gå til **Project Settings > API** (hedder måske **Data API** og **API Keys**).
2. Kopier **Project URL** (fx `https://abcdefghijklm.supabase.co`).
3. Kopier **anon public**-nøglen (eller **publishable key**). Den må gerne være offentlig. Brug **aldrig** `service_role`/secret-nøglen her.
4. Sæt dem ind i `auth/config.js` (eller send dem til Kalle, så gør han det).

### 5. Gør dig selv til admin

1. Når `auth/config.js` er udfyldt og ligger på siden, så gå til `https://maskinenoter.dk/login.html` og opret din egen profil.
2. I Supabase: **SQL Editor > New query**, kør (med din egen e-mail):

   ```sql
   update public.profiler set er_admin = true where email = 'din@mail.dk';
   ```

3. Gå til `https://maskinenoter.dk/admin.html` (eller tryk **Brugere** øverst til højre på forsiden).

## Valgfrit: "Glemt adgangskode"

Knappen virker, men Supabase' indbyggede mail sender kun meget få mails. Skal den virke for alle, så sæt egen mail op under **Authentication > Emails > SMTP Settings**, fx med en mailkonto på maskinenoter.dk hos Simply (host `asmtp.simply.com`, port 587, brugernavn og kode fra din mailkonto). Indtil da kan du nulstille en kode for en bruger under **Authentication > Users**.

## Godt at vide

- Gratis-planen sætter projektet på pause efter 7 dage uden nogen aktivitet. Så længe folk bruger siden, sker det ikke. Er det sket, trykker du **Restore** i Supabase.
- Rå data ligger i **Table Editor** (`profiler` og `sidevisninger`). Du kan slette en bruger under **Authentication > Users**, så forsvinder profilen og visningerne også.
- Skal noterne selv flyttes til Supabase senere, kan de få deres egne tabeller ved siden af `profiler` og `sidevisninger` med samme slags regler (læs kun for indloggede).
