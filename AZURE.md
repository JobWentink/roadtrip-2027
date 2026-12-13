# De app op Azure zetten

De app is een statische website (HTML, CSS en JavaScript, geen server). Hij staat al gratis op
**GitHub Pages**: https://jobwentink.github.io/roadtrip-2027/. Die link kun je nu al met vrienden delen.

Wil je hem (ook) op Azure, bijvoorbeeld voor een eigen domeinnaam? Gebruik dan **Azure Static Web Apps**
(het gratis *Free*-plan is ruim genoeg).

## Eenmalig instellen (± 10 minuten)

1. Ga naar [portal.azure.com](https://portal.azure.com) → **Create a resource** → zoek **Static Web App** → **Create**.
2. Vul in:
   - *Resource group*: nieuw, bijvoorbeeld `roadtrip-2027`
   - *Name*: `roadtrip-2027`
   - *Plan type*: **Free**
   - *Region*: West Europe
   - *Deployment source*: **Other** (de workflow staat al in deze repository)
3. **Review + create** → **Create**. Open daarna de resource.
4. Kies **Manage deployment token** en kopieer het token.
5. In GitHub: deze repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**
   - Name: `AZURE_STATIC_WEB_APPS_API_TOKEN`
   - Secret: het token uit stap 4
6. Ga naar **Actions** → *Azure Static Web App* → **Run workflow**. Na een paar minuten staat de app live op
   het adres dat Azure toont bij **URL** (iets als `https://….azurestaticapps.net`).

Daarna gaat elke wijziging op `main` vanzelf naar Azure én naar GitHub Pages.

> Kies je in stap 2 toch voor *Deployment source: GitHub*, dan maakt Azure zelf een tweede workflow aan.
> Verwijder dan `.github/workflows/azure-static-web-app.yml`, anders wordt er dubbel gedeployd.

## Redneck AI, de AI-assistent

Redneck AI is een Azure Function (`api/chat`) die een GPT-model aanroept in **Microsoft Foundry**, net als
de andere apps in dit Azure-abonnement. Het model kan de planning aanpassen (de tools draaien in de browser)
en zelf dingen opzoeken op internet (`web_search`). Onderdelen in resourcegroep `rg-roadtrip-2027`:

- Foundry-resource `ai-roadtrip-2027` (Sweden Central)
- deployment `gpt-6.2-sol` (hoofdmodel) en `gpt-6.1-terra` (reserve bij een limiet)

Instellingen in de Static Web App → **Settings** → **Environment variables**:

| Naam | Waarde |
|---|---|
| `AZURE_OPENAI_BASE_URL` | `https://ai-roadtrip-2027.openai.azure.com/openai/v1/` |
| `AZURE_OPENAI_API_KEY` | *Key 1* van de Foundry-resource (Resource Management → Keys and Endpoint) |
| `AI_MODELS` | optioneel: deployments in volgorde van voorkeur, standaard `gpt-6.2-sol,gpt-6.1-terra` |
| `CREW_CODE` | een code die je met de crew deelt; de app vraagt erom bij de eerste vraag |

Een Static Web App-functie mag maximaal 45 seconden over een antwoord doen. Lukt dat niet, dan zegt de
Redneck AI dat het te lang duurde.

### Harde limiet: $2 per dag

Een budget in Azure Cost Management stuurt alleen een mail; het stopt niets. Daarom houdt de functie zelf bij
wat Redneck AI per dag (Nederlandse tijd) kost, in Table Storage (`stroadtrip279690`, tabel `randaiusage`).
Voor elke aanroep reserveert hij het duurst mogelijke bedrag (maximale uitvoer, 3 zoekopdrachten, 25% marge).
Past dat niet meer binnen de limiet, dan gaat er niets naar het model en zegt Redneck AI dat het budget op is.
Na het antwoord wordt de reservering vervangen door wat het echt kostte. Is de opslag onbereikbaar, dan
weigert hij ook: liever geen antwoord dan over de limiet.

| Naam | Waarde |
|---|---|
| `BUDGET_STORAGE` | connection string van `stroadtrip279690` |
| `DAILY_LIMIT_USD` | standaard `2` |
| `AI_PRICES` | optioneel, JSON met dollar per miljoen tokens in/uit, bv. `{"gpt-6.2-sol":[2,10]}` |

Prijzen in de code (december 2026, Global Standard): gpt-6.2-sol $2 / $10, gpt-6.1-terra $1 / $5 per miljoen
tokens, zoekopdracht ± $0,01. Veranderen de prijzen, zet dan `AI_PRICES`.

Verandert `js/data.js`, draai dan `node api/build-kb.js` zodat Redneck AI dezelfde gegevens kent.

## Spotify en een nieuw adres

Gebruik je de Spotify-koppeling (tab Radio)? Zet dan in het Spotify-dashboard bij je app
het Azure-adres ook bij de **Redirect URIs**, precies zoals de app het toont (met `/` aan het eind).

## Instellingen

`staticwebapp.config.json` regelt de juiste bestandstypes (`.avif`, `.webmanifest`), caching en
houdt de pagina uit zoekmachines.
