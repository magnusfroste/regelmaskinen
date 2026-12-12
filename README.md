# Regelmaskinen – mönster och regler

Regelmaskinen – mönster och regler is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://regelmaskinen.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/regelmaskinen

> Hitta regeln som styr ett ritat mönster och räkna ut hur många rutor figuren har – även på platser som inte syns. Regeln skrivs som ett uttryck i n.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Hitta regeln som styr ett ritat mönster och räkna ut hur många rutor figuren har – även på platser som inte syns. Regeln skrivs som ett uttryck i n.

![Regelmaskinen – mönster och regler](kort.png)

**Spela:** https://regelmaskinen.skolappar.org · **På Skolappar:** [skolappar.org/app/regelmaskinen](https://www.skolappar.org/app/regelmaskinen) · öppen källkod (MIT)

## Om appen

Regelmaskinen tränar det som Lgr22 kallar att mönster "uttrycks generellt" (MA.7-9.2.4). Nivå 1 visar ett geometriskt mönster (figur 1–4 ritade som växande rutor) och eleven väljer vilken av tre regler – till exempel 2n + 1, n + 3 eller 2n − 1 – som gäller för alla figurerna. Nivå 2 visar figur 1–3 och frågar hur många rutor figur 12 har, så eleven måste använda regeln i stället för att räkna det som syns. Nivå 3 vänder på uppgiften: regeln är given (3n − 1) och eleven räknar ut vad som står på en plats långt fram, till exempel plats 30.

15 uppgifter i tre nivåer, 15 stjärnor. Stjärna delas bara ut när svaret är rätt på första försöket – hjälpta uppgifter ger noll stjärnor men rundan går vidare. Fel kostar inget: första felet ger ett metodtips, andra felet visar rätt svar med pulserande bricka. Ingen tid, inga liv.

Alla frågor står skrivna och läses dessutom upp med förinspelad röst (51 mp3-filer, ingen talsyntes), så appen fungerar både med och utan ljud. Mönstret ritas i kod – inga bildfiler, inga externa resurser, inga konton, ingen reklam, inga länkar ut.

## Läroplanen

Regelmaskinen följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 7–9 – Algebra:** Mönster i talföljder och geometriska mönster samt hur de konstrueras, beskrivs och uttrycks generellt. (MA.7-9.2.4)

## Om Skolappar

Regelmaskinen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Regelmaskinen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
