// Harde daglimiet voor Redneck AI. Per dag (Nederlandse tijd) staat in Azure Table Storage hoeveel er is uitgegeven.
// Voor elke aanroep reserveert de functie het duurst mogelijke bedrag; past dat niet meer binnen de limiet, dan
// gaat de aanroep niet door. Na afloop wordt de reservering vervangen door wat het echt kostte.
// Lukt het bijhouden niet (opslag onbereikbaar), dan gaat er niets door: liever geen antwoord dan over de limiet.
//
// Instellingen:
//   BUDGET_STORAGE    connection string van het opslagaccount
//   DAILY_LIMIT_USD   standaard 2
//   AI_PRICES         optioneel, JSON: {"gpt-6.2-sol":[2,10],...} = dollar per miljoen tokens in/uit
const { TableClient } = require('@azure/data-tables');

const LIMIT = Number(process.env.DAILY_LIMIT_USD || 2);
// Azure Global Standard, december 2026. Met 25% marge, zodat afronding en zoekresultaten nooit over de limiet duwen.
const PRICES = Object.assign({ 'gpt-6.2-sol': [2, 10], 'gpt-6.1-terra': [1, 5] }, JSON.parse(process.env.AI_PRICES || '{}'));
const MARGIN = 1.25, SEARCH = 0.0125, SEARCH_WORST = 0.1; // dollar per zoekopdracht; worst = incl. ruim gerekende zoekresultaten
const PK = 'usage';

let table = null;
function client() {
  if (!table) {
    if (!process.env.BUDGET_STORAGE) throw new Error('BUDGET_STORAGE ontbreekt');
    const cs = process.env.BUDGET_STORAGE; // http alleen voor de lokale emulator (Azurite)
    table = TableClient.fromConnectionString(cs, 'randaiusage', { allowInsecureConnection: /DefaultEndpointsProtocol=http;/.test(cs) });
  }
  return table;
}
let made = false;
async function ensure() { if (made) return; try { await client().createTable(); } catch (e) { if (e.statusCode !== 409) throw e; } made = true; }

function today() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' }).format(new Date()); }
function price(model) { return PRICES[model] || [10, 40]; } // onbekend model: duur rekenen

/** Het duurst mogelijke bedrag voor één aanroep. */
function worst(model, inputChars, maxOut, maxSearches) {
  const p = price(model), inTok = Math.ceil(inputChars / 2.5) + 6000; // + systeemprompt en tools, + zoekresultaten
  return ((inTok * p[0] + maxOut * p[1]) / 1e6) * MARGIN + maxSearches * SEARCH_WORST;
}
/** Wat een antwoord echt kostte. */
function actual(model, r) {
  const p = price(model), u = r.usage || {};
  const searches = (r.output || []).filter((o) => o.type === 'web_search_call').length;
  return (((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6) * MARGIN + searches * SEARCH;
}

/** Telt delta op bij de dag, alleen als het binnen de limiet blijft. force: altijd optellen (verrekenen van wat al gebruikt is). */
async function add(delta, force) {
  await ensure();
  const t = client(), day = today();
  for (let i = 0; i < 8; i++) {
    let ent = null;
    try { ent = await t.getEntity(PK, day); } catch (e) { if (e.statusCode !== 404) throw e; }
    const spent = ent ? Number(ent.spent) || 0 : 0, next = Math.max(0, spent + delta);
    if (delta > 0 && !force && next > LIMIT) return { ok: false, spent, limit: LIMIT };
    try {
      if (ent) await t.updateEntity({ partitionKey: PK, rowKey: day, spent: next, calls: (ent.calls || 0) + (delta > 0 && !force ? 1 : 0) }, 'Replace', { etag: ent.etag });
      else await t.createEntity({ partitionKey: PK, rowKey: day, spent: next, calls: 1 });
      return { ok: true, spent: next, limit: LIMIT };
    } catch (e) {
      if (e.statusCode === 412 || e.statusCode === 409) continue; // iemand anders was eerst: opnieuw lezen
      throw e;
    }
  }
  throw new Error('budget: te veel gelijktijdige aanroepen');
}

async function status() {
  await ensure();
  let ent = null;
  try { ent = await client().getEntity(PK, today()); } catch (e) { if (e.statusCode !== 404) throw e; }
  return { spent: ent ? Number(ent.spent) || 0 : 0, limit: LIMIT };
}

module.exports = { worst, actual, add, status, LIMIT };
