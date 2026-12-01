# Enough

Fakta om klimatet och vårt gemensamma hushåll, på svenska, med källor till allt.

## Kom igång

Du behöver [Node.js](https://nodejs.org) version 22 eller senare.

```sh
npm install      # installera beroenden
npm run dev      # starta en lokal förhandsvisning på http://localhost:4321
npm run build    # bygg den färdiga sajten till mappen dist/
```

## Var finns vad?

| Vad | Var |
| --- | --- |
| Sidornas text | `src/pages/` (`.mdx`-filer är vanlig text med några komponenter) |
| Menyn och sajtkartan | `src/data/nav.ts` |
| Alla källor och deras nivåer | `src/data/kallor.ts` |
| Data till diagram | `src/data/*.json` |
| Färger, typsnitt och storlekar | `src/styles/global.css` |
| Återanvändbara delar | `src/components/` |

## Komponenter

- `<Kalla id="..." />`: källetikett med nivå (1 officiell statistik, 2 oberoende expertorgan, 3 ideell granskning, 4 företagets egna uppgifter). Källan måste finnas i `kallor.ts`.
- `<SaMycket berakning="...">...</SaMycket>`: den gula "Så mycket är det"-bubblan. Beräkningen ska alltid anges.
- `<Sten tal="..." enhet="..." ton="gran|sjo|lav|ronn" form={1|2|3}>...</Sten>`: en stor siffra i en stenform.
- `<Stapeldiagram data={...} />`: liggande staplar från en JSON-fil.
- `<Matare ... />`: hur långt det är kvar till ett mål.

## Regler

Innehållet följer sajtens metod: varje siffra har en källa, osäkerhet visas öppet, och jämförelser bygger bara på källbelagda siffror. Se sidan Metod (`src/pages/om/metod.mdx`).
