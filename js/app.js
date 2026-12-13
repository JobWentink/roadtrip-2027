/* West Coast Roadtrip 2027 · v4 "Clean" · app */
(function () {
'use strict';
var R = window.RT;
var $ = function (s, el) { return (el || document).querySelector(s); };
var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function img(k) { return 'img/' + k + '.avif'; }

/* ------------------------------------------------------------------ icons */
var I = (function () {
  var p = {
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    car: '<path d="M3 13l2.2-5.5A2 2 0 0 1 7 6h10a2 2 0 0 1 1.8 1.5L21 13v4H3z"/><path d="M3 13h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    more: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
    right: '<path d="m9 6 6 6-6 6"/>', left: '<path d="m15 6-6 6 6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12 5 5 9-10"/>', expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    nav: '<path d="M3 11 21 3l-8 18-2-8z"/>', trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>', minimize: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'
  };
  var o = {};
  Object.keys(p).forEach(function (k) { o[k] = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p[k] + '</svg>'; });
  return o;
})();

/* ------------------------------------------------------------------ state */
var KEY = 'rt27:v4';
var LIM = { nyc: [0, 5], sea: [1, 5], road: [4, 10], sf: [1, 5] };
var DEF = { route: 'C', n: { nyc: 3, sea: 3, road: 7, sf: 3 }, car: 'ram', stay: 'mid', seaHome: true, plate: 'YALL 27', todo: [], eggs: [] };
var S = (function () {
  var s; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
  s = Object.assign(JSON.parse(JSON.stringify(DEF)), s || {});
  return sanitize(s);
})();
function sanitize(s) {
  if (!R.routes[s.route]) s.route = DEF.route;
  if (!carById(s.car)) s.car = DEF.car;
  if (['budget', 'mid', 'comfort'].indexOf(s.stay) < 0) s.stay = 'mid';
  Object.keys(LIM).forEach(function (k) { var v = +s.n[k]; if (!(v >= LIM[k][0] && v <= LIM[k][1])) v = DEF.n[k]; s.n[k] = Math.round(v); });
  if (!Array.isArray(s.todo)) s.todo = []; if (!Array.isArray(s.eggs)) s.eggs = [];
  s.plate = String(s.plate || DEF.plate).toUpperCase().slice(0, 8);
  return s;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function carById(id) { for (var i = 0; i < R.cars.length; i++) if (R.cars[i].id === id) return R.cars[i]; return null; }

/* ------------------------------------------------------------------ dates */
var WD = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'], WDL = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
var MO = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
function pd(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
function fD(d) { return WD[d.getDay()] + ' ' + d.getDate() + ' ' + MO[d.getMonth()]; }
function fDL(d) { return WDL[d.getDay()] + ' ' + d.getDate() + ' ' + MO[d.getMonth()]; }
function fRange(a, b) { return a.getMonth() === b.getMonth() ? a.getDate() + '–' + b.getDate() + ' ' + MO[a.getMonth()] : a.getDate() + ' ' + MO[a.getMonth()] + ' – ' + b.getDate() + ' ' + MO[b.getMonth()]; }
function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
var HOL = {
  '3-27': ['🧡', 'Koningsdag! Oranje aan en proosten op de koning, ook op 7.900 km van huis.'],
  '4-5': ['🌮', 'Cinco de Mayo: in de Mission en in veel Mexicaanse restaurants is het feest.'],
  '4-9': ['💐', 'Moederdag in de VS: restaurants zitten vol, dus reserveer als je ergens wilt eten.']
};

/* ------------------------------------------------------------------ helpers */
function nf(n) { return Math.round(n).toLocaleString('nl-NL'); }
function eur(n) { return '€ ' + nf(n); }
function km(mi) { return Math.round(mi * 1.609); }
function hrs(h) { if (!h) return '0u'; var H = Math.floor(h), m = Math.round((h - H) * 60); if (m === 60) { H++; m = 0; } return H + 'u' + (m ? (m < 10 ? '0' : '') + m : ''); }
function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }
var SEG = {
  nyc: { n: 'New York', c: 'var(--c-nyc)', e: '🗽' }, sea: { n: 'Seattle', c: 'var(--c-sea)', e: '☕' },
  road: { n: 'Roadtrip', c: 'var(--c-road)', e: '🛻' }, sf: { n: 'San Francisco', c: 'var(--c-sf)', e: '🌉' }, home: { n: 'Thuis', c: 'var(--c-home)', e: '🏠' }
};
var START = [97.62, 46.32], END = [34.84, 261.44];

/* ------------------------------------------------------------------ plan engine */
function isRest(x) { return x.d.h <= 1.5; }
function mergeDays(x, y) {
  var A = x.d, B = y.d, parts = (A.parts || [A]).concat(B.parts || [B]);
  var gm = null;
  if (A.gm && B.gm) gm = [A.gm[0], A.gm[1].concat([A.gm[2]], B.gm[1]).slice(0, 8), B.gm[2]];
  var fees = []; parts.forEach(function (p) { if (p.fee) fees.push(p.fee); });
  return { id: x.id + '+' + y.id, merged: true, d: {
    t: '', s: '', parts: parts, mi: A.mi + B.mi, h: A.h + B.h, sl: B.sl, sx: B.sx, art: A.art, town: B.town,
    n: [], st: A.st.concat(B.st), fees: fees, p: (A.p || '') + ' ' + (B.p || ''), a: A.a, z: B.z, gm: gm, skip: (A.skip || []).concat([A.town])
  } };
}
function roadDays(route, n) {
  var r = R.routes[route];
  var list = r.days.map(function (id) { return { id: id, d: R.days[id] }; });
  var extra = n - list.length;
  r.extra.slice(0, Math.max(0, extra)).forEach(function (e) {
    if (e.k === 'pre') {
      list.forEach(function (x) { if (e.swap && e.swap[x.id]) { x.id = e.swap[x.id]; x.d = R.days[x.id]; } });
      list.unshift({ id: e.id, d: R.days[e.id], bonus: true });
    } else {
      var i = -1; list.forEach(function (x, k) { if (x.id === e.after) i = k; });
      list.splice(i + 1, 0, { id: e.id, d: R.days[e.id], stay: true, bonus: true });
    }
  });
  while (list.length > n) {
    var ri = -1; list.forEach(function (x, k) { if (ri < 0 && isRest(x)) ri = k; });
    if (ri >= 0) { list.splice(ri, 1); continue; }
    var best = 0, bh = 1e9;
    for (var i = 0; i < list.length - 1; i++) { var h = list[i].d.h + list[i + 1].d.h; if (h < bh) { bh = h; best = i; } }
    list.splice(best, 2, mergeDays(list[best], list[best + 1]));
  }
  return list;
}
var P = null; // current plan cache
function buildPlan() {
  var n = S.n, out = [], date = pd(R.start);
  function push(seg, id, d, ex) { out.push(Object.assign({ seg: seg, id: id, d: d, date: new Date(date), i: out.length }, ex || {})); date = addD(date, 1); }
  R.seq.nyc.slice(0, n.nyc).forEach(function (id) { push('nyc', id, R.days[id]); });
  var sea = R.seq.sea[n.sea].slice(); if (n.nyc === 0) sea[0] = 'ds';
  sea.forEach(function (id) { push('sea', id, R.days[id]); });
  var from = 'Seattle';
  roadDays(S.route, n.road).forEach(function (x) {
    push('road', x.id, x.d, { from: from, merged: !!x.merged, stay: !!x.stay, bonus: !!x.bonus });
    from = x.d.town || from;
  });
  R.seq.sf[n.sf].forEach(function (id) { push('sf', id, R.days[id]); });
  push('home', 'hm', R.days.hm);
  var road = out.filter(function (x) { return x.seg === 'road'; });
  // overnight groups on the road
  var groups = [], g = null;
  road.forEach(function (x, k) {
    var last = k === road.length - 1;
    if (!last && g && g.town === x.d.town) { g.nights++; g.days.push(x); return; }
    g = { town: last ? 'San Francisco' : x.d.town, nights: 1, days: [x], leg: x, pos: x.d.z || END, end: last };
    groups.push(g);
  });
  var cnt = {}; out.forEach(function (x) { cnt[x.seg] = (cnt[x.seg] || 0) + 1; });
  P = { days: out, road: road, groups: groups, cnt: cnt, total: out.length, start: out[0].date, end: out[out.length - 1].date,
        mi: road.reduce(function (s, x) { return s + x.d.mi; }, 0), h: road.reduce(function (s, x) { return s + x.d.h; }, 0) };
  return P;
}
function dayTitle(x) {
  if (x.merged) return x.from + ' → ' + x.d.town;
  return x.d.t;
}
function daySub(x) {
  if (x.merged) return 'Twee etappes in één dag · je slaat ' + x.d.skip.join(' en ') + ' over';
  return x.d.s;
}
function lenClass(h) { return h > 7.5 ? 'bad' : h > 5.5 ? 'warn' : ''; }

/* ------------------------------------------------------------------ cost engine */
function costs() {
  var C = R.cost, n = S.n, car = carById(S.car), fx = C.fx;
  var bigsur = P.days.some(function (x) { return x.id === 'fx1'; });
  var mi = P.mi + 80 + (bigsur ? 300 : 0), rent = n.road + (bigsur ? 1 : 0);
  var carC = (C.oneway + car.rate * rent) * (1 + C.taxPct / 100);
  var fuel = car.kwh ? mi * car.kwh * C.kwh : mi / car.mpg * C.gas;
  var fees = 0; P.road.forEach(function (x) { (x.d.fees || (x.d.fee ? [x.d.fee] : [])).forEach(function (f) { fees += f[1]; }); });
  var parks = Math.min(fees, C.pass);
  var nyc = n.nyc * C.nycNight, sea = S.seaHome ? 0 : n.sea * C.seaNight, road = (n.road - 1) * C.road[S.stay], sf = n.sf * C.sf[S.stay];
  var shared = carC + fuel + parks + C.tolls + road + sf + sea;
  var daysJC = P.total - 1, daysL = n.road + n.sf, buf = 1 + C.buffer / 100;
  var flJC = C.ocean + (n.nyc > 0 ? C.ns : 0);
  var food = C.food + C.act;
  var jc = (nyc / 2 + shared / 3 + food * daysJC) / fx * buf + flJC;
  var l = (shared / 3 + food * daysL) / fx * buf + C.laurens;
  var rows = [
    ['✈️ Vluchten', 'Oceaanticket' + (n.nyc > 0 ? ', New York → Seattle' : '') + ' en Laurens terug', (flJC * 2 + C.laurens), true],
    ['🛻 Huurauto', car.n + ' · ' + plural(rent, 'dag', 'dagen') + ', one-way en belastingen', carC / fx],
    [car.kwh ? '⚡ Stroom' : '⛽ Benzine', '± ' + nf(km(mi)) + ' km', fuel / fx],
    ['🛏️ Onderweg', plural(n.road - 1, 'nacht', 'nachten') + ' · ' + { budget: 'motels', mid: 'hotels', comfort: 'lodges & B&B’s' }[S.stay], road / fx],
    ['🌉 San Francisco', plural(n.sf, 'nacht', 'nachten'), sf / fx],
    n.nyc ? ['🗽 New York', plural(n.nyc, 'nacht', 'nachten') + ' · Joy & Coenraad', nyc / fx] : null,
    ['☕ Seattle', S.seaHome ? 'Bij Laurens: gratis' : plural(n.sea, 'nacht', 'nachten') + ' hotel', sea / fx],
    ['🏞️ Parken', fees > C.pass ? 'Jaarpas (America the Beautiful)' : 'Losse toegang', parks / fx],
    ['🍔 Eten & doen', '± $' + food + ' p.p. per dag, incl. fooi', food * (daysJC * 2 + daysL) / fx],
    ['🅿️ Parkeren & tol', 'Indicatie', C.tolls / fx]
  ].filter(Boolean);
  var total = rows.reduce(function (s, r) { return s + r[2]; }, 0);
  var bufAmt = (total - rows[0][2]) * (C.buffer / 100);
  rows.push(['🧯 Buffer', C.buffer + '% voor onvoorzien', bufAmt]);
  return { jc: jc, l: l, rows: rows, total: total + bufAmt, carTotal: (carC + fuel) / fx, car: carC / fx, fuel: fuel / fx, rent: rent, mi: mi };
}
function carTrip(c) { // car cost for the current plan, used in the garage
  var C = R.cost, rent = S.n.road, mi = P.mi + 80;
  var rentC = (C.oneway + c.rate * rent) * (1 + C.taxPct / 100), fuel = c.kwh ? mi * c.kwh * C.kwh : mi / c.mpg * C.gas;
  return { rent: rentC / C.fx, fuel: fuel / C.fx, total: (rentC + fuel) / C.fx, pp: (rentC + fuel) / C.fx / 3 };
}

/* ------------------------------------------------------------------ map */
var MAPLAYER = null;
function mapBase() {
  if (MAPLAYER) return MAPLAYER;
  var g = R.geo, s = '';
  g.nb.forEach(function (x) { s += '<path class="m-other" d="' + x.d + '"/>'; });
  g.states.forEach(function (x) { s += '<path class="m-land' + (x.trip ? ' trip' : '') + '" d="' + x.d + '"/>'; });
  g.roads.forEach(function (x) { s += '<path class="m-road ' + x.t + '" d="' + x.d + '"/>'; });
  MAPLAYER = s; return s;
}
function routeBounds() {
  var xs = [START[0], END[0]], ys = [START[1], END[1]];
  P.road.forEach(function (x) { if (x.d.a) { xs.push(x.d.a[0], x.d.z[0]); ys.push(x.d.a[1], x.d.z[1]); } });
  return [Math.min.apply(null, xs) - 4, Math.min.apply(null, ys) - 6, Math.max.apply(null, xs) + 34, Math.max.apply(null, ys) + 22];
}
function fitVB(b, w, h, pad) {
  var bw = b[2] - b[0] + pad * 2, bh = b[3] - b[1] + pad * 2, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
  var asp = w / h; if (bw / bh > asp) bh = bw / asp; else bw = bh * asp;
  return [cx - bw / 2, cy - bh / 2, bw, bh];
}
function mapSVG(opt) {
  opt = opt || {};
  var k = opt.k || 1; // label scale (map units per ~px)
  var s = '<defs><linearGradient id="rg' + (opt.id || '') + '" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="270"><stop offset="0" style="stop-color:var(--c-sea)"/><stop offset=".5" style="stop-color:var(--c-road)"/><stop offset="1" style="stop-color:var(--ac)"/></linearGradient></defs>';
  s += '<rect x="-400" y="-400" width="1200" height="1200" fill="#0a1824"/>' + mapBase();
  var pins = P.groups.map(function (g) { return g.pos; });
  R.geo.labels.forEach(function (l) { if (pins.some(function (q) { return Math.abs(q[0] - l.x) < 8 && Math.abs(q[1] - l.y) < 8; })) return; if (l.t !== 'SEATTLE' && l.t !== 'SAN FRANCISCO') s += '<text class="m-city" x="' + l.x + '" y="' + l.y + '" style="font-size:' + 8 * k + 'px">' + esc(l.t) + '</text>'; });
  var path = P.road.map(function (x) { return x.d.p || ''; }).join(' ');
  s += '<path class="m-route-glow" d="' + path + '"/>';
  s += '<path class="m-route' + (opt.draw ? ' m-route-draw' : '') + '" style="--len:1;stroke:url(#rg' + (opt.id || '') + ')" pathLength="1" d="' + path + '"/>';
  // secrets
  R.secrets.forEach(function (x) {
    var got = S.eggs.indexOf(x.id) >= 0;
    s += '<g class="m-secret' + (got ? ' found' : '') + '" data-secret="' + x.id + '" role="button" aria-label="Geheim"><circle cx="' + x.x + '" cy="' + x.y + '" r="' + 5 * k + '" fill="transparent"/><text x="' + x.x + '" y="' + x.y + '" style="font-size:' + 8 * k + 'px">✦</text></g>';
  });
  var r = 7 * k, fs = 10 * k;
  function pin(cls, x, y, label, num, attr) {
    return '<g class="m-pin ' + cls + '" ' + attr + ' role="button" tabindex="0" aria-label="' + esc(label) + '">' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><text x="' + x + '" y="' + y + '" style="font-size:' + fs * .95 + 'px">' + num + '</text>' +
      (opt.labels !== false ? '<text class="lbl" x="' + (x + r + 3 * k) + '" y="' + (y + fs * .35) + '" style="font-size:' + fs + 'px;stroke-width:' + 3 * k + 'px">' + esc(label) + '</text>' : '') + '</g>';
  }
  s += pin('start', START[0], START[1], 'Seattle', 'S', 'data-seg="sea"');
  P.groups.forEach(function (g, i) {
    if (g.end) return;
    s += pin(opt.sel === i ? 'sel' : '', g.pos[0], g.pos[1], g.town + (g.nights > 1 ? ' · ' + g.nights + 'n' : ''), i + 1, 'data-day="' + g.days[0].i + '"');
  });
  s += pin('end', END[0], END[1], 'San Francisco', '★', 'data-day="' + P.road[P.road.length - 1].i + '"');
  return s;
}
function renderMapCard(draw) {
  var box = $('#mapcard'); if (!box) return;
  var w = box.clientWidth || 360, h = box.clientHeight || 420;
  var vb = fitVB(routeBounds(), w, h, 14);
  var k = vb[3] / h; // map units per px
  box.querySelector('svg').setAttribute('viewBox', vb.join(' '));
  box.querySelector('svg').innerHTML = mapSVG({ k: k, draw: draw, id: 'c' });
}

/* fullscreen map with pan & pinch */
var FM = { vb: null, el: null };
function openMap() {
  var el = $('#mapfull'); el.classList.add('on'); FM.el = el;
  var svg = el.querySelector('svg'), w = innerWidth, h = innerHeight;
  FM.vb = fitVB(routeBounds(), w, h, 20);
  drawFull();
  pushLayer('map');
}
function drawFull() {
  var svg = FM.el.querySelector('svg'), h = innerHeight;
  svg.setAttribute('viewBox', FM.vb.join(' '));
  svg.innerHTML = mapSVG({ k: FM.vb[3] / h, id: 'f' });
}
function closeMap() { $('#mapfull').classList.remove('on'); }
(function panzoom() {
  var pts = {}, start = null, moved = false, lastTap = 0, raf = 0;
  function list() { return Object.keys(pts).map(function (k) { return pts[k]; }); }
  function toMap(x, y) { var vb = FM.vb; return [vb[0] + x / innerWidth * vb[2], vb[1] + y / innerHeight * vb[3]]; }
  function zoomAt(f, x, y) {
    var vb = FM.vb, m = toMap(x, y), nw = Math.max(18, Math.min(900, vb[2] / f)), nh = nw * vb[3] / vb[2];
    FM.vb = [m[0] - x / innerWidth * nw, m[1] - y / innerHeight * nh, nw, nh];
  }
  function redraw() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; drawFull(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    var el = $('#mapfull svg');
    el.addEventListener('pointerdown', function (e) {
      el.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var l = list(); moved = false;
      start = { vb: FM.vb.slice(), l: l.map(function (p) { return { x: p.x, y: p.y }; }) };
    });
    el.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var l = list(); if (!start) return;
      if (l.length === 1 && start.l.length === 1) {
        var dx = l[0].x - start.l[0].x, dy = l[0].y - start.l[0].y;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (!moved) return;
        FM.vb = [start.vb[0] - dx / innerWidth * start.vb[2], start.vb[1] - dy / innerHeight * start.vb[3], start.vb[2], start.vb[3]];
        redraw();
      } else if (l.length === 2 && start.l.length === 2) {
        moved = true;
        var d0 = Math.hypot(start.l[0].x - start.l[1].x, start.l[0].y - start.l[1].y), d1 = Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y);
        var cx = (l[0].x + l[1].x) / 2, cy = (l[0].y + l[1].y) / 2;
        FM.vb = start.vb.slice(); zoomAt(d1 / d0, (start.l[0].x + start.l[1].x) / 2, (start.l[0].y + start.l[1].y) / 2);
        var vb = FM.vb, ox = (cx - (start.l[0].x + start.l[1].x) / 2) / innerWidth * vb[2], oy = (cy - (start.l[0].y + start.l[1].y) / 2) / innerHeight * vb[3];
        FM.vb = [vb[0] - ox, vb[1] - oy, vb[2], vb[3]];
        redraw();
      }
    });
    function up(e) {
      var wasTap = !moved && list().length === 1;
      delete pts[e.pointerId];
      var l = list(); start = l.length ? { vb: FM.vb.slice(), l: l.map(function (p) { return { x: p.x, y: p.y }; }) } : null;
      if (wasTap && e.type === 'pointerup') {
        var now = Date.now();
        var hit = document.elementFromPoint(e.clientX, e.clientY);
        if (hit && hit.closest && (hit.closest('[data-day]') || hit.closest('[data-secret]') || hit.closest('[data-seg]'))) { mapTap(hit); return; }
        if (now - lastTap < 300) { zoomAt(2, e.clientX, e.clientY); redraw(); lastTap = 0; } else lastTap = now;
      }
    }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); redraw(); }, { passive: false });
  });
})();
function mapTap(t) {
  var d = t.closest('[data-day]'), s = t.closest('[data-secret]'), sg = t.closest('[data-seg]');
  if (d) openDay(+d.getAttribute('data-day'));
  else if (s) openSecret(s.getAttribute('data-secret'));
  else if (sg) { var f = P.days.filter(function (x) { return x.seg === 'sea'; })[0]; if (f) openDay(f.i); }
}

/* ------------------------------------------------------------------ render: plan */
function renderHero() {
  var r = R.routes[S.route];
  var im = $('#hero img'); if (im.getAttribute('src') !== img(r.art)) im.src = img(r.art);
  $('#hero-dates').textContent = fRange(P.start, P.end) + ' 2027 · ' + plural(P.total, 'dag', 'dagen');
  $('#hero-route').textContent = (S.n.nyc ? 'New York · ' : '') + 'Seattle · ' + r.short + ' · San Francisco';
}
function renderRoutes() {
  var rail = $('#rail');
  if (!rail.children.length) {
    rail.innerHTML = Object.keys(R.routes).map(function (k) {
      var r = R.routes[k];
      return '<button class="rcard" data-route="' + k + '" aria-pressed="false"><div class="im"><img src="' + img(r.art) + '" alt="" loading="lazy" decoding="async"><span class="letter">' + k + '</span><span class="check">' + I.check + '</span></div>' +
        '<div class="bd"><div class="nm">' + esc(r.name) + '</div><div class="tg">' + esc(r.tag) + '</div><div class="pills" data-rstats="' + k + '"></div></div></button>';
    }).join('');
    $('#rail-dots').innerHTML = Object.keys(R.routes).map(function () { return '<i></i>'; }).join('');
    if (!rail.dataset.bound) rail.dataset.bound = '1', rail.addEventListener('scroll', function () {
      if (!rail.children[0]) return;
      var i = Math.round(rail.scrollLeft / (rail.children[0].offsetWidth + 12));
      $$('#rail-dots i').forEach(function (d, k) { d.classList.toggle('on', k === i); });
    }, { passive: true });
    $$('#rail-dots i')[0].classList.add('on');
    var idx = Object.keys(R.routes).indexOf(S.route);
    requestAnimationFrame(function () { rail.scrollLeft = idx * (rail.children[0].offsetWidth + 12) - 0; });
  }
  Object.keys(R.routes).forEach(function (k) {
    var rd = roadDays(k, S.n.road), h = 0, mi = 0, mx = 0; rd.forEach(function (x) { h += x.d.h; mi += x.d.mi; mx = Math.max(mx, x.d.h); });
    $('[data-rstats="' + k + '"]').innerHTML = '<span class="pill"><b>' + hrs(h) + '</b> rijden</span><span class="pill"><b>' + nf(km(mi)) + '</b> km</span>' + (mx > 7.5 ? '<span class="pill bad">dag van ' + hrs(mx) + '</span>' : '');
    $('[data-route="' + k + '"]').setAttribute('aria-pressed', String(k === S.route));
  });
  var r = R.routes[S.route];
  $('#proscons').innerHTML = '<ul class="p">' + r.pros.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><ul class="c">' + r.cons.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
}
function segBar(clickable) {
  return ['nyc', 'sea', 'road', 'sf', 'home'].map(function (k) {
    var c = P.cnt[k] || 0; if (!c) return '';
    var tag = clickable ? 'button data-jump="' + k + '"' : 'div';
    return '<' + tag + ' style="flex-grow:' + c + ';background:' + SEG[k].c + '" aria-label="' + SEG[k].n + ': ' + plural(c, 'dag', 'dagen') + '">' + (k === 'home' ? '' : (c >= 2 ? SEG[k].e + ' ' : '') + c) + '</' + tag.split(' ')[0] + '>';
  }).join('');
}
function renderDuration() {
  var n = S.n;
  $('#total').innerHTML = '<span class="big">' + P.total + '</span><span class="unit">dagen weg · ' + fRange(P.start, P.end) + '</span>';
  $('#tbar').innerHTML = segBar(false);
  $('#truler').innerHTML = '<span>' + fD(P.start) + '</span><span>' + fD(P.end) + '</span>';
  var rows = [
    ['nyc', 'New York', n.nyc ? 'Joy & Coenraad · aankomst ' + fD(P.start) : 'Overslaan: rechtstreeks naar Seattle'],
    ['sea', 'Seattle', 'Bij Laurens · crew compleet'],
    ['road', 'Roadtrip', hrs(P.h) + ' rijden · ' + nf(km(P.mi)) + ' km'],
    ['sf', 'San Francisco', 'Laatste dag = vliegdag naar huis']
  ];
  $('#steps').innerHTML = rows.map(function (r) {
    var k = r[0], v = n[k];
    return '<div class="step card"><span class="dot" style="background:' + SEG[k].c + '"></span><div class="lb">' + r[1] + '<small>' + esc(r[2]) + '</small></div>' +
      '<div class="stepper"><button data-step="' + k + '" data-d="-1" aria-label="' + r[1] + ': dag minder"' + (v <= LIM[k][0] ? ' disabled' : '') + '>' + I.minus + '</button>' +
      '<output aria-live="polite">' + v + '</output><button data-step="' + k + '" data-d="1" aria-label="' + r[1] + ': dag meer"' + (v >= LIM[k][1] ? ' disabled' : '') + '>' + I.plus + '</button></div></div>';
  }).join('');
}
function renderStops() {
  var h = '<li><button class="stop start" data-seg-open="sea"><span class="n">S</span><span class="nm">Seattle<small>Start · auto ophalen</small></span><span class="nights"><b>' + plural(S.n.sea, 'nacht', 'nachten') + '</b>bij Laurens</span></button></li>';
  P.groups.forEach(function (g, i) {
    var leg = g.leg, lh = leg.d.h, cls = lenClass(lh);
    var legTxt = leg.d.h <= 1.5 ? 'Geen rijdag' : hrs(lh) + ' rijden · ' + nf(km(leg.d.mi)) + ' km' + (leg.merged ? ' · twee etappes' : '');
    var nights = g.end ? S.n.sf : g.nights;
    h += '<li><div class="leg ' + (cls === 'bad' ? 'xlong' : cls === 'warn' ? 'long' : '') + '">↓ ' + legTxt + '</div>' +
      '<button class="stop' + (g.end ? ' end' : '') + '" data-day="' + g.days[0].i + '"><span class="n">' + (g.end ? '★' : i + 1) + '</span>' +
      '<span class="nm">' + esc(g.town) + '<small>' + fD(g.days[0].date) + (g.nights > 1 && !g.end ? ' – ' + fD(addD(g.days[0].date, g.nights)) : '') + '</small></span>' +
      '<span class="nights"><b>' + plural(nights, 'nacht', 'nachten') + '</b>' + (g.end ? 'tot de vlucht' : '') + '</span></button></li>';
  });
  $('#stops').innerHTML = h;
  var towns = P.groups.filter(function (g) { return !g.end; }).map(function (g) { var d = g.days[0].d; return d.gm ? d.gm[2] : g.town; });
  $('#route-gm').href = gmUrl(['Seattle, WA', towns.slice(0, 9), 'San Francisco, CA']);
  var long = P.road.filter(function (x) { return x.d.h > 5.5; }).length;
  $('#map-legend').innerHTML = '<span class="pill"><b>' + plural(S.n.road, 'dag', 'dagen') + '</b> op de weg</span><span class="pill"><b>' + hrs(P.h) + '</b> rijden</span>' + (long ? '<span class="pill warn">' + plural(long, 'lange dag', 'lange dagen') + '</span>' : '');
}
function renderTiles() {
  var c = carById(S.car), ct = carTrip(c), k = costs();
  $('#tiles').innerHTML =
    '<button class="tile card press" data-tab="garage"><img src="' + img('car-' + c.art) + '" alt="" loading="lazy"><span class="k">Wagen</span><span class="v" style="font-size:20px">' + esc(c.n) + '</span><span class="s">' + eur(ct.pp) + ' p.p. incl. ' + (c.kwh ? 'stroom' : 'benzine') + '</span></button>' +
    '<button class="tile card press" data-tab="budget"><span class="k">Budget p.p.</span><span class="v">' + eur(k.jc) + '</span><span class="s">Joy & Coenraad, alles incl. vluchten</span><span class="v" style="font-size:22px;margin-top:8px">' + eur(k.l) + '</span><span class="s">Laurens, vanaf Seattle</span><span class="go">' + I.right + '</span></button>';
}
var lastRouteDrawn = null;
function renderPlan() {
  renderHero(); renderRoutes(); renderDuration(); renderStops(); renderTiles();
  var key = S.route + S.n.road;
  renderMapCard(key !== lastRouteDrawn); lastRouteDrawn = key;
}

/* ------------------------------------------------------------------ render: days */
function renderDays() {
  $('#jump').innerHTML = '<div class="tbar">' + segBar(true) + '</div>';
  var today = new Date(), h = '', cur = null;
  P.days.forEach(function (x) {
    if (x.seg !== cur) {
      if (cur) h += '</div>';
      cur = x.seg;
      var list = P.days.filter(function (y) { return y.seg === cur; });
      var sub = x.seg === 'home' ? fD(x.date) : plural(list.length, 'dag', 'dagen') + '<br>' + fRange(list[0].date, list[list.length - 1].date);
      h += '<div class="dgroup" id="g-' + cur + '"><div class="dgroup-h"><span class="bar" style="background:' + SEG[cur].c + '"></span><h2 class="h2">' + SEG[cur].e + ' ' + SEG[cur].n + '</h2><small>' + sub + '</small></div>';
    }
    var pills = '';
    if (x.seg === 'road') {
      pills = x.d.h <= 1.5 ? '<span class="pill">Geen rijdag</span>' : '<span class="pill ' + lenClass(x.d.h) + '"><b>' + hrs(x.d.h) + '</b> · ' + nf(km(x.d.mi)) + ' km</span>';
      if (x.merged) pills += '<span class="pill bad">2 etappes</span>';
      var dw = x.date.getDay(); if (dw === 5 || dw === 6) pills += '<span class="pill">weekendnacht</span>';
    }
    var hol = HOL[x.date.getMonth() + '-' + x.date.getDate()];
    if (hol) pills += '<span class="pill">' + hol[0] + '</span>';
    h += '<button class="day card' + (sameDay(x.date, today) ? ' today' : '') + '" data-day="' + x.i + '"><span class="dt"><small>' + WD[x.date.getDay()] + '</small><b>' + x.date.getDate() + '</b><i>' + MO[x.date.getMonth()] + '</i></span>' +
      '<span><span class="tt">' + esc(dayTitle(x)) + '</span><span class="sb" style="display:block">' + esc(daySub(x)) + '</span>' + (pills ? '<span class="pills">' + pills + '</span>' : '') + '</span>' + I.right + '</button>';
  });
  h += '</div>';
  $('#daylist').innerHTML = h;
}

/* ------------------------------------------------------------------ day sheet */
var NOTE = { tip: '💡', book: '📅', warn: '⚠️', fun: '🎉', alt: '🔀' };
function gmUrl(gm) {
  var u = 'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=' + encodeURIComponent(gm[0]) + '&destination=' + encodeURIComponent(gm[2]);
  if (gm[1] && gm[1].length) u += '&waypoints=' + encodeURIComponent(gm[1].join('|'));
  return u;
}
function blocksHTML(b) {
  return '<div class="blocks">' + b.map(function (bl) { return '<div class="blk"><div class="lb">' + esc(bl[0]) + '</div><div>' + bl[1].map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div>'; }).join('') + '</div>';
}
function openDay(i) {
  var x = P.days[i]; if (!x) return;
  var d = x.d, h = '';
  h += '<div class="sh-hero"><img src="' + img(d.art) + '" alt=""></div><div class="sh-head"><div class="over">Dag ' + (i + 1) + ' · ' + fDL(x.date) + '</div><h2 class="h1">' + esc(dayTitle(x)) + '</h2><p class="lead">' + esc(daySub(x)) + '</p></div><div class="sh-pad">';
  var pills = '<span class="pill" style="background:' + SEG[x.seg].c + ';color:#111"><b style="color:#111">' + SEG[x.seg].e + ' ' + SEG[x.seg].n + '</b></span>';
  if (x.seg === 'road' && x.d.h > 1.5) pills += '<span class="pill ' + lenClass(d.h) + '"><b>' + hrs(d.h) + '</b> rijden</span><span class="pill"><b>' + nf(km(d.mi)) + '</b> km</span>';
  h += '<div class="pills" style="margin-top:14px">' + pills + '</div>';
  var hol = HOL[x.date.getMonth() + '-' + x.date.getDate()];
  if (hol) h += '<div class="note hol"><span class="ic">' + hol[0] + '</span><span>' + esc(hol[1]) + '</span></div>';
  if (x.merged) h += '<div class="note warn"><span class="ic">⚠️</span><span>Lange dag: ± ' + hrs(d.h) + ' achter het stuur. Met een dag extra op de weg (tab Plan) wordt dit weer twee rustiger dagen.</span></div>';
  if (d.parts) d.parts.forEach(function (p, k) { h += '<h3 class="over" style="margin:22px 0 -6px">Etappe ' + (k + 1) + ' · ' + esc(p.t) + '</h3>' + blocksHTML(p.b); });
  else h += blocksHTML(d.b);
  var notes = d.parts ? [].concat.apply([], d.parts.map(function (p) { return p.n; })) : d.n;
  notes.forEach(function (n) { h += '<div class="note' + (n[0] === 'warn' ? ' warn' : '') + '"><span class="ic">' + (NOTE[n[0]] || '💡') + '</span><span>' + esc(n[1]) + '</span></div>'; });
  if (d.sl) h += '<div class="sleep"><span class="ic">🛏️</span><span><b>' + esc(d.sl) + '</b><small>' + esc(d.sx || '') + '</small></span></div>';
  var st = d.st.filter(function (k) { return R.pois[k] && R.pois[k].c !== 'air'; });
  if (st.length) {
    h += '<details class="hl"><summary>Highlights (' + st.length + ')' + I.down + '</summary>' + st.map(function (k) {
      var p = R.pois[k];
      return '<div class="poi"><b>' + esc(p.n) + (p.t ? ' <span class="mute small">· ' + esc(p.t) + '</span>' : '') + '</b><p>' + esc(p.d) + '</p>' + (p.tip ? '<div class="tip">💡 ' + esc(p.tip) + '</div>' : '') +
        '<a class="link" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.n) + '" target="_blank" rel="noopener">Op de kaart ' + I.right + '</a></div>';
    }).join('') + '</details>';
  }
  h += '<div class="sh-actions">';
  if (d.gm) h += '<a class="btn pri block" href="' + gmUrl(d.gm) + '" target="_blank" rel="noopener">' + I.nav + ' Route in Google Maps</a>';
  h += '</div><div class="sh-nav">' +
    (i > 0 ? '<button class="btn" data-day="' + (i - 1) + '">' + I.left + ' ' + fD(P.days[i - 1].date) + '</button>' : '<span></span>') +
    (i < P.days.length - 1 ? '<button class="btn" data-day="' + (i + 1) + '">' + fD(P.days[i + 1].date) + ' ' + I.right + '</button>' : '<span></span>') + '</div></div>';
  openSheet(h);
}
function openSecret(id) {
  var s = R.secrets.filter(function (x) { return x.id === id; })[0]; if (!s) return;
  var h = (s.img ? '<div class="sh-hero"><img src="' + img(s.img) + '" alt=""></div><div class="sh-head">' : '<div class="sh-pad sh-plain">') +
    '<div class="over">Geheim gevonden</div><h2 class="h1">' + esc(s.t) + '</h2><p class="lead" style="color:#dcdae3">' + esc(s.d) + '</p></div>';
  openSheet(h);
  egg(id);
}

/* ------------------------------------------------------------------ garage */
var gIdx = 0;
function renderGarage() {
  var rail = $('#g-rail');
  if (!rail.children.length) {
    rail.innerHTML = R.cars.map(function (c, i) {
      return '<section class="g-slide" data-car="' + c.id + '" aria-roledescription="slide" aria-label="' + (i + 1) + ' van ' + R.cars.length + ': ' + esc(c.n) + '">' +
        '<div class="g-img"><img src="' + img('car-' + c.art) + '" alt="' + esc(c.n) + '" ' + (i ? 'loading="lazy"' : '') + ' decoding="async"><span class="badge"><span>' + esc(c.tag) + '</span></span><span class="mine">✓ JULLIE WAGEN</span>' +
        '<div class="g-arrows"><button class="ib" data-gstep="-1" aria-label="Vorige wagen">' + I.left + '</button><button class="ib" data-gstep="1" aria-label="Volgende wagen">' + I.right + '</button></div></div>' +
        '<h2 class="g-name">' + esc(c.n) + '</h2><div class="g-cls">' + esc(c.cls) + ' · ' + c.seats + ' zitplaatsen · of vergelijkbaar</div>' +
        '<div class="stats">' + Object.keys(c.st).map(function (k) { var v = Math.round(c.st[k] / 2); var b = ''; for (var j = 0; j < 5; j++) b += '<i class="' + (j < v ? 'on' : '') + '"></i>'; return '<div class="stat"><span>' + k + '</span><span class="bar" role="img" aria-label="' + k + ' ' + v + ' van 5">' + b + '</span></div>'; }).join('') + '</div>' +
        '<div class="nums" data-nums="' + c.id + '"></div>' +
        '<div class="proscons"><ul class="p">' + c.pros.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><ul class="c">' + c.cons.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="note"><span class="ic">💡</span><span>' + esc(c.tip) + '</span></div></section>';
    }).join('');
    $('#g-dots').innerHTML = R.cars.map(function (c, i) { return '<button data-gdot="' + i + '" aria-label="' + esc(c.n) + '"><i></i></button>'; }).join('');
    if (!rail.dataset.bound) rail.dataset.bound = '1', rail.addEventListener('scroll', function () {
      if (!rail.clientWidth) return;
      var i = Math.round(rail.scrollLeft / rail.clientWidth);
      if (i !== gIdx) { gIdx = i; garageState(); }
    }, { passive: true });
    gIdx = Math.max(0, R.cars.map(function (c) { return c.id; }).indexOf(S.car));
    requestAnimationFrame(function () { rail.scrollLeft = gIdx * rail.clientWidth; garageState(); });
  }
  R.cars.forEach(function (c) {
    var t = carTrip(c);
    $('[data-nums="' + c.id + '"]').innerHTML = '<div><b>$' + c.rate + '</b>per dag</div><div><b>' + (c.kwh ? '± ' + Math.round(10 / c.kwh) / 10 + ' mi/kWh' : c.mpg + ' mpg') + '</b>verbruik</div><div><b>' + eur(t.pp) + '</b>p.p. hele trip</div>';
  });
  $('#g-sub').textContent = 'Seattle → San Francisco · ' + plural(S.n.road, 'dag', 'dagen') + ' huur · ' + nf(km(P.mi)) + ' km';
  $('#plate-txt').textContent = S.plate;
  garageState();
}
function garageState() {
  var c = R.cars[gIdx]; if (!c) return;
  $$('.g-slide').forEach(function (el) { el.classList.toggle('sel', el.getAttribute('data-car') === S.car); });
  $$('#g-dots button').forEach(function (b, i) { b.setAttribute('aria-current', String(i === gIdx)); });
  var btn = $('#g-pick');
  if (c.id === S.car) { btn.className = 'btn block'; btn.innerHTML = I.check + ' Dit is jullie wagen'; }
  else { btn.className = 'btn pri block'; btn.innerHTML = 'Kies de ' + esc(c.n.split(' ').slice(0, 2).join(' ')); }
}
function gGo(i) { var rail = $('#g-rail'); i = (i + R.cars.length) % R.cars.length; rail.scrollTo({ left: i * rail.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

/* ------------------------------------------------------------------ budget */
function renderBudget() {
  var k = costs(), crew = R.crew;
  $('#ppl').innerHTML = crew.map(function (p) {
    var amt = p.id === 'L' ? k.l : k.jc;
    var sub = p.id === 'L' ? 'Vanaf Seattle · ' + plural(S.n.road + S.n.sf, 'dag', 'dagen') + ' mee' : 'Alles incl. vluchten · ' + plural(P.total, 'dag', 'dagen');
    return '<div class="person card"><span class="av" style="background:' + p.color + '">' + p.name[0] + '</span><span class="nm">' + esc(p.name) + '<small>' + sub + '</small></span><span class="amt">' + eur(amt) + '</span></div>';
  }).join('');
  $$('#stay-seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-stay') === S.stay)); });
  $('#sea-home').setAttribute('aria-checked', String(S.seaHome));
  var max = Math.max.apply(null, k.rows.map(function (r) { return r[2]; }));
  $('#rows').innerHTML = k.rows.map(function (r) { return '<li><span>' + r[0] + '<small>' + esc(r[1]) + '</small></span><b>' + eur(r[2]) + '</b><span class="meter"><i style="width:' + Math.max(1, r[2] / max * 100) + '%"></i></span></li>'; }).join('') +
    '<li><span><b>Totaal groep</b><small>Drie personen samen</small></span><b>' + eur(k.total) + '</b></li>';
  var now = new Date();
  $('#todo').innerHTML = R.todo.map(function (t) {
    var done = S.todo.indexOf(t.id) >= 0;
    return '<div class="todo' + (done ? ' done' : '') + '"><button class="ck" role="checkbox" aria-checked="' + done + '" data-todo="' + t.id + '" aria-label="' + esc(t.when) + ' afvinken"><i>' + I.check + '</i></button><div><div class="w">' + esc(t.when) + (pd(t.date) < now && !done ? ' · nu' : '') + '</div><p>' + esc(t.d) + '</p>' + (t.url ? '<a href="' + esc(t.url) + '" target="_blank" rel="noopener">Openen →</a>' : '') + '</div></div>';
  }).join('');
  var done = R.todo.filter(function (t) { return S.todo.indexOf(t.id) >= 0; }).length;
  $('#todo-count').textContent = done + ' van ' + R.todo.length + ' geregeld';
}

/* ------------------------------------------------------------------ sheet */
var sheetOpen = false, layers = [];
function pushLayer(name) { layers.push(name); history.pushState({ layer: name }, ''); }
function openSheet(html) {
  var sh = $('#sheet'), body = $('.body', sh);
  body.innerHTML = html; body.scrollTop = 0;
  if (!sheetOpen) { sheetOpen = true; sh.classList.add('on'); $('#scrim').classList.add('on'); sh.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; pushLayer('sheet'); setTimeout(function () { $('.x', sh).focus({ preventScroll: true }); }, 50); }
}
function hideSheet() {
  var sh = $('#sheet'); sheetOpen = false; sh.classList.remove('on'); sh.style.transform = ''; $('#scrim').classList.remove('on'); sh.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
}
function closeTop() { if (layers.length) history.back(); }
window.addEventListener('popstate', function () {
  var l = layers.pop();
  if (l === 'sheet') hideSheet();
  else if (l === 'map') { if (sheetOpen) { hideSheet(); } closeMap(); }
});
(function sheetDrag() {
  var y0 = null, dy = 0, sh;
  document.addEventListener('DOMContentLoaded', function () {
    sh = $('#sheet'); var body = $('.body', sh);
    sh.addEventListener('touchstart', function (e) { if (body.scrollTop > 0 && !e.target.closest('.grab')) { y0 = null; return; } y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    sh.addEventListener('touchmove', function (e) {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy > 0) { sh.style.transition = 'none'; sh.style.transform = 'translateY(' + dy + 'px)'; if (e.cancelable) e.preventDefault(); } else { y0 = null; sh.style.transform = ''; }
    }, { passive: false });
    sh.addEventListener('touchend', function () { if (y0 == null) return; sh.style.transition = ''; if (dy > 110) closeTop(); else sh.style.transform = ''; y0 = null; });
  });
})();

/* ------------------------------------------------------------------ eggs */
var EGGS = [
  ['honk', '📯', 'Truckerhoorn', 'Tik een paar keer snel op het logo.'],
  ['bigfoot', '🦶', 'Sasquatch-spotter', 'Iemand verstopt zich in de redwoods. Kijk goed op de kaart.'],
  ['dbcooper', '🪂', 'D.B. Cooper', 'Een sterretje langs de Columbia River.'],
  ['hyperion', '🌲', 'Hyperion', 'De hoogste boom ter wereld staat ergens op de kaart.'],
  ['goonies', '💀', 'Goonies', 'Astoria heeft een geheim.'],
  ['doubtfire', '🧹', 'Hellooo!', 'Ook in San Francisco twinkelt iets.'],
  ['yeehaw', '🤠', 'Yeehaw!', 'Wat roept een cowboy? Zet het op je nummerplaat.'],
  ['karl', '🌫️', 'Karl the Fog', 'De mist van San Francisco heeft een naam. Nummerplaat!'],
  ['cheat', '🎮', 'Cheater', 'Een beroemde cheatcode van zeven letters.'],
  ['oranje', '🧡', 'Oranje boven', 'Laat op je plaat zien waar je vandaan komt.'],
  ['speed', '⏱️', 'Speedrun', 'Maak de roadtrip zo kort mogelijk.'],
  ['slow', '🐢', 'Pensionado', 'En nu zo lang mogelijk.']
];
function egg(id, silent) {
  if (S.eggs.indexOf(id) >= 0) return;
  S.eggs.push(id); save();
  var e = EGGS.filter(function (x) { return x[0] === id; })[0];
  if (e && !silent) toast(e[1] + ' Geheim ontgrendeld: ' + e[2] + ' (' + S.eggs.length + '/' + EGGS.length + ')', true);
  if (S.eggs.length === EGGS.length) setTimeout(function () { rain(['🏆', '🤠', '🛻', '🦶'], 40); toast('🏆 Alle geheimen gevonden. Jullie zijn klaar voor Amerika.', true); }, 2600);
}
var tT = 0;
function toast(t, isEgg) {
  var el = $('#toast'); el.textContent = t; el.className = 'toast on' + (isEgg ? ' egg-t' : '');
  clearTimeout(tT); tT = setTimeout(function () { el.className = 'toast'; }, 2600);
}
var AC = null;
function horn() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var t = AC.currentTime, g = AC.createGain(), f = AC.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1400; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
    g.gain.setValueAtTime(0.35, t + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    [185, 233, 277].forEach(function (fr) { var o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.connect(f); o.start(t); o.stop(t + 0.85); });
    f.connect(g); g.connect(AC.destination);
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate([80, 40, 120]);
  document.body.classList.remove('shake'); void document.body.offsetWidth; document.body.classList.add('shake');
}
function rain(chars, n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (var i = 0; i < (n || 24); i++) {
    var s = document.createElement('span'); s.className = 'fall'; s.textContent = chars[i % chars.length];
    s.style.left = Math.random() * 100 + 'vw'; s.style.animationDuration = 2 + Math.random() * 2.5 + 's'; s.style.animationDelay = Math.random() * .8 + 's';
    document.body.appendChild(s); setTimeout(function (el) { el.remove(); }.bind(null, s), 5600);
  }
}
function fog() { var f = document.createElement('div'); f.className = 'fog'; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 4400); }
function peek() {
  var p = $('#peek'); p.classList.add('on'); setTimeout(function () { p.classList.remove('on'); }, 2600);
}
var CODES = {
  YEEHAW: function () { rain(['🤠', '🐎', '🌵'], 30); egg('yeehaw'); },
  KARL: function () { fog(); egg('karl'); },
  KARLTHEFOG: function () { fog(); egg('karl'); },
  HESOYAM: function () { toast('🎮 CHEAT ACTIVATED · +$250.000 … op een andere planeet', true); if (navigator.vibrate) navigator.vibrate(200); setTimeout(function () { egg('cheat'); }, 2700); },
  ORANJE: function () { document.body.classList.toggle('oranje'); egg('oranje'); },
  NL: function () { document.body.classList.toggle('oranje'); egg('oranje'); },
  HONK: function () { horn(); egg('honk'); },
  BIGFOOT: function () { peek(); },
  SASQUATCH: function () { peek(); }
};
function tryCode(txt) { var k = String(txt).toUpperCase().replace(/[^A-Z]/g, ''); if (CODES[k]) { CODES[k](); return true; } return false; }
var kbuf = '';
document.addEventListener('keydown', function (e) {
  if (e.target.closest && e.target.closest('input,textarea')) return;
  if (e.key && e.key.length === 1) { kbuf = (kbuf + e.key.toUpperCase()).slice(-12); Object.keys(CODES).forEach(function (c) { if (c.length > 3 && kbuf.slice(-c.length) === c) { CODES[c](); kbuf = ''; } }); }
  if (e.key === 'Escape') closeTop();
});
var logoTaps = [];
function logoTap() {
  var now = Date.now(); logoTaps = logoTaps.filter(function (t) { return now - t < 1500; }); logoTaps.push(now);
  if (logoTaps.length >= 5) { logoTaps = []; horn(); toast('📯 HOOONK!'); egg('honk'); }
}
var quips = {
  'nyc-0': 'Geen New York? Jullie vliegen rechtstreeks naar Seattle.', 'nyc-5': 'Vijf dagen New York. De Naked Cowboy kent jullie straks bij naam.',
  'sea-1': 'Laurens: “Serieus? Eén dag?”', 'sea-5': 'Laurens is stiekem heel blij.',
  'road-4': '⏱️ Speedrun! Reken op lange dagen achter het stuur.', 'road-10': '🐢 Pensionado-modus: elke dag een uitslaapdag.',
  'sf-1': 'Aankomen, slapen, vliegen. Karl the Fog zwaait jullie uit.', 'sf-5': 'Vijf dagen San Francisco: tijd voor Big Sur én Silicon Valley.'
};

/* ------------------------------------------------------------------ share */
function planCode() { return [S.route, S.n.nyc, S.n.sea, S.n.road, S.n.sf, S.car, S.stay, S.seaHome ? 1 : 0].join('.'); }
function readCode(c) {
  var a = String(c).split('.'); if (a.length < 8) return false;
  var s = Object.assign({}, S, { route: a[0], n: { nyc: +a[1], sea: +a[2], road: +a[3], sf: +a[4] }, car: a[5], stay: a[6], seaHome: a[7] === '1' });
  S = sanitize(s); save(); return true;
}
function share() {
  var url = location.origin + location.pathname + '#p=' + planCode();
  var r = R.routes[S.route], c = carById(S.car);
  var text = 'Mijn plan voor de roadtrip: ' + r.name + ' · ' + P.total + ' dagen (' + S.n.road + ' op de weg) · ' + c.n + '. Bekijk het hier:';
  function sheet() {
    openSheet('<div class="sh-pad sh-plain"><div class="over">Stemlokaal</div><h2 class="h1">Deel je plan</h2><p class="lead">' + esc(text) + '</p>' +
      '<div class="sh-actions"><a class="btn pri block" href="https://wa.me/?text=' + encodeURIComponent(text + ' ' + url) + '" target="_blank" rel="noopener">Delen via WhatsApp</a>' +
      '<button class="btn block" data-copy="' + esc(url) + '">Kopieer link</button></div></div>');
  }
  if (navigator.share) { navigator.share({ title: 'Roadtrip 2027', text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') sheet(); }); return; }
  sheet();
}
function openMenu() {
  var got = S.eggs.length;
  var h = '<div class="sh-hero"><img src="' + img('yall') + '" alt=""></div><div class="sh-head"><div class="over">Y’all Edition</div><h2 class="h1">De crew</h2></div><div class="sh-pad">' +
    '<div class="pills" style="margin-top:14px">' + R.crew.map(function (p) { return '<span class="pill"><b style="color:' + p.color + '">' + esc(p.name) + '</b> ' + esc(p.role) + '</span>'; }).join('') + '</div>' +
    '<ul class="menu-list"><li><button data-act="share">' + I.share + 'Deel dit plan met de groep</button></li><li><button data-act="reset">' + I.reset + 'Plan terugzetten naar standaard</button></li></ul>' +
    '<h3 class="over" style="margin-top:24px">' + I.trophy.replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px"') + ' Geheimen · ' + got + '/' + EGGS.length + '</h3>' +
    '<div class="eggs">' + EGGS.map(function (e) { var ok = S.eggs.indexOf(e[0]) >= 0; return '<div class="egg' + (ok ? ' got' : '') + '"><b>' + (ok ? e[1] + ' ' + esc(e[2]) : '🔒 ???') + '</b>' + esc(e[3]) + '</div>'; }).join('') + '</div>' +
    '<p class="small mute" style="margin-top:22px">Prijzen, tijden en regels zijn indicaties van december 2026: check altijd de officiële sites. Wat je invult blijft op je eigen telefoon. Werkt ook zonder bereik.</p></div>';
  openSheet(h);
}
function openPlate() {
  var h = '<div class="sh-pad sh-plain"><div class="over">Garage</div><h2 class="h1">Eigen nummerplaat</h2><p class="lead">Maximaal 7 tekens. Sommige teksten doen iets geks…</p>' +
    '<form class="plate-edit" id="plate-form"><input id="plate-in" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(S.plate) + '" aria-label="Tekst nummerplaat"><button class="btn pri" type="submit">Zet erop</button></form></div>';
  openSheet(h);
  setTimeout(function () { var i = $('#plate-in'); if (i) { i.focus(); i.select(); } }, 300);
}

/* ------------------------------------------------------------------ tabs & render */
var TABS = ['plan', 'dagen', 'garage', 'budget'];
var tab = 'plan';
function setTab(t, keepScroll) {
  if (TABS.indexOf(t) < 0) t = 'plan';
  var changed = t !== tab; tab = t;
  $$('.view').forEach(function (v) { v.classList.toggle('on', v.id === 'v-' + t); });
  $$('.nav button').forEach(function (b) { if (b.getAttribute('data-tab') === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  history.replaceState(history.state, '', '#' + t);
  render();
  if (changed && !keepScroll) window.scrollTo(0, 0);
}
function render() {
  buildPlan();
  if (tab === 'plan') renderPlan();
  if (tab === 'dagen') renderDays();
  if (tab === 'garage') renderGarage();
  if (tab === 'budget') renderBudget();
  renderCount();
}
function renderCount() {
  var now = new Date(), s = P.start, e = P.end, el = $('#count');
  var dd = Math.ceil((new Date(s.getFullYear(), s.getMonth(), s.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  if (dd > 0) el.innerHTML = 'nog <b>' + dd + '</b> ' + (dd === 1 ? 'nacht' : 'dagen');
  else if (now <= addD(e, 1)) el.innerHTML = 'dag <b>' + (1 - dd) + '</b>/' + P.total;
  else el.innerHTML = '<b>tot de volgende</b>';
}
function changed() { save(); render(); }

/* ------------------------------------------------------------------ events */
document.addEventListener('click', function (e) {
  var t = e.target, b;
  if ((b = t.closest('[data-tab]'))) { setTab(b.getAttribute('data-tab')); return; }
  if ((b = t.closest('[data-route]'))) {
    S.route = b.getAttribute('data-route'); changed();
    var rail = $('#rail'), i = Object.keys(R.routes).indexOf(S.route), w = rail.children[0].offsetWidth + 12;
    if (Math.abs(rail.scrollLeft - i * w) > 4) rail.scrollTo({ left: i * w, behavior: 'smooth' });
    return;
  }
  if ((b = t.closest('[data-step]'))) {
    var k = b.getAttribute('data-step'), v = S.n[k] + +b.getAttribute('data-d');
    if (v < LIM[k][0] || v > LIM[k][1]) return;
    S.n[k] = v; changed();
    var q = quips[k + '-' + v]; $('#quip').textContent = q || '';
    if (k === 'road' && v === LIM.road[0]) egg('speed');
    if (k === 'road' && v === LIM.road[1]) egg('slow');
    var nb = $('[data-step="' + k + '"][data-d="' + b.getAttribute('data-d') + '"]'); if (nb && !nb.disabled) nb.focus({ preventScroll: true });
    return;
  }
  if ((b = t.closest('[data-day]')) && !t.closest('#mapfull')) {
    openDay(+b.getAttribute('data-day')); return;
  }
  if ((b = t.closest('[data-seg-open]')) || ((b = t.closest('[data-seg]')) && !t.closest('#mapfull'))) { var f = P.days.filter(function (x) { return x.seg === 'sea'; })[0]; if (f) openDay(f.i); return; }
  if ((b = t.closest('[data-secret]')) && !t.closest('#mapfull')) { openSecret(b.getAttribute('data-secret')); return; }
  if ((b = t.closest('[data-jump]'))) { var g = $('#g-' + b.getAttribute('data-jump')); if (g) window.scrollTo({ top: g.getBoundingClientRect().top + scrollY - 110, behavior: 'smooth' }); return; }
  if ((b = t.closest('[data-gstep]'))) { gGo(gIdx + +b.getAttribute('data-gstep')); return; }
  if ((b = t.closest('[data-gdot]'))) { gGo(+b.getAttribute('data-gdot')); return; }
  if (t.closest('#g-pick')) {
    var c = R.cars[gIdx]; if (c.id === S.car) return;
    S.car = c.id; changed(); toast('🔑 ' + c.n + ' staat klaar in Seattle'); return;
  }
  if ((b = t.closest('[data-stay]'))) { S.stay = b.getAttribute('data-stay'); changed(); return; }
  if (t.closest('#sea-home')) { S.seaHome = !S.seaHome; changed(); return; }
  if ((b = t.closest('[data-todo]'))) {
    var id = b.getAttribute('data-todo'), ix = S.todo.indexOf(id);
    if (ix >= 0) S.todo.splice(ix, 1); else S.todo.push(id);
    save(); renderBudget(); return;
  }
  if (t.closest('#logo')) { logoTap(); return; }
  if (t.closest('#btn-share')) { share(); return; }
  if (t.closest('#btn-menu')) { openMenu(); return; }
  if ((b = t.closest('[data-act]'))) {
    var a = b.getAttribute('data-act');
    if (a === 'share') share();
    if (a === 'reset' && !b.dataset.sure) { b.dataset.sure = '1'; b.lastChild.textContent = 'Zeker weten? Tik nogmaals (geheimen en to-do’s blijven)'; setTimeout(function () { delete b.dataset.sure; b.lastChild.textContent = 'Plan terugzetten naar standaard'; }, 4000); return; }
    if (a === 'reset') {
      var keep = { todo: S.todo, eggs: S.eggs, plate: S.plate }; S = sanitize(Object.assign(JSON.parse(JSON.stringify(DEF)), keep)); save();
      $('#rail').innerHTML = ''; $('#g-rail').innerHTML = ''; closeTop(); render(); toast('Plan teruggezet');
    }
    return;
  }
  if (t.closest('#plate')) { openPlate(); return; }
  if ((b = t.closest('[data-copy]'))) {
    var u = b.getAttribute('data-copy');
    try { navigator.clipboard.writeText(u).then(function () { toast('🔗 Link gekopieerd'); }, function () { toast(u); }); } catch (er) { toast(u); }
    return;
  }
  if (t.closest('.sheet .x') || t.closest('#scrim')) { closeTop(); return; }
  if (t.closest('#map-open') || t.closest('#mapcard svg')) { openMap(); return; }
  if (t.closest('#map-close')) { closeTop(); return; }
  if (t.closest('#map-reset')) { FM.vb = fitVB(routeBounds(), innerWidth, innerHeight, 20); drawFull(); return; }
});
document.addEventListener('submit', function (e) {
  if (e.target.id !== 'plate-form') return;
  e.preventDefault();
  var v = $('#plate-in').value.toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 7) || DEF.plate;
  S.plate = v; save(); $('#plate-txt').textContent = v; closeTop();
  setTimeout(function () { if (!tryCode(v)) toast('Nieuwe plaat: ' + v); }, 350);
});
document.addEventListener('keydown', function (e) {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.m-pin')) { e.preventDefault(); mapTap(e.target); }
});
var ro = null;
window.addEventListener('resize', function () { clearTimeout(ro); ro = setTimeout(function () { if (tab === 'plan') renderMapCard(false); if ($('#mapfull').classList.contains('on')) drawFull(); if (tab === 'garage') { var r = $('#g-rail'); r.scrollLeft = gIdx * r.clientWidth; } }, 150); });
window.addEventListener('scroll', function () { $('.top').classList.toggle('scrolled', scrollY > 8); }, { passive: true });

/* ------------------------------------------------------------------ boot */
document.addEventListener('DOMContentLoaded', function () {
  // static icons
  $$('[data-i]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', I[el.getAttribute('data-i')]); });
  $('#hero-crew').innerHTML = R.crew.map(function (p) { return '<i style="background:' + p.color + '" title="' + esc(p.name) + '">' + p.name[0] + '</i>'; }).join('');
  var hsh = location.hash.replace('#', '');
  if (hsh.indexOf('p=') === 0) { if (readCode(hsh.slice(2))) setTimeout(function () { toast('📬 Gedeeld plan geladen'); }, 400); hsh = 'plan'; }
  setTab(hsh || 'plan', true);
  // service worker
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      reg.addEventListener('updatefound', function () {
        var w = reg.installing; if (!w) return;
        w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) toast('✨ Nieuwe versie geladen: ververs de app'); });
      });
    }).catch(function () {});
  }
});
})();
