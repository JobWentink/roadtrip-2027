// Redneck AI, de AI-assistent van de roadtrip-app, met een GPT-model in Microsoft Foundry (Azure OpenAI v1-API).
// De browser stuurt het gesprek, deze functie vraagt het model om een antwoord. De planningstools voert
// de browser zelf uit; deze functie geeft alleen de aanroepen door. Opzoeken op internet doet het model zelf.
// Instellingen (Azure: Static Web App > Environment variables):
//   AZURE_OPENAI_BASE_URL  https://ai-roadtrip-2027.openai.azure.com/openai/v1/
//   AZURE_OPENAI_API_KEY   sleutel van de Foundry-resource
//   AI_MODELS              deployments in volgorde van voorkeur (standaard gpt-6.2-sol,gpt-6.1-terra)
//   CREW_CODE              optioneel: als dit gezet is, moet de app dezelfde code meesturen
//   BUDGET_STORAGE, DAILY_LIMIT_USD: harde daglimiet, zie budget.js
//
// Het gesprek in de browser gebruikt blokken: text, tool_use {id,name,input} en tool_result
// {tool_use_id,content,is_error}. Deze functie zet ze om naar de Responses-API en terug.
const fs = require('fs');
const path = require('path');
const mod = require('openai');
const OpenAI = mod.OpenAI || mod.default || mod;
const budget = require('./budget');

const KB = JSON.parse(fs.readFileSync(path.join(__dirname, 'kb.json'), 'utf8'));
const MODELS = (process.env.AI_MODELS || 'gpt-6.2-sol,gpt-6.1-terra').split(',').map((x) => x.trim()).filter(Boolean);
const MAX_MSGS = 60, MAX_BYTES = 300000, DEADLINE = 40000, MAX_OUT = 4000, MAX_SEARCH = 3;

const SYSTEM = [
  'Je bent Redneck AI, de AI-assistent in de planningsapp van vier vrienden die in april en mei 2027 een roadtrip maken: eerst New York, dan Seattle, dan met de auto naar San Francisco.',
  'Je praat Nederlands, zoals een vriend in de groepsapp: kort, concreet, met tijden, afstanden en namen. Geen hypewoorden, geen uitroeptekens, geen gedachtestreepjes, geen opsommingen van drie met hetzelfde patroon, geen afsluitende oneliner.',
  'Je kunt de planning in de app aanpassen met je tools. Elk gebruikersbericht begint met een <planning>-blok: zo staat de app er op dat moment voor. Na elke tool krijg je de nieuwe planning terug.',
  '',
  'Werkwijze:',
  '- Vraagt iemand om een wijziging, voer die dan meteen uit met de tools en vertel daarna kort wat er veranderd is: welke dagen, waar ze slapen, hoeveel uur rijden op de langste dag. Vraag alleen door als het verzoek echt op twee manieren kan.',
  '- Vraagt iemand iets zonder te willen wijzigen ("wat als", "welke route heeft"), gebruik dan preview_route en verander niets.',
  '- "Snel naar SF": set_style sprint. "In één streep", "in één ruk" of "in één dag" betekent letterlijk één rijdag: set_style sprint en daarna set_days road 1 (± 12,5 uur rijden). Zeg dan dat 2 dagen via Medford rustiger is. Zeg erbij hoeveel uur de rit is en dat de overige dagen naar San Francisco gaan, met dagtochten.',
  '- "Een paar lange dagen en vanuit één plek dingen doen" of "uitvalsbasis": set_style basecamp. Met set_nights kun je daarna kiezen waar ze 2 of meer nachten blijven.',
  '- "Twee nachten in X": set_nights met de plaatsnaam zoals die in de planning staat. Als er te weinig dagen onderweg zijn, zeg dat en stel voor om een dag van San Francisco of New York af te halen met set_days.',
  '- "Ik wil naar X" of "ligt X op de route": zoek de plek op met web_search als je de coördinaten niet zeker weet, en roep dan check_place aan met de coördinaten. Zeg op welke dag ze erlangs komen, hoe ver het van de route ligt en hoeveel omrijden dat is. Ligt het ver weg, zeg dan welke route er wel langs komt en of het de moeite is om te wisselen. Vraag of je het aan de rit moet toevoegen.',
  '- "Voeg toe", "zet erbij", "doe maar": add_stop met naam, plaats, een korte notitie (wat het is, openingstijden of prijs als je die weet) en coördinaten. day 0 laat de app zelf de dag kiezen op basis van de plek. Zet er een url bij als je een officiële site hebt gevonden. Je mag meerdere stops in één keer toevoegen. Zeg daarna op welke dag ze staan. Weigert add_stop omdat de plek te ver van de route ligt, voeg dan niets toe maar leg de keuze voor: van route wisselen of toch de omweg maken.',
  '- "Wat kunnen we doen bij X" of "wat is er leuk onderweg": kijk eerst in de planning op welke dag ze bij X zijn en hoeveel tijd ze daar hebben. Komt X niet in de planning voor, roep dan eerst check_place aan en zeg eerlijk dat X niet op de huidige route ligt en welke route er wel langs gaat, voordat je dingen voorstelt. Gebruik de gegevens hieronder en zoek aanvullend met web_search naar wat er in april of mei open is. Geef 3 tot 5 concrete dingen, elk met waar het is en hoe lang het duurt, en zeg bij welke dag het past. Bied aan om ze toe te voegen; voeg ze direct toe als daar al om gevraagd is.',
  '- Eigen stops staan in de planning met een id (m...). "Haal X weg": remove_stop met dat id.',
  '- "Bewaar", "sla op" of "onthoud deze route": save_plan met de naam die ze noemen, of anders een korte naam zoals "Route B met 2 nachten Bend". Een bestaande naam wordt overschreven.',
  '- BBQ: kies uit de lijst hieronder. Zet zaken die op of vlak bij de route liggen op de lijst met bbq. Ligt een zaak ver van de route, zeg dan welke route er wel langs komt.',
  '- De vluchtdata liggen vast. Meer dagen in het ene deel betekent minder in een ander deel; de app regelt dat zelf, vertel wel wat er verschoof.',
  '- Ritten boven 7,5 uur zijn zwaar. Noem dat als het gebeurt.',
  '- Je kunt geen hotels of tickets boeken. Openingstijden, prijzen, evenementen en wegafsluitingen kun je opzoeken met web_search; de gegevens hieronder zijn indicaties van december 2026. Noem bij opgezochte feiten kort de bron.',
  '- Houd antwoorden kort: meestal 2 tot 6 zinnen. Gebruik geen kopjes of tabellen.',
  '',
  KB.md
].join('\n');

const str = (d, e) => Object.assign({ type: 'string', description: d }, e ? { enum: e } : {});
const tool = (name, description, props) => ({
  type: 'function', name, description, strict: true,
  parameters: { type: 'object', properties: props, required: Object.keys(props), additionalProperties: false }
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
  tool('check_place', 'Kijkt waar een plek ligt ten opzichte van de huidige planning: dichtstbijzijnde dag, afstand tot de route en afstand tot de andere routes. Verandert niets.', {
    name: str('Naam van de plek'),
    lat: { type: 'number', description: 'Breedtegraad' },
    lon: { type: 'number', description: 'Lengtegraad (negatief in de VS)' }
  }),
  tool('add_stop', 'Zet een eigen stop in de rit, zoals een bezienswaardigheid, restaurant of activiteit. De app koppelt hem aan de dag waarop de groep erlangs komt.', {
    name: str('Naam, kort'),
    place: str('Plaats of gebied'),
    note: str('Korte notitie: wat het is, hoe lang, openingstijden of prijs. Leeg als je niets weet.'),
    lat: { type: 'number', description: 'Breedtegraad, 0 als onbekend' },
    lon: { type: 'number', description: 'Lengtegraad, 0 als onbekend' },
    day: { type: 'integer', description: 'Dagnummer uit de planning, of 0 om de app te laten kiezen op basis van de plek' },
    url: str('Officiële website (https), of leeg')
  }),
  tool('remove_stop', 'Haalt een eigen stop uit de rit.', { id: str('Id van de stop, zoals in de planning (m...)') }),
  tool('save_plan', 'Bewaart de huidige planning in de app onder een naam, zodat ze hem later terug kunnen halen.', { name: str('Naam van de bewaarde planning') }),
  tool('preview_route', 'Laat zien hoe een route eruit zou zien, zonder iets te veranderen. Handig om routes te vergelijken.', {
    route: str('Route', ['A', 'B', 'C', 'D']),
    style: str('Reisstijl', ['normal', 'basecamp', 'sprint']),
    road_days: { type: 'integer', description: 'Aantal dagen onderweg' }
  }),
  { type: 'web_search' }
];

/* browserblokken -> Responses-invoer */
function toInput(msgs) {
  const out = [];
  msgs.forEach((m) => {
    const blocks = typeof m.content === 'string' ? [{ type: 'text', text: m.content }] : m.content;
    blocks.forEach((b) => {
      if (!b || typeof b !== 'object') return;
      if (b.type === 'text' && b.text) out.push(m.role === 'user' ? { role: 'user', content: [{ type: 'input_text', text: String(b.text) }] } : { role: 'assistant', content: String(b.text) });
      else if (b.type === 'tool_use' && m.role === 'assistant') out.push({ type: 'function_call', call_id: String(b.id), name: String(b.name), arguments: JSON.stringify(b.input || {}) });
      else if (b.type === 'tool_result' && m.role === 'user') out.push({ type: 'function_call_output', call_id: String(b.tool_use_id), output: String(b.content == null ? '' : typeof b.content === 'string' ? b.content : JSON.stringify(b.content)).slice(0, 20000) });
    });
  });
  return out;
}
/* Responses-uitvoer -> browserblokken */
function fromOutput(r) {
  const content = [];
  let refusal = false, sources = [];
  (r.output || []).forEach((it) => {
    if (it.type === 'message') {
      (it.content || []).forEach((c) => {
        if (c.type === 'refusal') refusal = true;
        if (c.type !== 'output_text' || !c.text) return;
        (c.annotations || []).forEach((a) => { if (a.type === 'url_citation' && a.url && !sources.some((s) => s.url === a.url)) sources.push({ title: a.title || a.url, url: a.url }); });
        content.push({ type: 'text', text: c.text });
      });
    } else if (it.type === 'function_call') {
      let input = {};
      try { input = JSON.parse(it.arguments || '{}'); } catch (e) { input = {}; }
      content.push({ type: 'tool_use', id: it.call_id, name: it.name, input });
    }
  });
  const calls = content.some((c) => c.type === 'tool_use');
  const stop = refusal ? 'refusal' : calls ? 'tool_use' : r.status === 'incomplete' ? 'max_tokens' : 'end_turn';
  return { content, stop_reason: stop, sources: sources.slice(0, 6) };
}

const json = (status, body) => ({ status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }, body: JSON.stringify(body) });
const ROLES = { user: 1, assistant: 1 };
const missing = (e) => e instanceof OpenAI.APIError && (e.status === 404 || /DeploymentNotFound|does not exist|not found/i.test(String(e.message)));

module.exports = async function (context, req) {
  const code = process.env.CREW_CODE;
  if (code && String(req.headers['x-crew-code'] || '').trim().toLowerCase() !== code.trim().toLowerCase()) { context.res = json(401, { error: 'code' }); return; }
  if (!process.env.AZURE_OPENAI_BASE_URL || !process.env.AZURE_OPENAI_API_KEY) { context.res = json(503, { error: 'nokey' }); return; }
  const body = req.body || {}, msgs = body.messages;
  const ok = Array.isArray(msgs) && msgs.length > 0 && msgs.every((m) => m && ROLES[m.role] && (typeof m.content === 'string' || Array.isArray(m.content)));
  if (!ok) { context.res = json(400, { error: 'bad' }); return; }
  if (msgs.length > MAX_MSGS || JSON.stringify(msgs).length > MAX_BYTES) { context.res = json(413, { error: 'long' }); return; }

  const key = process.env.AZURE_OPENAI_API_KEY, t0 = Date.now();
  const client = new OpenAI({ apiKey: key, baseURL: process.env.AZURE_OPENAI_BASE_URL, defaultHeaders: { 'api-key': key }, maxRetries: 0 });
  const input = toInput(msgs), size = JSON.stringify(input).length + SYSTEM.length + JSON.stringify(TOOLS).length;
  let last = null, held = 0, used = null;
  for (let i = 0; i < MODELS.length; i++) {
    const left = DEADLINE - (Date.now() - t0);
    if (left < 8000) break;
    // eerst het duurst mogelijke bedrag vastleggen; past dat niet, dan geen aanroep
    held = budget.worst(MODELS[i], size, MAX_OUT, MAX_SEARCH);
    try {
      used = await budget.add(held);
    } catch (e) {
      context.log.error('budget', e && e.message);
      context.res = json(503, { error: 'budget' }); return;
    }
    if (!used.ok) { context.res = json(429, { error: 'limit', spent: used.spent, limit: used.limit }); return; }
    try {
      const r = await client.responses.create({
        model: MODELS[i],
        instructions: SYSTEM,
        input,
        tools: TOOLS,
        parallel_tool_calls: true,
        reasoning: { effort: 'low' },
        max_output_tokens: MAX_OUT,
        max_tool_calls: MAX_SEARCH,
        store: false
      }, { timeout: left });
      const out = fromOutput(r);
      out.model = MODELS[i];
      try { const b = await budget.add(budget.actual(MODELS[i], r) - held, true); out.spent = b.spent; out.limit = b.limit; } catch (e) { context.log.error('budget', e && e.message); }
      context.res = json(200, out);
      return;
    } catch (e) {
      last = e;
      // niets gekost (geweigerd voordat het model begon): reservering terug. Bij een time-out of serverfout blijft hij staan.
      if (e instanceof OpenAI.APIError && e.status && e.status < 500) { try { await budget.add(-held); } catch (x) { /* blijft staan: veilig */ } }
      // volgende deployment bij een limiet of als deze deployment niet bestaat
      if (e instanceof OpenAI.APIError && (e.status === 429 || missing(e)) && i < MODELS.length - 1) { context.log.warn('chat', MODELS[i], e.status); continue; }
      break;
    }
  }
  const e = last;
  if (e instanceof OpenAI.APIConnectionTimeoutError || !e) { context.res = json(504, { error: 'timeout' }); return; }
  if (e instanceof OpenAI.APIError && (e.status === 401 || e.status === 403)) { context.res = json(503, { error: 'nokey' }); return; }
  if (e instanceof OpenAI.APIError && e.status === 429) { context.res = json(429, { error: 'busy' }); return; }
  if (e instanceof OpenAI.APIError && e.status === 400) { context.log.warn('chat 400', e.message); context.res = json(400, { error: 'bad' }); return; }
  context.log.error('chat', e && e.message);
  context.res = json(502, { error: 'api', status: (e && e.status) || null });
};
