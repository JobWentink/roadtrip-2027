// Maakt chat/kb.json: de reisgegevens die de copiloot kent. Draai na elke wijziging in js/data.js:
//   node api/build-kb.js
const fs = require('fs'), path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'js', 'data.js'));
const R = window.RT, L = [];
const h = (x) => (Math.round(x * 4) / 4) + 'u';
L.push('# Reisgegevens');
L.push('Crew: ' + R.crew.map((p) => p.name + ' (' + p.role.replace(/^\S+\s/, '') + ', ' + p.home + ')').join(', ') + '. Laurens studeert en woont in Seattle.');
L.push('Vluchten (geboekt, KLM): heen ' + R.flights.out.date + ' Amsterdam → New York, terug ' + R.flights.back.date + ' San Francisco → Amsterdam. Deze data liggen vast, dus het totaal aantal dagen ligt vast.');
L.push('De reis heeft vier delen: New York (nyc), Seattle (sea), onderweg (road) en San Francisco (sf). Grenzen in dagen: nyc 1–5, sea 1–5, road 4–14, sf 1–6 (bij stijl sprint: road 1–3, sf 1–12). Een dag erbij in het ene deel gaat er in een ander deel af.');
L.push('');
L.push('## Routes van Seattle naar San Francisco');
for (const k of Object.keys(R.routes)) {
  const r = R.routes[k];
  L.push('### Route ' + k + ': ' + r.name);
  L.push(r.tag + ' Voor: ' + r.pros.join('; ') + '. Tegen: ' + r.cons.join('; ') + '.');
  L.push('Basisdagen (7): ' + r.days.map((id, i) => (i + 1) + '. ' + R.days[id].t + ' (slapen in ' + R.days[id].town + ', ' + h(R.days[id].h) + ' rijden)').join(' | '));
  L.push('Extra dagen die de app invoegt bij meer dagen onderweg: ' + r.extra.map((e) => (R.days[e.id] ? R.days[e.id].t + ' (' + R.days[e.id].town + ')' : e.id)).join('; ') + '.');
}
L.push('');
L.push('## Reisstijlen');
L.push('- normal (Rondreizen): elke dag verder, extra dagen worden rustdagen of extra stops.');
L.push('- basecamp (Uitvalsbasis): minder slaapplekken. De app voegt ritten samen tot een paar lange dagen en blijft dan vaker 2 nachten op één plek, met dagtochten vanuit die plek.');
L.push('- sprint (Snel naar SF): via de I-5 in 1 tot 3 dagen naar San Francisco. 1 dag = Seattle → San Francisco in één ruk (± 808 mijl, 12,5 uur). 2 dagen = via Medford. 3 dagen = via Portland en Medford. De overige dagen gaan naar San Francisco, met dagtochten: ' + R.seq.sfx.map((id) => R.days[id].t).join(', ') + ', plus Big Sur & Monterey en Silicon Valley die al in het SF-programma zitten.');
L.push('Nachten per plek (set_nights) werkt bij normal en basecamp, niet bij sprint.');
L.push('');
L.push('## BBQ-zaken (id: naam, plaats, stijl, korte uitleg)');
R.bbq.forEach((b) => L.push('- ' + b.id + ': ' + b.n + ', ' + b.w + ', ' + b.s + '. ' + b.d + (b.tip ? ' Tip: ' + b.tip : '')));
L.push('Veel barbecuezaken zijn maandag of dinsdag dicht en stoppen als het vlees op is.');
L.push('');
L.push('## Auto\'s (id: naam, prijs per dag)');
R.cars.forEach((c) => L.push('- ' + c.id + ': ' + c.n + ' (' + c.cls + ', ' + c.seats + ' stoelen, ± $' + c.rate + '/dag' + (c.mpg ? ', ' + c.mpg + ' mpg' : ', elektrisch') + '). ' + c.pros.join('; ') + '. Nadeel: ' + c.cons.join('; ') + '.'));
L.push('');
L.push('## Hotels');
L.push('Niveau per nacht (kamer voor de groep): budget $' + R.cost.road.budget + ' onderweg / $' + R.cost.sf.budget + ' in SF; mid $' + R.cost.road.mid + ' / $' + R.cost.sf.mid + '; comfort $' + R.cost.road.comfort + ' / $' + R.cost.sf.comfort + '. In Seattle slapen ze bij Laurens.');
const kb = { md: L.join('\n'), bbq: R.bbq.map((b) => b.id), cars: R.cars.map((c) => c.id) };
fs.writeFileSync(path.join(__dirname, 'chat', 'kb.json'), JSON.stringify(kb, null, 1) + '\n');
console.log('kb.json', kb.md.length, 'tekens,', kb.bbq.length, 'BBQ-zaken');
