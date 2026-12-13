---
name: normaal-schrijven
description: Schrijf of herschrijf Nederlandse app- en reistekst zodat die klinkt als een vriend die het opschrijft, niet als een AI of een reisbureau. Gebruik bij elke nieuwe of aangepaste tekst in deze app (data.js via build_data.py, app.js, index.html, README) en als iemand vraagt om tekst "minder sloppy", "minder AI" of "normaal" te maken.
---

# Normaal schrijven

Gebaseerd op [stop-slop](https://github.com/hardikpandya/stop-slop) (MIT) en de Wikipedia-gids
[Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), vertaald naar Nederlands
en naar deze app: een reisplanner voor vier vrienden.

**Toon:** de reisnotities van iemand uit de groep. Feiten, tijden, prijzen, een tip. Af en toe droog grappig, nooit schreeuwerig.

## Niet doen

1. **Rijtjes van drie met hetzelfde woord.** "Tank vol, hart vol, laadbak vol." Niemand praat zo. Eén concreet ding is genoeg.
2. **"Niet X, maar Y" en "geen X, gewoon Y".** Zeg gewoon Y.
3. **Hypewoorden.** episch, magisch, iconisch, ultiem, legendarisch, adembenemend, onvergetelijk, absurd mooi,
   "peak America", "Instagram-goud", "filmset-gevoel", "stille kathedraal", "gegarandeerd". Beschrijf wat je ziet.
4. **dé / hét als nadruk.** "dé plek om te shoppen" → "handig om te shoppen".
5. **Retorische vraag + antwoord.** "Waarom? Waarom niet." "Wat dat is? …" Weg ermee.
6. **Knipoog-tussenzinnen.** "(echt)", "(ja, met …)", "O, wacht.", "… als wijnhuis". Eén keer mag, niet overal.
7. **Uitroeptekens als energie.** "Yeehaw!", "Snel weg!", "Thuis!", "Crew compleet!". Hoogstens één per scherm,
   en alleen in citaten of easter eggs.
8. **Slotzinnen die een poster willen zijn.** "Zo hoort het." "Hollandse grond, letterlijk." "De roze doos is je trofee."
   Stop na het laatste feit.
9. **Gedachtestreepjes (—).** Gebruik een punt of komma.
10. **Bevelende verplichting.** "is verplicht", "moet je gezien hebben", "Zet een wekker!" Gewoon zeggen wat handig is.
11. **Vage lof.** "misschien wel het mooiste", "pure jaren-50". Zeg wat er is: hoe hoog, hoe oud, hoe lang lopen.
12. **Engels voor de sier.** "Go West", "Tot de volgende keer, America", "is daar een ding". Gewoon Nederlands,
    behalve vaste namen (High Line, In-N-Out) en echte citaten uit films of liedjes.

## Wel doen

- Concreet: getal, tijd, prijs, afstand, naam. "2,23 m breed, de pick-up past als je de spiegels inklapt."
- Spreek de groep aan met "jullie" of "je", niet met "mensen" of "de reiziger".
- Korte en langere zinnen door elkaar, zonder trucjes.
- Waarschuwing? Zeg wat er gebeurt en wat je doet. "Auto-inbraak komt veel voor: laat niets in de auto liggen."
- Grapje? Alleen als het een feit is dat zelf grappig is (Stadsmotto 'Weed like to welcome you').
- Titels zeggen waar je bent of wat je doet: "Naar de kust", "Laatste dag in San Francisco", "Terug naar huis".

## Snelle check per tekst

Lees hardop. Zou een van de vier dit zo in de groepsapp zetten?

- [ ] Geen rijtje van drie met hetzelfde patroon
- [ ] Geen hypewoord uit de lijst hierboven
- [ ] Geen "Waarom? Waarom niet." of andere vraag die zichzelf beantwoordt
- [ ] Hoogstens één uitroepteken, en liever nul
- [ ] Geen afsluitende oneliner zonder informatie
- [ ] Geen —
- [ ] Iets concreets dat je niet kon raden

## Voorbeelden uit deze app

| Was | Wordt |
|---|---|
| Goeiemorgen y’all! Hier is Big Earl op 98.6. Laadbak vol, tank vol, hart vol. | Morgen y’all, Big Earl hier op 98.6. Tank gevuld? Dan gaan we. |
| Een compleet Beiers dorp in de Cascades. Bratwurst in Washington. Waarom? Waarom niet. | Een nagebouwd Beiers dorp in de Cascades, met bratwurst en een meiboom. Ooit een houthakkersdorp dat in de jaren 60 een thema zocht. |
| Honkbal met een hotdog: peak America. | Honkbal met een hotdog. Kaartjes vanaf ± $20. |
| Misschien wel het mooiste redwoodbos: een stille kathedraal. | Rustig redwoodbos met bomen van 90 meter, langs een rondje van een halve kilometer. |
| In Oregon betaal je geen sales tax: dé plek om te shoppen. | In Oregon betaal je geen sales tax. Handig voor grote aankopen. |

## Werkwijze in deze repo

- Teksten in `js/data.js` komen uit `build_data.py`. Pas daar de bron aan (of de `REWRITE`-lijst), niet `data.js` zelf.
- Daarna: `data.js` opnieuw bouwen, de CACHE-hash in `sw.js` bijwerken, tests draaien.
