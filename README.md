# 🛻 West Coast Roadtrip 2027 · Y'all Edition

De planner voor de roadtrip van **Joy, Coenraad, Laurens en Job**: (New York →) Seattle → de westkust → San Francisco, vanaf 22 april 2027.

👉 **Open de app: https://nice-desert-00cc5d203.5.azurestaticapps.net** (Azure, met Redneck AI)
of https://jobwentink.github.io/roadtrip-2027/ (GitHub Pages, zonder Redneck AI)

## Wat zit erin

Vijf tabbladen:

- 🗺️ **Plan**
  - **Vluchten**: heen (22 april) en terug (7 mei) liggen vast. Geef je ergens een dag bij, dan gaat er elders een dag af, en de route past zich vanzelf aan. Data aanpassen kan via het vluchtenblok of het menu.
  - **Route**: kies A t/m D en bepaal met + en − hoeveel dagen je in New York, Seattle, op de weg en in San Francisco bent. Minder rijdagen? Dan worden etappes samengevoegd. Meer? Dan krijg je rustdagen op de mooiste plekken. Wordt een dag te lang, dan stelt de app een route voor die beter past.
  - **Reisstijl**: *Rondreizen* (elke dag verder), *Uitvalsbasis* (een paar lange ritten en dan vaker twee nachten op één plek, met dagtochten) of *Snel naar SF* (via de I-5 in 1 tot 3 dagen, daarna meer dagen in San Francisco met dagtochten naar Napa, Point Reyes, Santa Cruz en Berkeley).
  - **Nachten per plek**: tik op een slaapplek en kies hoeveel nachten je daar blijft. De rest van de route schuift mee.
  - **Slapen**: de kaart (▶ speelt de hele route af) en een lijst met elke slaapplek. Tik op een plek voor Booking.com, Airbnb en Google Maps, met de data al ingevuld.
  - **Redneck Radar**: rodeo’s, dirt track-races, dune buggies en honky-tonks langs de route. De app ziet op welke dag je erlangs komt en of het dan ook open is. Wat je aanvinkt komt op de kaart en in de dagplanning.
  - **BBQ Radar**: 17 barbecuezaken in New York, Seattle, Oregon en Noord-Californië, met de dag waarop je erlangs komt.
  - **Exporteer**: route naar Google Maps, alles naar Google My Maps (.kml) en de dagen naar je agenda (.ics).
- 📅 **Dagen**: de dagplanning. Tik op een dag en swipe naar de volgende.
- 🚗 **Garage**: vijf huurauto’s, wat ze kosten voor jullie route en waar je ze ophaalt en inlevert.
- 📻 **Radio**: een zender per stop (Y’all FM, Radio Cascadia, Pacific Coast…). Tik op een nummer om het in Spotify te openen, of maak met één tik een playlist (zie hieronder).
- 💶 **Budget**: kosten per persoon, live doorgerekend, plus wat je wanneer moet regelen.

**Redneck AI**, de AI-assistent (knop rechtsonder, alleen op Azure): vraag in gewone taal wat je wilt, bijvoorbeeld *"twee nachten in Bend"*, *"in één ruk naar San Francisco"* of *"zet de BBQ op de lijst die op onze route ligt"*. Redneck AI (een GPT-model in Microsoft Foundry) past de planning aan, zoekt dingen op internet op, kijkt of een plek op jullie route ligt en op welke dag, zet plekken als eigen stop in de rit en bewaart planningen. Probeer *"ik wil naar de Tillamook Creamery, kan dat?"* of *"wat kunnen we doen bij Crater Lake, voeg de beste toe"*. Met *Terugdraaien* zet je alles terug zoals het was voor je vraag.

Onder **Bewaard** op de route-tab zet je een planning opzij en haal je hem later terug, zodat je een paar varianten naast elkaar kunt houden. Rechtsboven deel je je plan met de groep. In het menu (•••) staan de crew, de vluchten en de geheimen: er zitten er 16 verstopt.

## Spotify-playlists

Tikken op een nummer werkt altijd. Wil je in één keer een hele playlist laten maken, dan heeft Spotify een eigen ‘app’ nodig:

1. Ga naar [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard) → **Create app**.
2. Redirect URI: `https://jobwentink.github.io/roadtrip-2027/` (en eventueel je Azure-adres). Vink **Web API** aan.
3. Zet de **Client ID** in `js/config.js` (of plak hem in de app).
4. Zet bij **User Management** de Spotify-accounts van de crew (max. 5 zolang de app in Development-modus staat). De eigenaar van de Spotify-app heeft Premium nodig.

## Azure

De app staat op Azure Static Web Apps, met Redneck AI als Azure Function in `api/`. Instellen en bijwerken: zie [AZURE.md](AZURE.md).

## Op je telefoon

- **iPhone**: open de link in Safari → Deel → *Zet op beginscherm*
- **Android**: open de link in Chrome → menu (⋮) → *App installeren*

Daarna werkt alles ook zonder bereik.

## Goed om te weten

- Wat je kiest en afvinkt blijft op je eigen telefoon. Alleen als je Redneck AI iets vraagt, gaan je vraag en de planning naar de server en naar het AI-model in Azure.
- Prijzen, tijden en regels zijn indicaties van december 2026: check altijd de officiële sites.
- Rijtijden zijn pure rijtijd zonder stops of file, per dag nagerekend langs de stops uit het programma (OpenStreetMap-routes, geijkt op Google Maps). Reken met pauzes en fotostops op 1 à 2 uur extra per dag.
- De pagina staat niet in zoekmachines, maar iedereen met de link kan hem openen.

## Bestanden

- `index.html`: de pagina
- `css/app.css`: de vormgeving
- `js/data.js`: alle inhoud (routes, dagen, auto's, plekken, Redneck Radar, zenders, prijzen); hier pas je teksten aan
- `js/config.js`: de Spotify Client ID
- `js/app.js`: de logica
- `api/chat/`: Redneck AI (Azure Function), met een harde limiet van $2 per dag (`budget.js`). `api/chat/kb.json` maak je opnieuw met `node api/build-kb.js` als `js/data.js` verandert
- `staticwebapp.config.json` en `.github/workflows/azure-static-web-app.yml`: voor Azure
- `sw.js`: offline cache. Verhoog bij een update de versie (`CACHE`), dan krijgt iedereen de nieuwe versie
- `.claude/skills/normaal-schrijven/SKILL.md`: schrijfregels voor de teksten in de app (geen AI-taal, geen reisbureauzinnen). Claude Code gebruikt die vanzelf als je hier teksten laat aanpassen
- `fonts/anton.woff2`: het lettertype [Anton](https://fonts.google.com/specimen/Anton) (SIL Open Font License)

## Bijwerken

Upload de nieuwe bestanden in deze repository (Add file → Upload files) en commit. GitHub Pages zet de nieuwe versie binnen een paar minuten live.
