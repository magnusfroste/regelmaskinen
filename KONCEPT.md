# Regelmaskinen – mönster och deras allmänna regel (matematik åk 7–9)

## Mål (en sak per app)
Barnet lär att **beskriva ett mönster med en allmän regel** (uttryck i n) och använda
regeln: känna igen regeln i ett ritat mönster, och räkna ut hur många det är på en
plats långt fram utan att rita hela kedjan.

## Målgrupp och årskurs
Åk 7–9 (kategorin 7–9), 13–15-åringar. Ämnet matematik, området Algebra (MA.7-9.2).

## Kärnmekanik (touch först)
Ett mönster ritas i kod (figur 1–4 som rutor/pinnar som växer) med Kotten bredvid.
Två tryck per uppgift, inget drag:
- **Nivå 1 – Vad är regeln?** Mönstret är ritat, tre regler ligger som brickor
  (`2n + 1`, `n + 3`, `2n − 1`). Barnet trycker på regeln som beskriver mönstret.
- **Nivå 2 – Hur många på plats 12?** Mönstret är ritat (figur 1–3), frågan gäller en
  plats 8–20 som inte syns; tre talbrickor. Metoden måste bli "använd regeln", inte
  "räkna dem som ritats".
- **Nivå 3 – Regeln ges, utfallet gäller.** Frågan ger uttrycket (`3n − 1`) och ber om
  platsen n (n kan vara stor, t.ex. 30–50); tre talbrickor. Nivån visar regelkortet i
  canvas i stället för figurer – ingen bild att räkna i, bara uttrycket.
Minsta tryckyta ≥ 76 px. Frågan skrivs ALLTID i DOM (tyst läge fungerar) och läses upp.

## 5-minuterssession
3 nivåer × 5 uppgifter = 15 stjärnor. Fel kostar ingen stjärna; efter två fel pulserar
rätt bricka. Ingen tid, inga liv. "Spela igen" på slutrutan.

## Belöning barnet kan berätta om
"Jag kunde räkna ut att plats 30 är 89 utan att rita någonting" – 15 stjärnor.

## Vad barnet lär
Att ett mönster har en regel som gäller **alla** platser (n), att regeln går att skriva
som ett uttryck, och att regeln gör det möjligt att räkna på platser som inte syns.

## Lgr22 (citerat ordagrant ur get_curriculum, MA.7-9.2.4)
"Mönster i talföljder och geometriska mönster samt hur de konstrueras, beskrivs och
uttrycks generellt."

## Tom cell (mätt på admin-ytan 2026-12-02)
Punkten **MA.7-9.2.4** finns i **0 av 186 katalograder** (admin `list_apps limit=200`).
Matte × 7–9 har 5 rader totalt; de täcker .1.3 (potenser), .2.3 (lösning av linjära
ekvationer), .5.3–.5.5 (procent/förändring) och .6.1 – algbrottet om mönster saknas helt.
Närmsta befintliga appar: Kotten och mönstret (MA.1-3.2.3, välj nästa bricka åk 1–3) och
Mönsterbanan (samma 1–3-punkt, färgmönster). Dessa slutar i "vad kommer härnäst" –
regeln som *uttryck* tränas ingen app på.

## Varför det funkar på iPad
Två stora knapptyper (bricka, tal) helt utan drag eller tangentbord, allt på en skärm,
mönstret ritas så att sambandet n → antal syns i samma ögonblick som svaret läses upp.
Kotten (familjens figur, samma färger) står i scenen och firar.

## Testplan (mätbara krav – läses före koden skrivs)
1. Spelbart med bara fingrar: alla svarsknappar ≥ 76 px på 1024×768, ≥ 44 px på 390×844
   (`getBoundingClientRect` på varje `button`).
2. 0 px scroll (scrollHeight − innerHeight och scrollWidth − innerWidth) i 1024×768,
   768×1024, 390×844, 1440×900 – startskärm OCH spel, efter att startoverlay stängts.
3. Svensk text med åäö, "du" inte "ni", siffror med decimalkomma där det är aktuellt;
   frågan och alla svar skrivs i DOM (appen funkar helt tyst).
4. `node verify.cjs` 0 fel mot **oberoende** omräkning (inte appens egen data):
   - varje uppgift: svaret = a·n + b räknat i verify, aldrig lika med startvärde,
     tre olika svarskort, rätt svar med bland dem, rätt svar står inte i frågan;
   - nivå 2: målplatsen *> 4* (ligger utanför de rita­ta figurerna) och inte går att
     avläsa direkt;
   - nivå 3: uttrycket utvärderas korrekt, för tillfället stämmer ALDRIG mot rutor som
     avläses från bilden (det är just det som tränas);
   - nivå 1: exakt en av tre regler ger rätt serie för n=1..4, fällorna ger inte samma;
   - rösttäckning: varje mening appen kan säga finns i `ljud/lines.js` och varje nyckel
     har en mp3-fil; `grep -c speechSynthesis` i public/ = 0.
5. Hela rundan (15 uppgifter) spelas med äkta touch (`Input.dispatchTouchEvent`) på
   driftsatt URL → "Alla nivåer är klara! … 15 stjärnor"; felvägen prövad (fel 1 =
   förklaring utan stjärnförlust, fel 2 = pulserande rätt bricka).
6. Kortbild: rå 1200×900-skärmdump av ett spelmoment (mönstret + frågan + de tre
   brickorna), inget pålagt, ingen startskärm.
7. Kottens hörn (80×80 top-left) tomt i start, spel och slutruta, i 1024×768 / 768×1024 /
   390×844.
8. mp3-bevis i webbläsaren: `performance.getEntriesByType('resource')` filtrerat på
   `\.mp3` ≥ 5 efter en uppgift – 200 på lines.js räcker inte.

## VALIDERING (andra agent, före bygge) – svar 2026-12-02
Körd med `hermes -z` (one-shot). Dom: **GO**.
- (a) Ja: 15 uppgifter × ~15–20 s ≈ 4–6 min, ingen tid, inga liv, ren touch.
- (b) Punkten träffas: L1 väljer det allmänna uttrycket ("uttrycks generellt"), L2
  extrapolerar från figur 1–3 till n=12 – där båda 1–3-apparna slutar.
- (c) Gissningsrisk: 3 brickor = 33 % blind träff. Åtgärd: **stjärna delas bara ut vid
  rätt på första försöket** (S.fel === 0), så stjärnraden mäter förståelse, inte
  uthållighet; hjälpta uppgifter ger noll stjärnor men rundan går vidare.
- (c) Entydighet: verify.cjs kontrollerar att de tre synliga figurerna har konstant steg
  (regeln blir entydig) och att inget svarsalternativ är "bara nästa i raden".
- Kvar att göra i testet: felvägen (fel 1 = metodtips, fel 2 = rätt svar + puls) prövas
  i webbläsaren, inte bara i verify.