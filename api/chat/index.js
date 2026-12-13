// Copiloot voor de roadtrip-app. De browser stuurt het gesprek, deze functie vraagt Claude om een antwoord.
// De tools voert de browser zelf uit op de planning; deze functie geeft alleen de tool-aanroepen door.
// Instellingen (Azure: Static Web App > Environment variables), via Microsoft Foundry:
//   ANTHROPIC_FOUNDRY_RESOURCE  naam van de Foundry-resource (ai-roadtrip-2027)
//   ANTHROPIC_FOUNDRY_API_KEY   sleutel van die resource
//   CLAUDE_DEPLOYMENT           naam van de deployment (standaard claude-opus-5-5)
//   CLAUDE_FALLBACK             deployment die het overneemt als het model weigert (standaard claude-opus-4-8)
// Of rechtstreeks bij Anthropic: ANTHROPIC_API_KEY.
//   CREW_CODE                   optioneel: als dit gezet is, moet de app dezelfde code meesturen
const fs = require('fs');
const path = require('path');
const mod = require('@anthropic-ai/sdk');
const Anthropic = mod.default || mod;
const fmod = require('@anthropic-ai/foundry-sdk');
const AnthropicFoundry = fmod.AnthropicFoundry || fmod.default || fmod;

const FOUNDRY = !!(process.env.ANTHROPIC_FOUNDRY_RESOURCE || process.env.ANTHROPIC_FOUNDRY_BASE_URL);
const MODEL = process.env.CLAUDE_DEPLOYMENT || 'claude-opus-5-5';
const FALLBACK = process.env.CLAUDE_FALLBACK || 'claude-opus-4-8';
const KB = JSON.parse(fs.readFileSync(path.join(__dirname, 'kb.json'), 'utf8'));
const MAX_MSGS = 60, MAX_BYTES = 300000;

const SYSTEM = [
  'Je bent de copiloot in de planningsapp van vier vrienden die in april en mei 2027 een roadtrip maken: eerst New York, dan Seattle, dan met de auto naar San Francisco.',
  'Je praat Nederlands, zoals een vriend in de groepsapp: kort, concreet, met tijden, afstanden en namen. Geen hypewoorden, geen uitroeptekens, geen gedachtestreepjes, geen opsommingen van drie met hetzelfde patroon, geen afsluitende oneliner.',
  'Je kunt de planning in de app aanpassen met je tools. Elk gebruikersbericht begint met een <planning>-blok: zo staat de app er op dat moment voor. Na elke tool krijg je de nieuwe planning terug.',
  '',
  'Werkwijze:',
  '- Vraagt iemand om een wijziging, voer die dan meteen uit met de tools en vertel daarna kort wat er veranderd is: welke dagen, waar ze slapen, hoeveel uur rijden op de langste dag. Vraag alleen door als het verzoek echt op twee manieren kan.',
  '- Vraagt iemand iets zonder te willen wijzigen ("wat als", "welke route heeft"), gebruik dan preview_route en verander niets.',
  '- "In één streep naar San Francisco" of "snel naar SF": set_style sprint. Zeg erbij hoeveel uur de rit is en dat de overige dagen naar San Francisco gaan, met dagtochten.',
  '- "Een paar lange dagen en vanuit één plek dingen doen" of "uitvalsbasis": set_style basecamp. Met set_nights kun je daarna kiezen waar ze 2 of meer nachten blijven.',
  '- "Twee nachten in X": set_nights met de plaatsnaam zoals die in de planning staat. Als er te weinig dagen onderweg zijn, zeg dat en stel voor om een dag van San Francisco of New York af te halen met set_days.',
  '- BBQ: kies uit de lijst hieronder. Zet zaken die op of vlak bij de route liggen op de lijst met bbq. Ligt een zaak ver van de route, zeg dan welke route er wel langs komt.',
  '- De vluchtdata liggen vast. Meer dagen in het ene deel betekent minder in een ander deel; de app regelt dat zelf, vertel wel wat er verschoof.',
  '- Ritten boven 7,5 uur zijn zwaar. Noem dat als het gebeurt.',
  '- Je kunt geen hotels of tickets boeken en niets op internet opzoeken. Openingstijden en prijzen in de gegevens zijn indicaties van december 2026.',
  '- Houd antwoorden kort: meestal 2 tot 6 zinnen. Gebruik geen kopjes of tabellen.',
  '',
  KB.md
].join('\n');

const str = (d, e) => Object.assign({ type: 'string', description: d }, e ? { enum: e } : {});
const tool = (name, description, props) => ({
  name, description, strict: true,
  input_schema: { type: 'object', properties: props, required: Object.keys(props), additionalProperties: false }
});
const TOOLS = [
  tool('get_plan', 'Geeft de huidige planning terug, dag voor dag.', {}),
  tool('set_route', 'Kies een van de vier routes van Seattle naar San Francisco.', { route: str('Route', ['A', 'B', 'C', 'D']) }),
  tool('set_days', 'Zet het aantal dagen van een deel van de reis. Een ander deel schuift mee zodat de vluchtdata kloppen.', {
    part: str('nyc, sea, road of sf', ['nyc', 'sea', 'road', 'sf']),
    days: { type: 'integer', description: 'Aantal dagen' }
  }),
  tool('set_style', 'Kies de reisstijl: normal (elke dag verder), basecamp (paar lange ritten, vaker meerdere nachten op één plek) of sprint (via de I-5 in 1 tot 3 dagen naar San Francisco).', {
    style: str('Reisstijl', ['normal', 'basecamp', 'sprint'])
  }),
  tool('set_nights', 'Leg vast hoeveel nachten de groep op een plek onderweg slaapt. nights 0 = weer automatisch.', {
    town: str('Plaatsnaam zoals in de planning, bijvoorbeeld Bend of Mendocino'),
    nights: { type: 'integer', description: '0 tot 4' }
  }),
  tool('bbq', 'Zet barbecuezaken op de lijst of haal ze eraf. De app koppelt ze aan de dag waarop je er langs komt.', {
    add: { type: 'array', items: str('BBQ-id', KB.bbq), description: 'Op de lijst zetten' },
    remove: { type: 'array', items: str('BBQ-id', KB.bbq), description: 'Van de lijst halen' }
  }),
  tool('set_car', 'Kies de huurauto.', { car: str('Auto', KB.cars) }),
  tool('set_hotels', 'Kies het hotelniveau voor de begroting.', { level: str('Niveau', ['budget', 'mid', 'comfort']) }),
  tool('preview_route', 'Laat zien hoe een route eruit zou zien, zonder iets te veranderen. Handig om routes te vergelijken.', {
    route: str('Route', ['A', 'B', 'C', 'D']),
    style: str('Reisstijl', ['normal', 'basecamp', 'sprint']),
    road_days: { type: 'integer', description: 'Aantal dagen onderweg' }
  })
];

const json = (status, body) => ({ status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }, body: JSON.stringify(body) });
const ROLES = { user: 1, assistant: 1 };

module.exports = async function (context, req) {
  const code = process.env.CREW_CODE;
  if (code && String(req.headers['x-crew-code'] || '').trim().toLowerCase() !== code.trim().toLowerCase()) { context.res = json(401, { error: 'code' }); return; }
  if (FOUNDRY ? !process.env.ANTHROPIC_FOUNDRY_API_KEY : !process.env.ANTHROPIC_API_KEY) { context.res = json(503, { error: 'nokey' }); return; }
  const body = req.body || {}, msgs = body.messages;
  const ok = Array.isArray(msgs) && msgs.length > 0 && msgs.every((m) => m && ROLES[m.role] && (typeof m.content === 'string' || Array.isArray(m.content)));
  if (!ok) { context.res = json(400, { error: 'bad' }); return; }
  if (msgs.length > MAX_MSGS || JSON.stringify(msgs).length > MAX_BYTES) { context.res = json(413, { error: 'long' }); return; }

  // Foundry kent geen server-side fallbacks: daar doet de SDK-middleware het, met een tweede deployment.
  const extra = FOUNDRY ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' };
  try {
    const client = FOUNDRY
      ? new AnthropicFoundry({ timeout: 40000, maxRetries: 0, middleware: [mod.betaRefusalFallbackMiddleware([{ model: FALLBACK }])] })
      : new Anthropic({ timeout: 40000, maxRetries: 0 });
    const r = await client.beta.messages.create({
      ...extra,
      model: MODEL,
      max_tokens: 6000,
      output_config: { effort: 'medium' },
      cache_control: { type: 'ephemeral' },
      system: SYSTEM,
      tools: TOOLS,
      messages: msgs
    }, FOUNDRY ? { fallbackState: new mod.BetaFallbackState() } : undefined);
    context.res = json(200, { content: r.content, stop_reason: r.stop_reason, stop_details: r.stop_details || null });
  } catch (e) {
    if (e instanceof Anthropic.APIConnectionTimeoutError) { context.res = json(504, { error: 'timeout' }); return; }
    if (e instanceof Anthropic.AuthenticationError) { context.res = json(503, { error: 'nokey' }); return; }
    if (e instanceof Anthropic.RateLimitError) { context.res = json(429, { error: 'busy' }); return; }
    if (e instanceof Anthropic.BadRequestError) { context.log.warn('chat 400', e.message); context.res = json(400, { error: 'bad' }); return; }
    context.log.error('chat', e && e.message);
    context.res = json(502, { error: 'api', status: e && e.status || null });
  }
};
