# Migrationer

Ændringer til databasen, der kommer efter `supabase/schema.sql`. Kør dem i dato-rækkefølge i Supabase: **SQL Editor > New query > indsæt hele filen > Run**. Alle filer kan køres igen uden at noget går tabt.

| Fil | Hvad den gør |
| --- | --- |
| `2026-11-30-faellesskab.sql` | Kommentarer under emnerne, forslag til noter og rettelser, nyheder. Kun admin kan godkende forslag, slette andres kommentarer og skrive nyheder. |
| `2026-12-05-maskinmester-botten.sql` | Maskinmester-botten: dagligt loft og forbrugslog. Se `bot/GUIDE.md` for hele opsætningen. |

## Fællesskab (2026-11-30-faellesskab.sql)

- **Kommentarer**: nederst på alle sider under `noter/` står "Spørgsmål og kommentarer". Alle indloggede kan læse, skrive og svare. Man kan slette sine egne. Navn og "Forfatter"-mærket sættes af databasen, så ingen kan udgive sig for at være dig.
- **Forslag**: `foreslaa.html`. En studerende vælger rettelse eller ny note, skriver en beskrivelse og evt. et link til filer. Brugeren ser kun sine egne forslag og dit svar.
- **Nyheder**: en lille boks nederst til venstre på alle sider. Hver bruger ser den nyeste nyhed, de ikke har lukket.
- **Admin**: `admin-faelles.html` (linket "Fællesskab" ved siden af "Brugere" på forsiden og på admin.html). Godkend/afvis forslag med et svar, kopier forslaget til Kalle, lav en nyhed ud fra det, slet kommentarer, skriv og skjul nyheder.

Koden ligger i `faelles/faelles.js`, som `auth/vagt.js` henter efter login. En side kan slå det fra med `data-faelles="nej"` på vagt.js-tagget. Er migrationen ikke kørt, vises intet af det.
