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

## Spotify en een nieuw adres

Gebruik je de Spotify-koppeling (tab Radio)? Zet dan in het Spotify-dashboard bij je app
het Azure-adres ook bij de **Redirect URIs**, precies zoals de app het toont (met `/` aan het eind).

## Instellingen

`staticwebapp.config.json` regelt de juiste bestandstypes (`.avif`, `.webmanifest`), caching en
houdt de pagina uit zoekmachines.
