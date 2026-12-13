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
    reset: '<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>', minimize: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    radio: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M7 8 17 3"/><circle cx="15.5" cy="14" r="2.5"/><path d="M6.5 12.5h4M6.5 15.5h4"/>',
    send: '<path d="M5 12h14M13 6l6 6-6 6"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',
    plane: '<path d="M10.2 21 12 15l6.5 1.8a1.5 1.5 0 0 0 .8-2.9L13 11.5 12.3 4a1.6 1.6 0 0 0-3.1.4L9.8 11 4 9.5 3 11l5.5 3L7 20z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', unlock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/>',
    bed: '<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>', down2: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'
  };
  var o = {};
  Object.keys(p).forEach(function (k) { o[k] = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p[k] + '</svg>'; });
  return o;
})();

/* ------------------------------------------------------------------ state */
var KEY = 'rt27:v4';
var LIM = { nyc: [0, 5], sea: [1, 5], road: [4, 14], sf: [1, 6] };
var LIMS = { road: [1, 3], sf: [1, 12] }; // stijl 'sprint': in 1–3 dagen naar San Francisco, daarna meer dagen in de stad
var STYLES = ['normal', 'basecamp', 'sprint'];
function limOf(k, s) { return s.style === 'sprint' && LIMS[k] ? LIMS[k] : LIM[k]; }
var SEGS = ['nyc', 'sea', 'road', 'sf'];
var DEF = { route: 'C', n: { nyc: 3, sea: 2, road: 8, sf: 3 }, car: 'ram', stay: 'mid', seaHome: true, plate: 'YALL 27', todo: [], eggs: [],
  dep: R.flights.out.date, ret: R.flights.back.date, lock: true, domBooked: false, rn: [], station: 'yall', mig: 0, style: 'normal', stayAt: {}, bbq: [], mine: [] };
var S = (function () {
  var s; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
  s = Object.assign(JSON.parse(JSON.stringify(DEF)), s || {});
  return sanitize(s);
})();
function sanitize(s) {
  if (!R.routes[s.route]) s.route = DEF.route;
  if (!carById(s.car)) s.car = DEF.car;
  if (['budget', 'mid', 'comfort'].indexOf(s.stay) < 0) s.stay = 'mid';
  if (STYLES.indexOf(s.style) < 0) s.style = 'normal';
  if (!s.stayAt || typeof s.stayAt !== 'object' || Array.isArray(s.stayAt)) s.stayAt = {};
  Object.keys(s.stayAt).forEach(function (k) { var v = Math.round(+s.stayAt[k]); if (v >= 1 && v <= 4 && k.length < 40) s.stayAt[k] = v; else delete s.stayAt[k]; });
  if (!Array.isArray(s.mine)) s.mine = [];
  s.mine = s.mine.filter(function (m) { return m && typeof m === 'object' && m.id && m.n; }).slice(0, 40).map(function (m) {
    var ll = Array.isArray(m.ll) && isFinite(m.ll[0]) && isFinite(m.ll[1]) ? [+m.ll[0], +m.ll[1]] : null;
    return { id: String(m.id).slice(0, 20), n: String(m.n).slice(0, 80), w: String(m.w || '').slice(0, 80), d: String(m.d || '').slice(0, 300), ll: ll, at: /^\d{4}-\d\d-\d\d$/.test(m.at) ? m.at : null, url: /^https:\/\//.test(m.url || '') ? String(m.url).slice(0, 400) : '' };
  });
  if (!Array.isArray(s.bbq)) s.bbq = [];
  s.bbq = s.bbq.filter(function (id) { return R.bbq.some(function (b) { return b.id === id; }); });
  Object.keys(LIM).forEach(function (k) { var L = limOf(k, s), v = +s.n[k]; if (!(v >= L[0] && v <= L[1])) v = Math.max(L[0], Math.min(L[1], DEF.n[k])); s.n[k] = Math.round(v); });
  if (!Array.isArray(s.todo)) s.todo = []; if (!Array.isArray(s.eggs)) s.eggs = []; if (!Array.isArray(s.rn)) s.rn = [];
  s.plate = String(s.plate || DEF.plate).toUpperCase().slice(0, 8);
  if ((s.mig || 0) < 2) { if (s.ret === '2027-05-09') s.ret = DEF.ret; s.mig = 2; } // KLM-boeking: terug op 7 mei
  if (!/^\d{4}-\d\d-\d\d$/.test(s.dep) || isNaN(pd(s.dep))) s.dep = DEF.dep;
  if (!/^\d{4}-\d\d-\d\d$/.test(s.ret) || isNaN(pd(s.ret))) s.ret = DEF.ret;
  var T = tripLen(s); if (T < minSum(s) || T > maxSum(s)) { s.dep = DEF.dep; s.ret = DEF.ret; }
  s.lock = s.lock !== false;
  if (s.lock && s.n.nyc < 1) s.n.nyc = 1;
  if (s.lock) fitTotal(s);
  if (s.todo.indexOf('t1') < 0 && !s.t1seen) { s.todo.push('t1'); s.t1seen = 1; } // oceaanticket is geboekt
  s.domBooked = !!s.domBooked;
  if (!R.stations.some(function (x) { return x.id === s.station; })) s.station = 'yall';
  return s;
}
/* fixed flight dates: the days of the four parts always add up to the trip */
function lim(k, s) { s = s || S; return k === 'nyc' && s.lock ? [1, LIM.nyc[1]] : limOf(k, s); }
function setStyle(st) { // switch travel style and move days between road and San Francisco
  if (STYLES.indexOf(st) < 0 || S.style === st) return false;
  var was = S.style; S.style = st;
  if (st === 'sprint') { S.prevRoad = S.n.road; var keep = Math.min(2, S.n.road); S.n.sf = Math.min(LIMS.sf[1], S.n.sf + S.n.road - keep); S.n.road = keep; }
  else if (was === 'sprint') { var want = Math.max(LIM.road[0], Math.min(LIM.road[1], S.prevRoad || DEF.n.road)), give = want - S.n.road; S.n.road = want; S.n.sf = Math.max(LIM.sf[0], Math.min(LIM.sf[1], S.n.sf - give)); }
  SEGS.forEach(function (k) { var L = lim(k); S.n[k] = Math.max(L[0], Math.min(L[1], S.n[k])); });
  if (S.lock) fitTotal(S);
  return true;
}
function tripLen(s) { return Math.round((pd(s.ret) - pd(s.dep)) / 864e5) + 1; }
function minSum(s) { return SEGS.reduce(function (a, k) { return a + lim(k, s)[0]; }, 0); }
function maxSum(s) { return SEGS.reduce(function (a, k) { return a + lim(k, s)[1]; }, 0); }
function sumN(s) { return SEGS.reduce(function (a, k) { return a + s.n[k]; }, 0); }
function fitTotal(s) {
  var T = tripLen(s), guard = 60;
  while (sumN(s) !== T && guard--) {
    var up = sumN(s) < T, done = false;
    // grow: road first, then SF, Seattle, New York. Shrink: keep cities at 2+ as long as possible
    var order = up ? [['road', 9], ['sf', 4], ['sea', 4], ['nyc', 4], ['road', 99], ['sf', 99], ['sea', 99], ['nyc', 99]]
                   : [['road', 6], ['sf', 2], ['sea', 2], ['nyc', 2], ['road', 0], ['sf', 0], ['sea', 0], ['nyc', 0]];
    for (var i = 0; i < order.length && !done; i++) {
      var k = order[i][0], L = lim(k, s), v = s.n[k];
      if (up && v < L[1] && v < order[i][1]) { s.n[k]++; done = true; }
      if (!up && v > L[0] && v > order[i][1]) { s.n[k]--; done = true; }
    }
    if (!done) break;
  }
}
function partner(k, d) { // which part gives (d=+1) or gets (d=-1) a day when k changes
  var pref = k === 'road' ? ['sf', 'sea', 'nyc'] : ['road', 'sf', 'sea', 'nyc'].filter(function (x) { return x !== k; });
  for (var pass = 0; pass < 2; pass++) {
    for (var i = 0; i < pref.length; i++) {
      var x = pref[i], L = lim(x), nv = S.n[x] - d;
      if (nv < L[0] || nv > L[1]) continue;
      if (pass === 0 && d > 0 && x !== 'road' && nv < 2) continue;
      if (pass === 0 && d > 0 && x === 'road' && nv < 5) continue;
      return x;
    }
  }
  return null;
}
function canStep(k, d) {
  var v = S.n[k] + d, L = lim(k); if (v < L[0] || v > L[1]) return false;
  return !S.lock || !!partner(k, d);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function poiLL(id) { var p = R.pois[id]; return p && p.ll; }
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
  '3-27': ['🧡', 'Koningsdag. Neem iets oranjes mee voor de foto.'],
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
var KMU = 4.88; // km per map unit (Seattle–San Francisco = 1.093 km)
function toLL(x, y) { var I = R.geo.inv, u = x - I.c[0], v = y - I.c[1], f = [1, u, v, u * u, v * v, u * v, u * u * u, v * v * v, u * u * v, u * v * v], a = 0, b = 0; for (var i = 0; i < 10; i++) { a += f[i] * I.lat[i]; b += f[i] * I.lon[i]; } return [a, b]; }
function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function place(town) { return R.places[town] || town; }
var PTS = {};
function dayPts(x) { // rough polyline of a day (all coordinates in its path)
  var key = x.id; if (PTS[key]) return PTS[key];
  var d = x.d, a = [], m = String(d.p || '').match(/-?\d+(\.\d+)?/g) || [];
  for (var i = 0; i + 1 < m.length; i += 2) a.push([+m[i], +m[i + 1]]);
  if (d.a) a.push(d.a); if (d.z) a.push(d.z);
  return (PTS[key] = a);
}
function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }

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
function mergeBest(list, pins) { // merge the two consecutive days with the least driving
  var best = -1, bh = 1e9;
  for (var i = 0; i < list.length - 1; i++) {
    if (pins && pins[list[i].d.town] >= 1) continue;
    var h = list[i].d.h + list[i + 1].d.h; if (h < bh) { bh = h; best = i; }
  }
  if (best < 0) return false;
  list.splice(best, 2, mergeDays(list[best], list[best + 1]));
  return true;
}
function roadDays(route, n, o) {
  o = o || S;
  var style = o.style || 'normal', pins = o.stayAt || {};
  if (style === 'sprint') return R.seq.sprint[Math.max(1, Math.min(3, n))].map(function (id) { return { id: id, d: R.days[id] }; });
  var r = R.routes[route], free = 0, used = {}, camp = style === 'basecamp';
  var list = r.days.map(function (id) { return { id: id, d: R.days[id] }; });
  function stayFor(town) { // the route's own extra day for this town, if there is one left
    for (var i = 0; i < r.extra.length; i++) {
      var e = r.extra[i];
      if (e.k === 'stay' && !used[e.id] && R.days[e.id].town === town && !list.some(function (x) { return x.id === e.id; })) { used[e.id] = 1; return { id: e.id, d: R.days[e.id], stay: true, bonus: true }; }
    }
    return null;
  }
  function extraDay(x) { return stayFor(x.d.town) || freeDay(x, ++free, camp); }
  function nightsAt(t) { var c = 0; list.forEach(function (x, k) { if (k < list.length - 1 && x.d.town === t) c++; }); return c; }
  function lastAt(t) { var j = -1; list.forEach(function (x, k) { if (k < list.length - 1 && x.d.town === t) j = k; }); return j; }
  function pinned(x, k) { return k < list.length - 1 && pins[x.d.town] >= 1; }
  if (camp) { // a few long drives, then a day out from the same bed
    var D = Math.max(2, Math.min(list.length, Math.ceil((n + 1) / 2)));
    while (list.length > D) mergeBest(list, null);
    var slots = list.slice(0, -1).map(function (x, k) { return k; }).sort(function (a, b) { return list[b].d.h - list[a].d.h; });
    var cnt = {};
    for (var j = 0; j < n - list.length && slots.length; j++) cnt[slots[j % slots.length]] = (cnt[slots[j % slots.length]] || 0) + 1;
    for (var k2 = list.length - 2; k2 >= 0; k2--) for (var c = 0; c < (cnt[k2] || 0); c++) list.splice(k2 + 1 + c, 0, extraDay(list[k2]));
  } else {
    r.extra.slice(0, Math.max(0, n - list.length)).forEach(function (e) {
      used[e.id] = 1;
      if (e.k === 'pre') {
        list.forEach(function (x) { if (e.swap && e.swap[x.id]) { x.id = e.swap[x.id]; x.d = R.days[x.id]; } });
        list.unshift({ id: e.id, d: R.days[e.id], bonus: true });
      } else {
        var i = -1; list.forEach(function (x, k) { if (x.id === e.after) i = k; });
        list.splice(i + 1, 0, { id: e.id, d: R.days[e.id], stay: true, bonus: true });
      }
    });
  }
  Object.keys(pins).forEach(function (t) { // fixed number of nights in a town
    var want = pins[t], guard = 12;
    if (lastAt(t) < 0) return;
    while (nightsAt(t) > want && guard--) {
      var j3 = -1; list.forEach(function (x, k) { if (k < list.length - 1 && x.d.town === t && isRest(x)) j3 = k; });
      if (j3 < 0) break; list.splice(j3, 1);
    }
    while (nightsAt(t) < want && guard--) { var at = lastAt(t); list.splice(at + 1, 0, extraDay(list[at])); }
  });
  var guard2 = 30;
  while (list.length < n && guard2--) {
    var bi = -1, bh2 = -1;
    for (var pass = 0; pass < 3 && bi < 0; pass++) {
      list.forEach(function (x, k) {
        if (k >= list.length - 1 || x.merged || x.free || x.d.h <= bh2) return;
        if (pass < 2 && pinned(x, k)) return;
        if (pass < 2 && list[k + 1] && list[k + 1].free) return;
        if (pass === 0 && isRest(list[k + 1])) return;
        bh2 = x.d.h; bi = k;
      });
    }
    if (bi < 0) break;
    list.splice(bi + 1, 0, extraDay(list[bi]));
  }
  guard2 = 40;
  while (list.length > n && guard2--) {
    var ri = -1, fi = -1;
    list.forEach(function (x, k) { if (pinned(x, k)) return; if (fi < 0 && x.free) fi = k; if (ri < 0 && isRest(x)) ri = k; });
    if (fi >= 0) ri = fi;
    if (ri >= 0) { list.splice(ri, 1); continue; }
    if (!mergeBest(list, pins)) mergeBest(list, null);
  }
  return list;
}
function freeDay(x, k, camp) {
  var d = x.d, town = d.town || 'onderweg';
  var ideas = (d.st || []).filter(function (id) { return R.pois[id]; }).slice(-4).map(function (id) { return R.pois[id].n + ': ' + R.pois[id].d; });
  return { id: 'free' + k + '-' + x.id, free: true, stay: true, bonus: true, d: {
    t: (camp ? 'Dag vanuit ' : 'Vrije dag in ') + town, s: camp ? 'Zelfde bed, rondrijden zonder koffers' : 'Uitslapen, was draaien en de omgeving in',
    b: [['Ideeën', ideas.length ? ideas : ['Geen plannen. Slaap uit en kijk wat er in de buurt is.']]],
    sl: (d.sl || town).replace(/\s*\(.*\)$/, '') + ' (extra nacht)', sx: '', n: [['tip', camp ? 'De koffers blijven in de kamer. Rijd een rondje langs wat je gisteren hebt overgeslagen.' : 'Vrije dag: koffers blijven staan en je rijdt hooguit een uurtje.']],
    mi: camp ? 60 : 20, h: camp ? 1.25 : 0.5, art: d.art, st: (d.st || []).slice(-4), a: d.z, z: d.z, town: d.town, p: '' } };
}
function sfDays(n) { // days in San Francisco: up to 6 written out, after that day trips and free days
  if (R.seq.sf[n]) return R.seq.sf[n].map(function (id) { return { id: id, d: R.days[id] }; });
  var L = R.seq.sf['6'].slice(0, -1).concat(R.seq.sfx.slice(0, n - 6)).map(function (id) { return { id: id, d: R.days[id] }; }), k = 0;
  while (L.length < n - 1) L.push({ id: 'sffree' + (++k), d: { t: 'Vrije dag in San Francisco', s: 'De stad in, of gewoon niks', sl: 'San Francisco', sx: '', n: [], mi: 0, h: 0, art: 'sanfrancisco', st: ['landsend'],
    b: [['Ideeën', ['Lands End: kliffenpad met uitzicht op de Golden Gate en de ruïnes van de Sutro Baths.', 'Met de ferry naar Sausalito of Angel Island.', 'Een wedstrijd van de Giants of de Warriors.']]] } });
  L.push({ id: 'f3', d: R.days.f3 });
  return L;
}
var P = null; // current plan cache
function buildPlan() {
  var n = S.n, out = [], date = pd(S.dep);
  function push(seg, id, d, ex) { out.push(Object.assign({ seg: seg, id: id, d: d, date: new Date(date), i: out.length }, ex || {})); date = addD(date, 1); }
  R.seq.nyc.slice(0, n.nyc).forEach(function (id) { push('nyc', id, R.days[id]); });
  var sea = R.seq.sea[n.sea].slice(); if (n.nyc === 0) sea[0] = 'ds';
  sea.forEach(function (id) { push('sea', id, R.days[id]); });
  var from = 'Seattle';
  roadDays(S.route, n.road).forEach(function (x) {
    push('road', x.id, x.d, { from: from, merged: !!x.merged, stay: !!x.stay, bonus: !!x.bonus, free: !!x.free });
    from = x.d.town || from;
  });
  sfDays(n.sf).forEach(function (x) { push('sf', x.id, x.d); });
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
  RADAR = null; BBQ = null; MINE = null;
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
function crewIcon(p) { return (p.role || '').split(' ')[0] || p.name[0]; }
function crewAms() { return R.crew.filter(function (p) { return p.id !== 'L'; }); }
function namesAms() { var n = crewAms().map(function (p) { return p.name; }); return n.length > 1 ? n.slice(0, -1).join(', ') + ' & ' + n[n.length - 1] : n.join(''); }
function costs() {
  var NA = crewAms().length, NT = R.crew.length;
  var C = R.cost, n = S.n, car = carById(S.car), fx = C.fx;
  var bigsur = P.days.some(function (x) { return x.id === 'fx1'; });
  var mi = P.mi + 80 + (bigsur ? 300 : 0), rent = n.road + (bigsur ? 1 : 0);
  var carC = (C.oneway + car.rate * rent) * (1 + C.taxPct / 100);
  var fuel = car.kwh ? mi * car.kwh * C.kwh : mi / car.mpg * C.gas;
  var fees = 0; P.road.forEach(function (x) { (x.d.fees || (x.d.fee ? [x.d.fee] : [])).forEach(function (f) { fees += f[1]; }); });
  var parks = Math.min(fees, C.pass);
  var nyc = n.nyc * C.nycNight, sea = S.seaHome ? 0 : n.sea * C.seaNight, road = (n.road - 1) * C.road[S.stay], sf = n.sf * C.sf[S.stay];
  var shared = carC + fuel + parks + C.tolls + road + sf + sea;
  var daysJC = P.total - 1, daysL = n.nyc > 0 ? P.total - 1 : n.sea + n.road + n.sf, buf = 1 + C.buffer / 100;
  var flJC = C.ocean + (n.nyc > 0 ? C.ns : 0);
  var food = C.food + C.act;
  var jc = (nyc / NT + shared / NT + food * daysJC) / fx * buf + flJC;
  var flL = C.laurens + (n.nyc > 0 ? C.lny + C.ns : 0);
  var l = ((n.nyc > 0 ? nyc / NT : 0) + shared / NT + food * daysL) / fx * buf + flL;
  var rows = [
    ['✈️ Vluchten', 'KLM heen en terug' + (n.nyc > 0 ? ', New York → Seattle en de vluchten van Laurens' : ' en de terugvlucht van Laurens'), (flJC * NA + flL), true],
    ['🛻 Huurauto', car.n + ' · ' + plural(rent, 'dag', 'dagen') + ', one-way en belastingen', carC / fx],
    [car.kwh ? '⚡ Stroom' : '⛽ Benzine', '± ' + nf(km(mi)) + ' km', fuel / fx],
    ['🛏️ Onderweg', plural(n.road - 1, 'nacht', 'nachten') + ' · ' + { budget: 'motels', mid: 'hotels', comfort: 'lodges & B&B’s' }[S.stay], road / fx],
    ['🌉 San Francisco', plural(n.sf, 'nacht', 'nachten'), sf / fx],
    n.nyc ? ['🗽 New York', plural(n.nyc, 'nacht', 'nachten') + ' · met z’n vieren', nyc / fx] : null,
    ['☕ Seattle', S.seaHome ? 'Bij Laurens: gratis' : plural(n.sea, 'nacht', 'nachten') + ' hotel', sea / fx],
    ['🏞️ Parken', fees > C.pass ? 'Jaarpas (America the Beautiful)' : 'Losse toegang', parks / fx],
    ['🍔 Eten & doen', '± $' + food + ' p.p. per dag, incl. fooi', food * (daysJC * NA + daysL) / fx],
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
  return { rent: rentC / C.fx, fuel: fuel / C.fx, total: (rentC + fuel) / C.fx, pp: (rentC + fuel) / C.fx / R.crew.length };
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
  // redneck radar picks
  radar().forEach(function (o) {
    if (!o.checked) return;
    s += '<g class="m-rn" data-rn-open="' + o.it.id + '" role="button" aria-label="' + esc(o.it.n) + '"><circle cx="' + o.it.xy[0] + '" cy="' + o.it.xy[1] + '" r="' + 7 * k + '"/><text x="' + o.it.xy[0] + '" y="' + o.it.xy[1] + '" style="font-size:' + 9 * k + 'px">' + o.it.e + '</text></g>';
  });
  mineRadar().forEach(function (o) {
    if (!o.xy || o.far) return;
    s += '<g class="m-rn" data-day="' + o.x.i + '" role="button" aria-label="' + esc(o.it.n) + '"><circle cx="' + o.xy[0] + '" cy="' + o.xy[1] + '" r="' + 7 * k + '"/><text x="' + o.xy[0] + '" y="' + o.xy[1] + '" style="font-size:' + 9 * k + 'px">📍</text></g>';
  });
  bbqRadar().forEach(function (o) {
    if (!o.checked || !o.it.xy) return;
    s += '<g class="m-rn" data-bbq-open="' + o.it.id + '" role="button" aria-label="' + esc(o.it.n) + '"><circle cx="' + o.it.xy[0] + '" cy="' + o.it.xy[1] + '" r="' + 7 * k + '"/><text x="' + o.it.xy[0] + '" y="' + o.it.xy[1] + '" style="font-size:' + 9 * k + 'px">' + o.it.e + '</text></g>';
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
  if (opt.pb) s += '<g id="pb"></g>';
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
function openMap(play) {
  var el = $('#mapfull'); el.classList.add('on'); FM.el = el;
  FM.vb = fitVB(routeBounds(), innerWidth, innerHeight, 20);
  drawFull();
  pushLayer('map');
  if (play) setTimeout(pbStart, 350);
}
function drawFull() {
  var svg = FM.el.querySelector('svg'), h = innerHeight;
  svg.setAttribute('viewBox', FM.vb.join(' '));
  svg.innerHTML = mapSVG({ k: FM.vb[3] / h, id: 'f', pb: true });
  svg.classList.toggle('pbmode', PB.on || PB.done);
  if (PB.on || PB.done) pbDraw();
}
function closeMap() { pbStop(); $('#mapfull').classList.remove('on'); }

/* route playback: a little car drives the whole trip */
var PB = { on: false, done: false, i: 0, t: 0, last: 0, raf: 0, el: [] };
function pbStart() {
  if (!GEO) geoPath('M0 0L1 1');
  PB.el = P.road.map(function (x) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    el.setAttribute('d', x.d.p || ('M' + (x.d.a || END).join(' ') + 'L' + (x.d.z || END).join(' '))); GEO.appendChild(el);
    return { el: el, len: el.getTotalLength() || 0.001, x: x };
  });
  PB.on = true; PB.done = false; PB.i = 0; PB.t = 0; PB.last = performance.now();
  FM.vb = fitVB(routeBounds(), innerWidth, innerHeight, 20); drawFull();
  $('#map-play').innerHTML = I.pause; $('#map-play').setAttribute('aria-label', 'Pauzeer');
  $('#pb-cap').classList.add('on'); pbCap();
  cancelAnimationFrame(PB.raf); PB.raf = requestAnimationFrame(pbFrame);
}
function pbDur(x) { return x.d.h <= 1.5 ? 600 : 800 + x.d.h * 170; }
function pbFrame(now) {
  if (!PB.on) return;
  var dt = Math.min(64, now - PB.last); PB.last = now;
  var cur = PB.el[PB.i]; PB.t += dt / pbDur(cur.x);
  if (PB.t >= 1.25) { // 0.25 = short stop at the night's town
    PB.i++; PB.t = 0;
    if (PB.i >= PB.el.length) { PB.i = PB.el.length - 1; PB.t = 1; PB.on = false; PB.done = true; pbDraw(); pbCap(true); $('#map-play').innerHTML = I.play; $('#map-play').setAttribute('aria-label', 'Speel de route af'); egg('playback'); return; }
    pbCap();
  }
  pbDraw();
  PB.raf = requestAnimationFrame(pbFrame);
}
function pbDraw() {
  var g = document.getElementById('pb'); if (!g || !PB.el.length) return;
  var k = FM.vb[3] / innerHeight, cur = PB.el[PB.i], t = Math.min(1, PB.t), done = '';
  for (var j = 0; j < PB.i; j++) done += (PB.el[j].x.d.p || '') + ' ';
  var q = cur.el.getPointAtLength(cur.len * t), car = carById(S.car), em = car.kwh ? '⚡' : car.id === 'ram' ? '🛻' : car.id === 'jeep' ? '🚙' : '🚐';
  var n = Math.max(2, Math.ceil(48 * t)), part = 'M';
  for (var s = 0; s <= n; s++) { var pp = cur.el.getPointAtLength(cur.len * t * s / n); part += (s ? 'L' : '') + pp.x.toFixed(2) + ' ' + pp.y.toFixed(2); }
  g.innerHTML = '<path class="pb-done" d="' + done + '"/><path class="pb-cur" d="' + part + '"/>' +
    '<circle class="pb-car" cx="' + q.x + '" cy="' + q.y + '" r="' + 10 * k + '"/><text class="pb-em" x="' + q.x + '" y="' + q.y + '" style="font-size:' + 12 * k + 'px">' + em + '</text>';
}
function pbCap(end) {
  var c = $('#pb-cap');
  if (end) { c.innerHTML = '<small>Aangekomen · ' + fD(P.road[P.road.length - 1].date) + '</small><b>🏁 San Francisco</b><span>' + plural(P.road.length, 'dag', 'dagen') + ' · ' + hrs(P.h) + ' rijden · ' + nf(km(P.mi)) + ' km</span>'; return; }
  var x = PB.el[PB.i].x;
  c.innerHTML = '<small>Dag ' + (x.i + 1) + ' · ' + fD(x.date) + '</small><b>' + esc(x.from) + ' → ' + esc(x.d.town || 'San Francisco') + '</b><span>' + (x.d.h <= 1.5 ? 'Rustdag' : hrs(x.d.h) + ' · ' + nf(km(x.d.mi)) + ' km') + '</span>';
}
function pbStop() { PB.on = false; PB.done = false; cancelAnimationFrame(PB.raf); PB.el.forEach(function (o) { if (o.el.parentNode) o.el.parentNode.removeChild(o.el); }); PB.el = []; var c = $('#pb-cap'); if (c) c.classList.remove('on'); var b = $('#map-play'); if (b) { b.innerHTML = I.play; b.setAttribute('aria-label', 'Speel de route af'); } var sv = $('#mapfull svg'); if (sv) sv.classList.remove('pbmode'); }
function pbToggle() {
  if (PB.on) { PB.on = false; cancelAnimationFrame(PB.raf); $('#map-play').innerHTML = I.play; return; }
  if (PB.done || !PB.el.length) { pbStop(); pbStart(); return; }
  PB.on = true; PB.last = performance.now(); $('#map-play').innerHTML = I.pause; PB.raf = requestAnimationFrame(pbFrame);
}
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
        if (hit && hit.closest && (hit.closest('[data-day]') || hit.closest('[data-secret]') || hit.closest('[data-seg]') || hit.closest('[data-rn-open]') || hit.closest('[data-bbq-open]'))) { mapTap(hit); return; }
        if (now - lastTap < 300) { zoomAt(2, e.clientX, e.clientY); redraw(); lastTap = 0; } else lastTap = now;
      }
    }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); redraw(); }, { passive: false });
  });
})();
function mapTap(t) {
  var d = t.closest('[data-day]'), s = t.closest('[data-secret]'), sg = t.closest('[data-seg]'), rn = t.closest('[data-rn-open]');
  var bq = t.closest('[data-bbq-open]');
  if (rn) openRn(rn.getAttribute('data-rn-open'));
  else if (bq) openBbq(bq.getAttribute('data-bbq-open'));
  else if (d) openDay(+d.getAttribute('data-day'));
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
function firstOf(seg) { for (var i = 0; i < P.days.length; i++) if (P.days[i].seg === seg) return P.days[i]; return null; }
function domDate() { var f = firstOf('sea'); return f ? f.date : null; }
function renderFlights() {
  var n = S.n, dd = domDate(), back = pd(S.ret);
  var rows = [
    [I.plane, 'AMS → ' + (n.nyc ? 'NYC' : 'SEA'), fD(pd(S.dep)) + (S.dep === R.flights.out.date ? ' · ' + R.flights.out.dep : ''), '<span class="ok">✓ geboekt</span>'],
    n.nyc ? [I.plane, 'NYC → SEA', dd ? fD(dd) : '', S.domBooked ? '<span class="ok">✓ geboekt</span>' : '<span class="todo-b">nog boeken</span>'] : null,
    [I.plane, 'SFO → AMS', fD(back) + (S.ret === R.flights.back.date ? ' · ' + R.flights.back.dep : ''), '<span class="ok">✓ geboekt</span>']
  ].filter(Boolean);
  $('#flights').innerHTML = rows.map(function (r) { return '<span class="fl"><i>' + r[0] + '</i><b>' + r[1] + '</b><small>' + r[2] + '</small>' + r[3] + '</span>'; }).join('') + '<span class="go">' + I.right + '</span>';
}
function renderDuration() {
  var n = S.n;
  renderFlights();
  $('#total').innerHTML = '<span class="big">' + P.total + '</span><span class="unit">dagen weg · ' + fRange(P.start, P.end) + '</span>' +
    '<button class="lockchip' + (S.lock ? ' on' : '') + '" id="lock" aria-pressed="' + S.lock + '">' + (S.lock ? I.lock + 'Vast' : I.unlock + 'Vrij') + '</button>';
  $('#tbar').innerHTML = segBar(false);
  $('#truler').innerHTML = '<span>' + fD(P.start) + '</span><span>' + fD(P.end) + '</span>';
  var rows = [
    ['nyc', 'New York', n.nyc ? 'Met z’n vieren · ' + plural(n.nyc, 'nacht', 'nachten') : 'Overslaan: rechtstreeks naar Seattle'],
    ['sea', 'Seattle', 'Logeren bij Laurens'],
    ['road', 'Roadtrip', hrs(P.h) + ' rijden · ' + nf(km(P.mi)) + ' km'],
    ['sf', 'San Francisco', 'Laatste dag = vliegdag naar huis']
  ];
  $('#steps').innerHTML = rows.map(function (r) {
    var k = r[0], v = n[k];
    return '<div class="step card" data-row="' + k + '"><span class="dot" style="background:' + SEG[k].c + '"></span><div class="lb">' + r[1] + '<small>' + esc(r[2]) + '</small></div>' +
      '<div class="stepper"><button data-step="' + k + '" data-d="-1" aria-label="' + r[1] + ': dag minder"' + (canStep(k, -1) ? '' : ' disabled') + '>' + I.minus + '</button>' +
      '<output aria-live="polite">' + v + '</output><button data-step="' + k + '" data-d="1" aria-label="' + r[1] + ': dag meer"' + (canStep(k, 1) ? '' : ' disabled') + '>' + I.plus + '</button></div></div>';
  }).join('');
  renderStyles();
  $('#lock-note').textContent = S.lock ? 'Vluchten liggen vast: geef je ergens een dag bij, dan schuift er elders een dag af. De route past zich vanzelf aan.' : 'Vrij plannen: de terugreisdatum schuift mee.';
  renderSuggest();
}
function routeLoad(k) { var rd = roadDays(k, S.n.road), h = 0, mx = 0; rd.forEach(function (x) { h += x.d.h; mx = Math.max(mx, x.d.h); }); return { h: h, mx: mx, merged: rd.filter(function (x) { return x.merged; }).length }; }
function renderSuggest() {
  var cur = routeLoad(S.route), best = null, el = $('#suggest');
  if (cur.mx > 7.5) Object.keys(R.routes).forEach(function (k) { if (k === S.route) return; var l = routeLoad(k); if (l.mx <= 7 && (!best || l.mx < best.l.mx)) best = { k: k, l: l }; });
  el.innerHTML = best ? '<span>Met ' + plural(S.n.road, 'rijdag', 'rijdagen') + ' heb je op deze route een dag van <b>' + hrs(cur.mx) + '</b>. <b>' + esc(R.routes[best.k].name) + '</b> blijft onder de ' + hrs(Math.ceil(best.l.mx)) + ' per dag.</span><button class="btn" data-route="' + best.k + '">Wissel</button>' : '';
  el.hidden = !best;
}
function stops() { // every place you sleep, in order
  var L = [], n = S.n;
  if (n.nyc) { var f = firstOf('nyc'); L.push({ key: 'nyc', town: 'New York', pl: place('New York'), nights: n.nyc, from: f.date, days: P.days.filter(function (x) { return x.seg === 'nyc'; }), art: 'nyc', adults: R.crew.length, seg: 'nyc' }); }
  var s0 = firstOf('sea');
  L.push({ key: 'sea', town: 'Seattle', pl: place('Seattle'), nights: n.sea, from: s0.date, days: P.days.filter(function (x) { return x.seg === 'sea'; }), art: 'seattle', adults: R.crew.length, seg: 'sea', home: S.seaHome });
  P.groups.forEach(function (g, i) {
    if (g.end) return;
    L.push({ key: 'g' + i, gi: i, town: g.town, pl: place(g.town), nights: g.nights, from: g.days[0].date, days: g.days, art: g.days[0].d.art, adults: R.crew.length, seg: 'road', g: g, sl: g.days[g.days.length - 1].d });
  });
  var last = P.road[P.road.length - 1];
  L.push({ key: 'sf', town: 'San Francisco', pl: place('San Francisco'), nights: n.sf, from: last.date, days: [last].concat(P.days.filter(function (x) { return x.seg === 'sf'; })), art: 'sanfrancisco', adults: R.crew.length, seg: 'sf', end: true, g: P.groups[P.groups.length - 1] });
  return L;
}
function renderStops() {
  var h = '', num = 0;
  stops().forEach(function (st) {
    var badge = st.seg === 'nyc' ? 'NY' : st.seg === 'sea' ? 'S' : st.end ? '★' : ++num;
    var leg = '';
    if (st.g) {
      var lg = st.g.leg, lh = lg.d.h, cls = lenClass(lh);
      leg = '<div class="leg ' + (cls === 'bad' ? 'xlong' : cls === 'warn' ? 'long' : '') + '">↓ ' + (lh <= 1.5 ? 'Geen rijdag' : hrs(lh) + ' rijden · ' + nf(km(lg.d.mi)) + ' km' + (lg.merged ? ' · twee etappes' : '')) + '</div>';
    } else if (st.seg === 'sea' && S.n.nyc) leg = '<div class="leg">✈️ ' + fD(st.from) + ' · New York → Seattle</div>';
    var sub = fD(st.from) + (st.nights > 1 ? ' – ' + fD(addD(st.from, st.nights)) : '');
    var right = st.seg === 'sea' && st.home ? 'bij Laurens' : st.seg === 'nyc' ? 'hotel' : st.end ? 'tot de vlucht' : '';
    h += '<li>' + leg + '<button class="stop ' + (st.seg === 'nyc' ? 'nyc' : st.seg === 'sea' ? 'start' : st.end ? 'end' : '') + '" data-stop="' + st.key + '"><span class="n">' + badge + '</span>' +
      '<span class="nm">' + esc(st.town) + (S.stayAt[st.town] && st.seg === 'road' ? ' 📌' : '') + '<small>' + sub + '</small></span><span class="nights"><b>' + plural(st.nights, 'nacht', 'nachten') + '</b>' + right + '</span></button></li>';
  });
  $('#stops').innerHTML = h;
  $('#route-gm').href = routeGm();
  var long = P.road.filter(function (x) { return x.d.h > 5.5; }).length;
  $('#map-legend').innerHTML = '<span class="pill"><b>' + plural(S.n.road, 'dag', 'dagen') + '</b> op de weg</span><span class="pill"><b>' + hrs(P.h) + '</b> rijden</span>' + (long ? '<span class="pill warn">' + plural(long, 'lange dag', 'lange dagen') + '</span>' : '');
}
function routeGm() {
  var towns = P.groups.filter(function (g) { return !g.end; }).map(function (g) { var d = g.days[0].d; return d.gm ? d.gm[2] : place(g.town); });
  return gmUrl(['Seattle, WA', towns.slice(0, 9), 'San Francisco, CA']);
}
function renderTiles() {
  var c = carById(S.car), ct = carTrip(c), k = costs();
  $('#tiles').innerHTML =
    '<button class="tile card press" data-tab="garage"><img src="' + img('car-' + c.art) + '" alt="" loading="lazy"><span class="k">Wagen</span><span class="v" style="font-size:20px">' + esc(c.n) + '</span><span class="s">' + eur(ct.pp) + ' p.p. incl. ' + (c.kwh ? 'stroom' : 'benzine') + '</span></button>' +
    '<button class="tile card press" data-tab="budget"><span class="k">Budget p.p.</span><span class="v">' + eur(k.jc) + '</span><span class="s">' + esc(namesAms()) + ', alles incl. vluchten</span><span class="v" style="font-size:22px;margin-top:8px">' + eur(k.l) + '</span><span class="s">Laurens, vanaf Seattle</span><span class="go">' + I.right + '</span></button>';
}
var lastRouteDrawn = null;
function renderPlan() {
  renderHero(); renderRoutes(); renderDuration(); renderStops(); renderRadar(); renderBbq(); renderMine(); renderSaved(); renderTiles();
  if (S.style === 'sprint') $('#proscons').insertAdjacentHTML('afterbegin', '<div class="note"><span class="ic">🏁</span><span>Reisstijl <b>Snel naar SF</b>: je rijdt de I-5 en de route hieronder telt pas weer als je terugschakelt (Plan › Tijd).</span></div>');
  var key = S.route + S.n.road + S.style + JSON.stringify(S.stayAt);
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
function stationFor(seg) { return R.stations.filter(function (s) { return s.seg === seg; })[0]; }
function openDay(i, dir) {
  var x = P.days[i]; if (!x) return;
  var d = x.d, h = '';
  h += '<div class="sh-hero"><img src="' + img(d.art) + '" alt=""></div><div class="sh-head"><div class="over">Dag ' + (i + 1) + ' · ' + fDL(x.date) + '</div><h2 class="h1">' + esc(dayTitle(x)) + '</h2><p class="lead">' + esc(daySub(x)) + '</p></div><div class="sh-pad">';
  var pills = '<span class="pill" style="background:' + SEG[x.seg].c + ';color:#111"><b style="color:#111">' + SEG[x.seg].e + ' ' + SEG[x.seg].n + '</b></span>';
  if (x.seg === 'road' && x.d.h > 1.5) pills += '<span class="pill ' + lenClass(d.h) + '"><b>' + hrs(d.h) + '</b> rijden</span><span class="pill"><b>' + nf(km(d.mi)) + '</b> km</span>';
  var stn = stationFor(x.seg); if (stn) pills += '<button class="pill radio-pill" data-station="' + stn.id + '">📻 ' + esc(stn.f + ' ' + stn.n) + '</button>';
  h += '<div class="pills" style="margin-top:14px">' + pills + '</div>';
  var hol = HOL[x.date.getMonth() + '-' + x.date.getDate()];
  if (hol) h += '<div class="note hol"><span class="ic">' + hol[0] + '</span><span>' + esc(hol[1]) + '</span></div>';
  if (x.merged) h += '<div class="note warn"><span class="ic">⚠️</span><span>Lange dag: ± ' + hrs(d.h) + ' achter het stuur. Met een dag extra op de weg (tab Plan) wordt dit weer twee rustiger dagen.</span></div>';
  if (d.parts) d.parts.forEach(function (p, k) { h += '<h3 class="over" style="margin:22px 0 -6px">Etappe ' + (k + 1) + ' · ' + esc(p.t) + '</h3>' + blocksHTML(p.b); });
  else h += blocksHTML(d.b);
  var notes = d.parts ? [].concat.apply([], d.parts.map(function (p) { return p.n; })) : d.n;
  notes.forEach(function (n) { h += '<div class="note' + (n[0] === 'warn' ? ' warn' : '') + '"><span class="ic">' + (NOTE[n[0]] || '💡') + '</span><span>' + esc(n[1]) + '</span></div>'; });
  if (x.seg === 'sea' && S.n.nyc && x === firstOf('sea')) h += '<div class="note' + (S.domBooked ? '' : ' warn') + '"><span class="ic">✈️</span><span>' + (S.domBooked ? 'Binnenlandse vlucht naar Seattle is geboekt.' : 'Binnenlandse vlucht New York → Seattle nog boeken.') + ' <button class="link inline" data-act="flights">Vluchten</button></span></div>';
  var rn = radar().filter(function (r) { return !r.far && r.x.i === i; });
  if (rn.length) h += '<h3 class="over" style="margin:22px 0 2px">🤠 Redneck Radar</h3><div class="rn-list">' + rn.map(rnRow).join('') + '</div>';
  var bq = bbqRadar().filter(function (o) { return !o.far && o.x.i === i; });
  if (bq.length) h += '<h3 class="over" style="margin:22px 0 2px">🍖 BBQ</h3><div class="rn-list">' + bq.map(bbqRow).join('') + '</div>';
  var mn = mineRadar().filter(function (o) { return o.x && o.x.i === i; });
  if (mn.length) h += '<h3 class="over" style="margin:22px 0 2px">📍 Eigen stops</h3><div class="rn-list">' + mn.map(mineRow).join('') + '</div>';
  var sk = stops().filter(function (st) { return x.date >= st.from && x.date < addD(st.from, st.nights); })[0];
  if (d.sl) h += '<button class="sleep" ' + (sk ? 'data-stop="' + sk.key + '"' : '') + '><span class="ic">🛏️</span><span><b>' + esc(d.sl) + '</b><small>' + esc(d.sx || '') + '</small></span>' + (sk ? '<span class="go">Hotels ' + I.right + '</span>' : '') + '</button>';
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
    (i < P.days.length - 1 ? '<button class="btn" data-day="' + (i + 1) + '">' + fD(P.days[i + 1].date) + ' ' + I.right + '</button>' : '<span></span>') + '</div><p class="swipe-hint">Swipe naar links of rechts voor de volgende dag</p></div>';
  openSheet(h, { type: 'day', i: i }, dir);
}
function openSecret(id) {
  var s = R.secrets.filter(function (x) { return x.id === id; })[0]; if (!s) return;
  var h = (s.img ? '<div class="sh-hero"><img src="' + img(s.img) + '" alt=""></div><div class="sh-head">' : '<div class="sh-pad sh-plain">') +
    '<div class="over">Geheim gevonden</div><h2 class="h1">' + esc(s.t) + '</h2><p class="lead" style="color:#dcdae3">' + esc(s.d) + '</p></div>';
  openSheet(h);
  egg(id);
}

/* ------------------------------------------------------------------ stop sheet (hotels) */
function stopByKey(k) { return stops().filter(function (x) { return x.key === k; })[0]; }
function hotelLinks(st) {
  var ci = iso(st.from), co = iso(addD(st.from, st.nights));
  return [
    ['Booking.com', 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(st.pl) + '&checkin=' + ci + '&checkout=' + co + '&group_adults=' + st.adults + '&no_rooms=1&group_children=0'],
    ['Airbnb', 'https://www.airbnb.com/s/' + encodeURIComponent(st.pl.replace(/, /g, '--').replace(/ /g, '-')) + '/homes?checkin=' + ci + '&checkout=' + co + '&adults=' + st.adults],
    ['Google Maps', 'https://www.google.com/maps/search/' + encodeURIComponent('hotels in ' + st.pl)]
  ];
}
function miniDay(x) {
  return '<button class="mday" data-day="' + x.i + '"><span class="dt"><b>' + x.date.getDate() + '</b><i>' + MO[x.date.getMonth()] + '</i></span><span><b>' + esc(dayTitle(x)) + '</b><small>' + esc(daySub(x)) + '</small></span>' + I.right + '</button>';
}
function openStop(key) {
  var st = stopByKey(key); if (!st) return;
  var co = addD(st.from, st.nights), h = '';
  h += '<div class="sh-hero"><img src="' + img(st.art) + '" alt=""></div><div class="sh-head"><div class="over">Slaapplek · ' + plural(st.nights, 'nacht', 'nachten') + '</div><h2 class="h1">' + esc(st.town) + '</h2>' +
    '<p class="lead">In ' + fD(st.from) + ' · uit ' + fD(co) + ' · ' + plural(st.adults, 'persoon', 'personen') + '</p></div><div class="sh-pad">';
  var tip = st.seg === 'nyc' ? [R.days.d1.sl, R.days.d1.sx] : st.seg === 'sea' ? ['Bij Laurens', S.seaHome ? 'Gratis, en Laurens weet waar je moet eten' : 'Jullie kozen in Budget voor een hotel'] : st.sl ? [st.sl.sl, st.sl.sx] : null;
  if (tip) h += '<div class="sleep"><span class="ic">🛏️</span><span><b>' + esc(tip[0]) + '</b><small>' + esc(tip[1] || '') + '</small></span></div>';
  var links = hotelLinks(st).map(function (l, i) { return '<a class="btn' + (i ? '' : ' pri') + '" href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('');
  if (st.seg === 'sea' && S.seaHome) h += '<details class="hl"><summary>Toch een hotel zoeken?' + I.down + '</summary><div class="hotels">' + links + '</div></details>';
  else h += '<h3 class="over" style="margin:22px 0 10px">Zoek een slaapplek</h3><div class="hotels">' + links + '</div><p class="small mute" style="margin:8px 0 0">Data en aantal personen staan al ingevuld. Kies gratis annuleren, dan kun je later nog schuiven.</p>';
  h += '<div class="sh-actions"><a class="btn block" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(st.pl) + '" target="_blank" rel="noopener">' + I.nav + ' Navigeer naar ' + esc(st.town) + '</a></div>';
  if (st.seg === 'road' && !st.end && S.style !== 'sprint') {
    var pin = S.stayAt[st.town];
    h += '<h3 class="over" style="margin:24px 0 8px">Nachten hier</h3><div class="step card"><div class="lb">' + esc(st.town) + '<small>' + (pin ? 'Vast op ' + plural(pin, 'nacht', 'nachten') + '. Je totaal aantal dagen onderweg blijft gelijk.' : 'Automatisch. Kies zelf, dan schuift de rest van de route mee.') + '</small></div>' +
      '<div class="stepper"><button data-pin="' + esc(st.town) + '" data-d="-1" aria-label="Nacht minder"' + (st.nights > 1 ? '' : ' disabled') + '>' + I.minus + '</button><output>' + st.nights + '</output><button data-pin="' + esc(st.town) + '" data-d="1" aria-label="Nacht meer"' + (st.nights < 4 ? '' : ' disabled') + '>' + I.plus + '</button></div></div>' +
      (pin ? '<button class="link" data-pin-reset="' + esc(st.town) + '" style="margin-top:8px">Terug naar automatisch</button>' : '');
  }
  h += '<h3 class="over" style="margin:24px 0 4px">Dagen hier</h3><div class="mdays">' + st.days.map(miniDay).join('') + '</div>';
  var ids = st.days.map(function (x) { return x.i; }), rn = radar().filter(function (r) { return !r.far && ids.indexOf(r.x.i) >= 0; });
  if (rn.length) h += '<h3 class="over" style="margin:24px 0 4px">🤠 Redneck Radar</h3><div class="rn-list">' + rn.map(rnRow).join('') + '</div>';
  h += '</div>';
  openSheet(h, { type: 'stop', key: key });
}

/* ------------------------------------------------------------------ redneck radar */
var RADAR = null;
function dateOk(it, d) {
  var s = iso(d);
  if (it.win) return s >= it.win[0] && s <= it.win[1];
  if (it.dow) return it.dow.indexOf(d.getDay()) >= 0 && (!it.from || s >= it.from);
  return true;
}
function minDistRoute(k, xy) {
  var m = 1e9; roadDays(k, S.n.road).forEach(function (x) { dayPts(x).forEach(function (q) { m = Math.min(m, dist(q, xy)); }); });
  return m * KMU;
}
function radar() {
  if (RADAR) return RADAR;
  var tripA = iso(P.start), tripB = iso(P.end);
  RADAR = R.redneck.map(function (it) {
    var c = [];
    P.days.forEach(function (x) {
      if (x.seg === 'home' || x.seg === 'nyc') return;
      var pts = x.seg === 'sea' ? [START] : x.seg === 'sf' ? [END] : dayPts(x), m = 1e9;
      pts.forEach(function (q) { m = Math.min(m, dist(q, it.xy)); });
      c.push({ x: x, km: m * KMU });
    });
    var min = Math.min.apply(null, c.map(function (o) { return o.km; }));
    c = c.filter(function (o) { return o.km <= min + 15; });
    var dated = !!(it.win || it.dow), hit = dated ? c.filter(function (o) { return dateOk(it, o.x.date); })[0] : null;
    var pick = hit || c.filter(function (o) { return !((o.x.seg === 'sea' && o.x === firstOf('sea')) || o.x.id === 'f3'); })[0] || c[0];
    var o = { it: it, x: pick.x, km: pick.km, far: pick.km > 80, status: dated ? (hit ? 'ok' : 'off') : 'any', checked: S.rn.indexOf(it.id) >= 0 };
    if (o.status === 'off') {
      if (it.win) o.why = (it.win[1] < tripA || it.win[0] > tripB ? 'Valt buiten jullie reis' : 'Jullie zijn hier op ' + fD(pick.x.date));
      else o.why = 'Alleen op ' + it.dow.map(function (d) { return WDL[d]; }).join(', ').replace(/, ([^,]*)$/, ' en $1') + ' · jullie zijn hier op een ' + WDL[pick.x.date.getDay()];
    }
    if (o.far) { var alt = null; Object.keys(R.routes).forEach(function (k) { if (k !== S.route && !alt && minDistRoute(k, it.xy) < 30) alt = k; }); o.alt = alt; }
    return o;
  });
  var rank = { ok: 0, any: 1, off: 2 };
  RADAR.sort(function (a, b) { return (a.far - b.far) || (rank[a.status] - rank[b.status]) || (a.x.i - b.x.i) || (a.km - b.km); });
  return RADAR;
}
function kmTxt(km) { return km <= 12 ? 'op je route' : km <= 80 ? '± ' + Math.max(5, Math.round(km / 5) * 5) + ' km omweg' : Math.round(km / 10) * 10 + ' km van je route'; }
function rnMeta(o) {
  if (o.far) return o.alt ? 'Ligt op ' + R.routes[o.alt].name : 'Niet op deze route · ' + esc(o.it.w);
  return 'Dag ' + (o.x.i + 1) + ' · ' + fD(o.x.date) + ' · ' + kmTxt(o.km);
}
function rnStatus(o) {
  if (o.status === 'ok') return '<span class="rst ok">✅ Valt op jullie dag' + (o.it.chk ? ' (check 2027)' : '') + '</span>';
  if (o.status === 'off') return '<span class="rst off">📅 ' + esc(o.it.when) + ' · ' + esc(o.why) + '</span>';
  return '<span class="rst">' + esc(o.it.when) + '</span>';
}
function rnRow(o) {
  return '<div class="rn' + (o.checked ? ' on' : '') + (o.far ? ' far' : '') + '"><button class="rn-main" data-rn-open="' + o.it.id + '"><span class="em">' + o.it.e + '</span><span class="tx"><b>' + esc(o.it.n) + '</b><small>' + rnMeta(o) + '</small>' + rnStatus(o) + '</span></button>' +
    '<button class="ck" role="checkbox" aria-checked="' + o.checked + '" data-rn="' + o.it.id + '" aria-label="' + esc(o.it.n) + ' op de lijst"><i>' + I.check + '</i></button></div>';
}
function renderRadar() {
  var L = radar(), near = L.filter(function (o) { return !o.far; }), far = L.filter(function (o) { return o.far; });
  var hits = near.filter(function (o) { return o.status !== 'off'; }).length, got = S.rn.length;
  $('#rn-sum').innerHTML = '<span class="pill"><b>' + hits + '</b> op je route</span><span class="pill"><b>' + got + '</b> op de lijst</span>';
  var showAll = $('#rn-list').dataset.all === '1', top = showAll ? near : near.slice(0, 6);
  $('#rn-list').innerHTML = top.map(rnRow).join('') +
    (near.length > top.length ? '<button class="rn-more" data-rn-all>Toon alle ' + near.length + ' ' + I.down + '</button>' : '') +
    (far.length ? '<details class="hl rn-far"><summary>Niet op deze route (' + far.length + ')' + I.down + '</summary>' + far.map(rnRow).join('') + '</details>' : '');
  $('#rn-mis').innerHTML = R.missions.map(function (m) {
    var on = S.rn.indexOf(m.id) >= 0;
    return '<div class="rn' + (on ? ' on' : '') + '"><div class="rn-main"><span class="em">' + m.e + '</span><span class="tx"><b>' + esc(m.n) + '</b><small>' + esc(m.d) + '</small></span></div><button class="ck" role="checkbox" aria-checked="' + on + '" data-rn="' + m.id + '" aria-label="' + esc(m.n) + ' afvinken"><i>' + I.check + '</i></button></div>';
  }).join('');
}
function openRn(id) {
  var o = radar().filter(function (r) { return r.it.id === id; })[0]; if (!o) return;
  var it = o.it, ll = it.ll.join(','), h = '<div class="sh-pad sh-plain"><div class="rn-big">' + it.e + '</div><div class="over">Redneck Radar · ' + esc(it.w) + '</div><h2 class="h1">' + esc(it.n) + '</h2><p class="lead" style="color:#dcdae3">' + esc(it.d) + '</p>';
  h += '<div class="pills" style="margin-top:14px"><span class="pill"><b>' + esc(it.when) + '</b></span><span class="pill">' + (o.far ? rnMeta(o) : kmTxt(o.km)) + '</span></div>';
  if (o.status === 'ok') h += '<div class="note hol"><span class="ic">✅</span><span>Valt op ' + fDL(o.x.date) + ' (dag ' + (o.x.i + 1) + '). Jullie zijn dan ' + (o.km <= 12 ? 'precies hier' : 'op ' + kmTxt(o.km)) + '.</span></div>';
  if (o.status === 'off') h += '<div class="note warn"><span class="ic">📅</span><span>' + esc(o.why) + '.' + (it.win && o.why.indexOf('buiten') < 0 ? ' Schuif met je dagen in Plan als je dit niet wilt missen.' : '') + '</span></div>';
  if (it.chk) h += '<div class="note"><span class="ic">🔎</span><span>De data voor 2027 zijn een verwachting op basis van eerdere jaren. Check de site voordat je omrijdt.</span></div>';
  var on = S.rn.indexOf(id) >= 0;
  h += '<div class="sh-actions"><button class="btn block' + (on ? '' : ' pri') + '" data-rn="' + id + '" data-rn-sheet>' + (on ? I.check + ' Staat op de lijst' : '🤠 Zet op de lijst') + '</button>' +
    (it.url ? '<a class="btn block" href="' + esc(it.url) + '" target="_blank" rel="noopener">Website & data ' + I.ext + '</a>' : '') +
    '<a class="btn block" href="https://www.google.com/maps/search/?api=1&query=' + ll + '" target="_blank" rel="noopener">' + I.nav + ' Op de kaart</a></div>';
  if (!o.far) h += '<h3 class="over" style="margin:24px 0 4px">Op jullie planning</h3><div class="mdays">' + miniDay(o.x) + '</div>';
  h += '</div>';
  openSheet(h, { type: 'rn', id: id });
}
function toggleRn(id) {
  var i = S.rn.indexOf(id), on = i < 0;
  if (on) S.rn.push(id); else S.rn.splice(i, 1);
  save(); RADAR = null;
  if (on) {
    var it = R.redneck.filter(function (x) { return x.id === id; })[0] || R.missions.filter(function (x) { return x.id === id; })[0];
    toast((it ? it.e + ' ' : '') + 'Op de lijst');
    if (R.redneck.concat(R.missions).filter(function (x) { return S.rn.indexOf(x.id) >= 0; }).length >= 5) egg('redneck');
  }
  return on;
}

/* ------------------------------------------------------------------ BBQ radar */
var BBQ = null;
function bbqRadar() {
  if (BBQ) return BBQ;
  BBQ = R.bbq.map(function (it) {
    var best = null;
    P.days.forEach(function (x) {
      if (x.seg === 'home') return;
      if (it.reg === 'nyc') { if (x.seg === 'nyc' && !best) best = { x: x, km: 0 }; return; }
      if (x.seg === 'nyc') return;
      var pts = x.seg === 'sea' ? [START] : x.seg === 'sf' ? [END] : dayPts(x), m = 1e9;
      pts.forEach(function (q) { m = Math.min(m, dist(q, it.xy)); });
      if (!best || m * KMU < best.km - 0.5) best = { x: x, km: m * KMU };
    });
    var o = { it: it, x: best && best.x, km: best ? best.km : 1e9, checked: S.bbq.indexOf(it.id) >= 0 };
    o.far = !best || o.km > 60;
    return o;
  });
  BBQ.sort(function (a, b) { return (a.far - b.far) || ((a.x ? a.x.i : 99) - (b.x ? b.x.i : 99)) || (a.km - b.km); });
  return BBQ;
}
function bbqMeta(o) {
  if (o.far) return o.it.reg === 'nyc' ? 'New York zit niet in je planning' : 'Niet op deze route · ' + esc(o.it.w);
  return 'Dag ' + (o.x.i + 1) + ' · ' + fD(o.x.date) + ' · ' + (o.x.seg === 'road' ? kmTxt(o.km) : esc(o.it.w));
}
function bbqRow(o) {
  return '<div class="rn' + (o.checked ? ' on' : '') + (o.far ? ' far' : '') + '"><button class="rn-main" data-bbq-open="' + o.it.id + '"><span class="em">' + o.it.e + '</span><span class="tx"><b>' + esc(o.it.n) + '</b><small>' + bbqMeta(o) + '</small><span class="rst">' + esc(o.it.s) + ' · ' + esc(o.it.w) + '</span></span></button>' +
    '<button class="ck" role="checkbox" aria-checked="' + o.checked + '" data-bbq="' + o.it.id + '" aria-label="' + esc(o.it.n) + ' op de lijst"><i>' + I.check + '</i></button></div>';
}
function renderBbq() {
  var L = bbqRadar(), near = L.filter(function (o) { return !o.far; }), far = L.filter(function (o) { return o.far; });
  $('#bbq-sum').innerHTML = '<span class="pill"><b>' + near.length + '</b> op je route</span><span class="pill"><b>' + S.bbq.length + '</b> op de lijst</span>';
  $('#bbq-list').innerHTML = near.map(bbqRow).join('') + (far.length ? '<details class="hl rn-far"><summary>Niet op deze route (' + far.length + ')' + I.down + '</summary>' + far.map(bbqRow).join('') + '</details>' : '');
}
function openBbq(id) {
  var o = bbqRadar().filter(function (r) { return r.it.id === id; })[0]; if (!o) return;
  var it = o.it, on = o.checked;
  var h = '<div class="sh-pad sh-plain"><div class="rn-big">' + it.e + '</div><div class="over">BBQ · ' + esc(it.w) + '</div><h2 class="h1">' + esc(it.n) + '</h2><p class="lead" style="color:#dcdae3">' + esc(it.d) + '</p>';
  h += '<div class="pills" style="margin-top:14px"><span class="pill"><b>' + esc(it.s) + '</b></span><span class="pill">' + bbqMeta(o) + '</span></div>';
  if (it.tip) h += '<div class="note"><span class="ic">💡</span><span>' + esc(it.tip) + '</span></div>';
  h += '<div class="note"><span class="ic">🕒</span><span>Veel barbecuezaken zijn op maandag of dinsdag dicht en stoppen als het vlees op is. Check de openingstijden voor je omrijdt.</span></div>';
  h += '<div class="sh-actions"><button class="btn block' + (on ? '' : ' pri') + '" data-bbq="' + id + '">' + (on ? I.check + ' Staat op de lijst' : '🍖 Zet op de lijst') + '</button>' +
    '<a class="btn block" href="' + esc(it.url) + '" target="_blank" rel="noopener">' + I.nav + ' Op de kaart</a></div>';
  if (!o.far) h += '<h3 class="over" style="margin:24px 0 4px">Op jullie planning</h3><div class="mdays">' + miniDay(o.x) + '</div>';
  h += '</div>';
  openSheet(h, { type: 'bbq', id: id });
}
function toggleBbq(id, on) {
  var i = S.bbq.indexOf(id); if (on === undefined) on = i < 0;
  if (on && i < 0) S.bbq.push(id); if (!on && i >= 0) S.bbq.splice(i, 1);
  save(); BBQ = null;
  return on;
}
/* ------------------------------------------------------------------ eigen stops */
// Plekken die jullie zelf (of Redneck AI) aan de rit toevoegen. Met coördinaten zoekt de app de dag
// waarop je er het dichtst langs komt; met een vaste datum (at) blijft de stop op die dag staan.
function toXY(lat, lon) { var F = R.geo.fwd, u = lat - F.c[0], v = lon - F.c[1], f = [1, u, v, u * u, v * v, u * v, u * u * u, v * v * v, u * u * v, u * v * v], x = 0, y = 0; for (var i = 0; i < 10; i++) { x += f[i] * F.x[i]; y += f[i] * F.y[i]; } return [x, y]; }
var NYC_LL = [40.75, -73.98];
function nearDay(ll) { // nearest day of the current plan to a place: { x, km }
  if (Math.hypot(ll[0] - NYC_LL[0], (ll[1] - NYC_LL[1]) * 0.76) < 1.2) { var f = firstOf('nyc'); return f ? { x: f, km: 0, nyc: true } : { x: null, km: 1e9, nyc: true }; }
  if (ll[0] < 30 || ll[0] > 50 || ll[1] < -126 || ll[1] > -115) return { x: null, km: 1e9 };
  var xy = toXY(ll[0], ll[1]), best = null;
  P.days.forEach(function (x) {
    if (x.seg === 'home' || x.seg === 'nyc') return;
    var pts = x.seg === 'sea' ? [START] : x.seg === 'sf' ? [END] : dayPts(x), m = 1e9;
    pts.forEach(function (q) { m = Math.min(m, dist(q, xy)); });
    if (!best || m * KMU < best.km - 0.5) best = { x: x, km: m * KMU };
  });
  return best || { x: null, km: 1e9 };
}
var MINE = null;
function mineRadar() {
  if (MINE) return MINE;
  MINE = S.mine.map(function (it) {
    var o = { it: it, x: null, km: null, far: false };
    if (it.at) { o.x = P.days.filter(function (x) { return iso(x.date) === it.at; })[0] || null; o.far = !o.x; if (it.ll && o.x) o.km = nearDay(it.ll).km; }
    else if (it.ll) { var nd = nearDay(it.ll); o.x = nd.x; o.km = nd.km; o.far = !nd.x || nd.km > 60; }
    else o.far = true;
    if (it.ll && !it.at && it.ll[0] > 30 && it.ll[0] < 50 && it.ll[1] < -115) o.xy = toXY(it.ll[0], it.ll[1]);
    return o;
  });
  MINE.sort(function (a, b) { return (a.far - b.far) || ((a.x ? a.x.i : 99) - (b.x ? b.x.i : 99)); });
  return MINE;
}
function mineUrl(it) { return it.url && /^https:\/\//.test(it.url) ? it.url : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(it.n + (it.w ? ', ' + it.w : '')); }
function mineMeta(o) {
  if (!o.x) return o.it.at ? 'Die datum valt buiten de reis' : 'Niet op deze route' + (o.it.w ? ' · ' + esc(o.it.w) : '');
  return 'Dag ' + (o.x.i + 1) + ' · ' + fD(o.x.date) + (o.km != null && o.x.seg === 'road' ? ' · ' + kmTxt(o.km) : '') + (o.far && o.km != null ? ' (ver van de route)' : '');
}
function mineRow(o) {
  return '<div class="rn' + (o.far ? ' far' : '') + '"><a class="rn-main" href="' + esc(mineUrl(o.it)) + '" target="_blank" rel="noopener"><span class="em">📍</span><span class="tx"><b>' + esc(o.it.n) + '</b><small>' + mineMeta(o) + '</small>' + (o.it.d ? '<span class="rst" style="white-space:normal">' + esc(o.it.d) + '</span>' : '') + '</span></a>' +
    '<button class="ck del" data-mine-del="' + esc(o.it.id) + '" aria-label="' + esc(o.it.n) + ' weghalen"><i>' + I.x + '</i></button></div>';
}
function renderMine() {
  var L = mineRadar(), sec = $('#mine-sec'); if (!sec) return;
  sec.hidden = !L.length;
  $('#mine-list').innerHTML = L.map(mineRow).join('');
}
function addMine(o) { // { n, w, d, ll, at, url } -> the stored stop
  var it = { id: 'm' + Date.now().toString(36) + Math.floor(Math.random() * 1e3).toString(36), n: String(o.n || '').slice(0, 80), w: String(o.w || '').slice(0, 80), d: String(o.d || '').slice(0, 300), ll: o.ll || null, at: o.at || null, url: o.url || '' };
  S.mine.push(it); MINE = null; return it;
}
function delMine(id) { var n = S.mine.length; S.mine = S.mine.filter(function (x) { return x.id !== id; }); MINE = null; return S.mine.length < n; }

/* ------------------------------------------------------------------ bewaarde planningen */
var SAVE_KEYS = ['route', 'n', 'car', 'stay', 'seaHome', 'rn', 'style', 'stayAt', 'bbq', 'mine', 'dep', 'ret', 'lock', 'prevRoad'];
function savedList() { try { var a = JSON.parse(localStorage.getItem('rt27:saved') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function savePlan(name) {
  var snap = {}; SAVE_KEYS.forEach(function (k) { if (S[k] !== undefined) snap[k] = JSON.parse(JSON.stringify(S[k])); });
  var L = savedList(), nm = String(name || '').trim().slice(0, 60) || ('Route ' + S.route + ', ' + S.n.road + ' dagen onderweg');
  L = L.filter(function (x) { return x.name.toLowerCase() !== nm.toLowerCase(); }); // zelfde naam = overschrijven
  L.unshift({ id: 's' + Date.now().toString(36), name: nm, t: Date.now(), sum: planSum(), s: snap });
  try { localStorage.setItem('rt27:saved', JSON.stringify(L.slice(0, 20))); } catch (e) { return null; }
  return nm;
}
function planSum() { return 'Route ' + S.route + ' · ' + STYLEN[S.style] + ' · ' + S.n.road + ' dagen onderweg · ' + S.n.sf + ' in SF' + (S.mine.length ? ' · ' + plural(S.mine.length, 'eigen stop', 'eigen stops') : ''); }
function loadPlan(id) {
  var it = savedList().filter(function (x) { return x.id === id; })[0]; if (!it) return false;
  S = sanitize(Object.assign(JSON.parse(JSON.stringify(DEF)), S, it.s)); MINE = null; changed(); return it.name;
}
function delPlan(id) { try { localStorage.setItem('rt27:saved', JSON.stringify(savedList().filter(function (x) { return x.id !== id; }))); } catch (e) {} }
function renderSaved() {
  var L = savedList(), el = $('#saved-list'); if (!el) return;
  el.innerHTML = L.length ? L.map(function (x) {
    return '<div class="rn"><button class="rn-main" data-save-load="' + x.id + '"><span class="em">💾</span><span class="tx"><b>' + esc(x.name) + '</b><small>' + esc(x.sum || '') + '</small><span class="rst">' + new Date(x.t).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }) + ' · tik om te laden</span></span></button>' +
      '<button class="ck del" data-save-del="' + x.id + '" aria-label="' + esc(x.name) + ' verwijderen"><i>' + I.x + '</i></button></div>';
  }).join('') : '<p class="small mute" style="padding:12px 14px;margin:0">Nog niets bewaard. Bewaar de planning zoals hij nu is, dan kun je straks rustig iets anders proberen.</p>';
}

function renderStyles() {
  var ST = [['normal', 'Rondreizen', 'Elke dag verder'], ['basecamp', 'Uitvalsbasis', 'Lange ritten, vaker 2 nachten'], ['sprint', 'Snel naar SF', 'I-5 in 1–3 dagen']];
  $('#styles').innerHTML = '<div class="over" style="margin:18px 0 8px">Reisstijl</div><div class="seg">' + ST.map(function (x) {
    return '<button data-style="' + x[0] + '" aria-pressed="' + (S.style === x[0]) + '">' + x[1] + '<small>' + x[2] + '</small></button>';
  }).join('') + '</div>';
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
  renderRental();
}
var RENT = {
  ram: 'Full-size pick-up (Ram 1500, F-150 of Silverado): bij de grote verhuurders de klasse ‘Pickup’ of ‘Full-size truck’. Niet elke vestiging doet hem one-way, dus check dat bij het boeken.',
  suburban: 'Klasse ‘Premium SUV’ of ‘Full-size SUV’ (Suburban, Tahoe, Expedition). Bij bijna elke verhuurder op Sea-Tac te krijgen.',
  pacifica: 'Klasse ‘Minivan’ (Pacifica, Sienna, Carnival). Ruim aanbod en vaak het goedkoopst one-way.',
  modely: 'Tesla’s huur je vooral bij Hertz en Sixt. Vraag naar de laadregels: sommige verhuurders willen hem terug met dezelfde lading.',
  jeep: 'Klasse ‘Jeep Wrangler’ of ‘Standard SUV 4x4’. Zeker weten dat het een Wrangler wordt? Kies een verhuurder die het model garandeert.'
};
function renderRental() {
  var c = carById(S.car), a = P.road[0].date, bs = P.days.filter(function (x) { return x.id === 'fx1'; })[0], b = P.road[P.road.length - 1].date;
  var kayak = 'https://www.kayak.nl/cars/SEA/SFO/' + iso(a) + '/' + iso(b) + '?sort=rank_a';
  var co = [['Hertz', 'https://www.hertz.com/'], ['Enterprise', 'https://www.enterprise.com/'], ['Alamo', 'https://www.alamo.com/'], ['Avis', 'https://www.avis.com/'], ['Sixt', 'https://www.sixt.com/'], ['Turo', 'https://turo.com/']];
  $('#rent').innerHTML = '<div class="sec-h" style="margin-bottom:10px"><div><div class="over">Huren</div><h2 class="h2">Waar haal je hem?</h2></div></div>' +
    '<div class="card rent"><div class="rent-r"><span class="ri">🔑</span><span><b>Ophalen · Seattle</b><small>' + fDL(a) + ' · Sea-Tac (shuttle naar het Rental Car Facility) of downtown, vaak goedkoper zonder luchthaventoeslag</small></span></div>' +
    '<div class="rent-r"><span class="ri">🏁</span><span><b>Inleveren · San Francisco</b><small>' + fDL(b) + ' · SFO (AirTrain) of in de stad. In SF heb je geen auto nodig: lever hem meteen in, parkeren kost $50+ per nacht</small></span></div>' +
    (bs ? '<div class="rent-r"><span class="ri">🌊</span><span><b>Big Sur-dag · ' + fD(bs.date) + '</b><small>Huur daarvoor één dag een auto in de stad: goedkoper dan drie nachten parkeren.</small></span></div>' : '') +
    '<div class="rent-r"><span class="ri">🚙</span><span><b>' + esc(c.n) + '</b><small>' + esc(RENT[c.id] || '') + '</small></span></div>' +
    '<a class="btn pri block" href="' + kayak + '" target="_blank" rel="noopener">Vergelijk prijzen op Kayak ' + I.ext + '</a>' +
    '<div class="chips">' + co.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener">' + x[0] + '</a>'; }).join('') + '</div>' +
    '<details class="hl"><summary>Huurtips (' + R.rentTips.length + ')' + I.down + '</summary>' + R.rentTips.map(function (t) { return '<div class="poi"><b>' + t[0] + ' ' + esc(t[1]) + '</b><p>' + esc(t[2]) + '</p></div>'; }).join('') + '</details></div>';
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

/* ------------------------------------------------------------------ radio & spotify */
function stations() { return R.stations.filter(function (x) { return x.id !== 'cb19' || S.eggs.indexOf('cb') >= 0; }); }
function stById(id) { return R.stations.filter(function (x) { return x.id === id; })[0]; }
function spSearch(t) { return 'https://open.spotify.com/search/' + encodeURIComponent(t[0] + ' ' + t[1]); }
function renderRadio() {
  var L = stations(), st = stById(S.station) || L[0];
  $('#dial').innerHTML = L.map(function (x) {
    return '<button class="stn' + (x.id === st.id ? ' on' : '') + '" data-station="' + x.id + '" style="--sc:' + x.c + '" aria-pressed="' + (x.id === st.id) + '"><span class="f">' + esc(x.f) + '</span><span class="nm">' + esc(x.n) + '</span></button>';
  }).join('');
  var dial = $('#dial'), on = $('.stn.on', dial); if (on) dial.scrollLeft = on.offsetLeft - (dial.clientWidth - on.offsetWidth) / 2;
  var seg = st.seg && SEG[st.seg] ? SEG[st.seg].e + ' Op de radio tijdens ' + SEG[st.seg].n : st.id === 'cb19' ? '🔓 Geheime zender' : '🎧 Voor onderweg';
  $('#station').innerHTML = '<div class="st-head" style="--sc:' + st.c + '"><div class="st-badge"><b>' + esc(st.f) + '</b><span>' + esc(st.n) + '</span></div><div class="st-sub">' + esc(st.d) + '<small>' + seg + ' · ' + plural(st.songs.length, 'nummer', 'nummers') + '</small></div></div>' +
    '<blockquote class="dj">“' + esc(st.dj || '') + '”</blockquote>' +
    '<div class="st-act"><button class="btn pri block" data-sp="station">' + I.music + ' Zet in Spotify</button></div>' +
    '<ol class="tracks">' + st.songs.map(function (t, i) { return '<li><a href="' + spSearch(t) + '" target="_blank" rel="noopener"><span class="no">' + (i + 1) + '</span><span class="tt"><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></span>' + I.ext + '</a></li>'; }).join('') + '</ol>';
  var tok = SP.tok(), cid = SP.cid();
  $('#sp-box').innerHTML = '<div class="sp-h"><span class="sp-logo" aria-hidden="true"></span><span><b>Spotify</b><small>' + (tok ? 'Gekoppeld · playlists worden privé aangemaakt' : cid ? 'Nog niet gekoppeld' : 'Nog niet ingesteld') + '</small></span>' +
    (tok ? '<button class="btn" data-sp="logout">Ontkoppel</button>' : '<button class="btn pri" data-sp="connect">Koppel</button>') + '</div>' +
    '<button class="btn block" data-sp="mix" style="margin-top:10px">🛻 Maak de complete roadtrip-mix</button>' +
    '<p class="small mute" style="margin:10px 2px 0">Zonder koppeling werkt het ook: tik op een nummer en het opent in Spotify.</p>';
}
var STATIC = null;
function radioStatic() { // short burst of tuning noise
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var len = AC.sampleRate * .18, b = AC.createBuffer(1, len, AC.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) * .25;
    var src = AC.createBufferSource(), f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2200; src.buffer = b; src.connect(f); f.connect(AC.destination); src.start();
  } catch (e) {}
}
var SP = {
  KEY: 'rt27:sp', ID: 'rt27:spcid',
  cid: function () { return (window.RT_CFG && RT_CFG.spotifyClientId) || localStorage.getItem(SP.ID) || ''; },
  redirect: function () { return location.origin + location.pathname; },
  tok: function () { try { return JSON.parse(localStorage.getItem(SP.KEY) || 'null'); } catch (e) { return null; } },
  setTok: function (j) {
    var o = SP.tok() || {};
    o.a = j.access_token; if (j.refresh_token) o.r = j.refresh_token; o.exp = Date.now() + (j.expires_in || 3600) * 1000;
    localStorage.setItem(SP.KEY, JSON.stringify(o));
  },
  rnd: function (n) { var a = new Uint8Array(n); crypto.getRandomValues(a); return b64u(a); },
  login: function (after) {
    var cid = SP.cid(); if (!cid) { openSpotifySetup(); return; }
    if (!window.crypto || !crypto.subtle) { toast('Koppelen kan alleen via de https-versie van de app'); return; }
    var ver = SP.rnd(48), state = SP.rnd(12);
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(ver)).then(function (h) {
      sessionStorage.setItem('rt27:spv', JSON.stringify({ v: ver, s: state, after: after || null }));
      location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({
        response_type: 'code', client_id: cid, scope: 'playlist-modify-private playlist-modify-public', redirect_uri: SP.redirect(),
        code_challenge_method: 'S256', code_challenge: b64u(new Uint8Array(h)), state: state
      }).toString();
    });
  },
  token: function (body) {
    return fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body).toString() })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.error || 'token'); SP.setTok(j); return j; }); });
  },
  back: function () { // called at boot: are we coming back from Spotify?
    var q = new URLSearchParams(location.search), code = q.get('code'), err = q.get('error');
    if (!code && !err) return Promise.resolve(null);
    var saved = null; try { saved = JSON.parse(sessionStorage.getItem('rt27:spv') || 'null'); } catch (e) {}
    sessionStorage.removeItem('rt27:spv');
    history.replaceState(null, '', location.pathname + '#radio');
    if (err || !saved || saved.s !== q.get('state')) { setTimeout(function () { toast('Spotify-koppeling afgebroken'); }, 600); return Promise.resolve(null); }
    return SP.token({ grant_type: 'authorization_code', code: code, redirect_uri: SP.redirect(), client_id: SP.cid(), code_verifier: saved.v })
      .then(function () { toast('🎧 Spotify gekoppeld'); return saved.after; }, function (e) { toast('Spotify: ' + e.message); return null; });
  },
  fresh: function () {
    var t = SP.tok(); if (!t) return Promise.reject(new Error('niet gekoppeld'));
    if (t.exp > Date.now() + 60000) return Promise.resolve(t.a);
    if (!t.r) return Promise.reject(new Error('opnieuw koppelen'));
    return SP.token({ grant_type: 'refresh_token', refresh_token: t.r, client_id: SP.cid() }).then(function () { return SP.tok().a; });
  },
  api: function (path, opt) {
    opt = opt || {};
    return SP.fresh().then(function (a) {
      return fetch('https://api.spotify.com/v1' + path, { method: opt.method || 'GET', headers: Object.assign({ Authorization: 'Bearer ' + a }, opt.body ? { 'Content-Type': 'application/json' } : {}), body: opt.body ? JSON.stringify(opt.body) : undefined });
    });
  },
  json: function (path, opt) { return SP.api(path, opt).then(function (r) { if (r.status === 401) { localStorage.removeItem(SP.KEY); throw new Error('opnieuw koppelen'); } return r.json().then(function (j) { if (!r.ok) { var e = new Error((j.error && j.error.message) || r.status); e.status = r.status; throw e; } return j; }); }); }
};
function b64u(a) { var s = ''; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function plSongs(kind) {
  if (kind === 'mix') { var seen = {}, out = []; stations().forEach(function (x) { if (x.id === 'oranje' || x.id === 'cb19') return; x.songs.forEach(function (t) { var k = t.join('|'); if (!seen[k]) { seen[k] = 1; out.push(t); } }); }); return { n: 'Roadtrip ’27 · Complete mix', d: 'West Coast Roadtrip 2027: alle zenders, van Big Apple tot Y’all FM.', songs: out }; }
  var st = stById(S.station); return { n: st.n + ' ' + st.f + ' · Roadtrip ’27', d: st.d + ' · West Coast Roadtrip 2027', songs: st.songs };
}
function makePlaylist(kind) {
  if (!SP.tok()) { SP.login(kind); return; }
  var pl = plSongs(kind), uris = [], miss = [], id = null, url = null, me = null;
  toast('🎧 Playlist maken…');
  SP.json('/me').then(function (m) {
    me = m;
    return SP.json('/me/playlists', { method: 'POST', body: { name: pl.n, description: pl.d, public: false } })
      .catch(function (e) { if (e.status === 403 || e.status === 404 || e.status === 405) return SP.json('/users/' + encodeURIComponent(me.id) + '/playlists', { method: 'POST', body: { name: pl.n, description: pl.d, public: false } }); throw e; });
  }).then(function (p) {
    id = p.id; url = p.external_urls && p.external_urls.spotify;
    var chain = Promise.resolve();
    pl.songs.forEach(function (t, i) {
      chain = chain.then(function () {
        var clean = function (x) { return x.replace(/[’‘]/g, "'").replace(/[()]/g, ''); };
        return SP.json('/search?type=track&limit=1&q=' + encodeURIComponent(clean(t[0]) + ' ' + clean(t[1].split(/ & | feat/)[0])))
          .then(function (j) { var it = j.tracks && j.tracks.items[0]; if (it) return it; return SP.json('/search?type=track&limit=1&q=' + encodeURIComponent(clean(t[0]))).then(function (k) { return k.tracks && k.tracks.items[0]; }); })
          .then(function (it) { if (it) uris.push(it.uri); else miss.push(t); if (i % 4 === 3) toast('🔎 ' + (i + 1) + '/' + pl.songs.length + ' gevonden'); }, function () { miss.push(t); });
      });
    });
    return chain;
  }).then(function () {
    return SP.json('/playlists/' + id + '/items', { method: 'POST', body: { uris: uris } })
      .catch(function (e) { if (e.status === 403 || e.status === 404 || e.status === 405) return SP.json('/playlists/' + id + '/tracks', { method: 'POST', body: { uris: uris } }); throw e; });
  }).then(function () {
    openSheet('<div class="sh-pad sh-plain"><div class="over">Spotify</div><h2 class="h1">Playlist staat klaar</h2><p class="lead">' + esc(pl.n) + ' · ' + plural(uris.length, 'nummer', 'nummers') + '</p>' +
      (miss.length ? '<p class="small mute">Niet gevonden: ' + miss.map(function (t) { return esc(t[0]); }).join(', ') + '</p>' : '') +
      '<div class="sh-actions"><a class="btn pri block" href="' + (url || 'https://open.spotify.com/playlist/' + id) + '" target="_blank" rel="noopener">' + I.music + ' Open in Spotify</a></div></div>', { type: 'sp' });
    egg('dj');
  }).catch(function (e) {
    var m = String(e.message || e);
    if (/koppelen/.test(m)) { toast('Koppel Spotify opnieuw'); renderRadio(); return; }
    if (e.status === 403) { openSpotifySetup('Spotify weigert de toegang (403). In Development-modus moet je Spotify-account op de lijst van de app staan: Dashboard → je app → User Management.'); return; }
    toast('Spotify: ' + m);
  });
}
function openSpotifySetup(err) {
  var red = SP.redirect();
  var h = '<div class="sh-pad sh-plain"><div class="over">Spotify koppelen</div><h2 class="h1">Eenmalig instellen</h2>' +
    (err ? '<div class="note warn"><span class="ic">⚠️</span><span>' + esc(err) + '</span></div>' : '<p class="lead">Spotify laat apps alleen playlists maken via een eigen ‘app’ in hun developer-dashboard. Gratis, en in vijf minuten klaar.</p>') +
    '<ol class="steps-ol"><li>Ga naar <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> en kies <b>Create app</b>.</li>' +
    '<li>Vul bij <b>Redirect URI</b> precies dit in:<button class="copy" data-copy="' + esc(red) + '">' + esc(red) + '</button></li>' +
    '<li>Vink <b>Web API</b> aan en sla op. Kopieer de <b>Client ID</b>.</li>' +
    '<li>Voeg in <b>User Management</b> de Spotify-accounts van de crew toe (max. 5 in Development-modus). De eigenaar van de app heeft Premium nodig.</li></ol>' +
    '<form class="plate-edit" id="sp-form"><input id="sp-cid" placeholder="Client ID" value="' + esc(SP.cid()) + '" autocomplete="off" spellcheck="false" style="font:600 15px var(--ui);letter-spacing:0;text-transform:none" aria-label="Spotify Client ID"><button class="btn pri" type="submit">Koppel</button></form>' +
    '<p class="small mute" style="margin-top:12px">De Client ID is geen geheim. Zet hem in <code>js/config.js</code>, dan hoeven vrienden niets in te vullen.</p></div>';
  openSheet(h, { type: 'sp' });
}

/* ------------------------------------------------------------------ budget */
function renderBudget() {
  var k = costs(), crew = R.crew;
  $('#ppl').innerHTML = crew.map(function (p) {
    var amt = p.id === 'L' ? k.l : k.jc;
    var sub = p.id === 'L' ? 'Vliegt vanuit Seattle · ' + plural(P.total - 1, 'dag', 'dagen') : 'Alles incl. vluchten · ' + plural(P.total, 'dag', 'dagen');
    return '<div class="person card"><span class="av" style="background:' + p.color + '">' + crewIcon(p) + '</span><span class="nm">' + esc(p.name) + '<small>' + sub + '</small></span><span class="amt">' + eur(amt) + '</span></div>';
  }).join('');
  $$('#stay-seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-stay') === S.stay)); });
  $('#sea-home').setAttribute('aria-checked', String(S.seaHome));
  var max = Math.max.apply(null, k.rows.map(function (r) { return r[2]; }));
  $('#rows').innerHTML = k.rows.map(function (r) { return '<li><span>' + r[0] + '<small>' + esc(r[1]) + '</small></span><b>' + eur(r[2]) + '</b><span class="meter"><i style="width:' + Math.max(1, r[2] / max * 100) + '%"></i></span></li>'; }).join('') +
    '<li><span><b>Totaal groep</b><small>' + plural(R.crew.length, 'persoon', 'personen') + ' samen</small></span><b>' + eur(k.total) + '</b></li>';
  var now = new Date();
  $('#todo').innerHTML = R.todo.map(function (t) {
    var done = S.todo.indexOf(t.id) >= 0;
    return '<div class="todo' + (done ? ' done' : '') + '"><button class="ck" role="checkbox" aria-checked="' + done + '" data-todo="' + t.id + '" aria-label="' + esc(t.when) + ' afvinken"><i>' + I.check + '</i></button><div><div class="w">' + esc(t.when) + (pd(t.date) < now && !done ? ' · nu' : '') + '</div><p>' + esc(t.d) + '</p>' + (t.url ? '<a href="' + esc(t.url) + '" target="_blank" rel="noopener">Openen →</a>' : '') + '</div></div>';
  }).join('');
  var done = R.todo.filter(function (t) { return S.todo.indexOf(t.id) >= 0; }).length;
  $('#todo-count').textContent = done + ' van ' + R.todo.length + ' geregeld';
}

/* ------------------------------------------------------------------ Redneck AI, de AI-assistent */
// Chat met het AI-model (GPT in Microsoft Foundry) via /api/chat. De tools draaien hier, op de planning in S.
var BOT = (function () {
  var b; try { b = JSON.parse(localStorage.getItem('rt27:bot') || 'null'); } catch (e) { b = null; }
  b = b && Array.isArray(b.msgs) && Array.isArray(b.log) ? b : { msgs: [], log: [] };
  if (b.day !== new Date().toDateString()) b.spent = null; // dagbudget van een andere dag
  b.busy = false; b.undo = null; return b;
})();
var BOT_CHIPS = ['Wat is er leuk te doen tussen Portland en de kust?', 'Ik wil naar de Tillamook Creamery, ligt dat op de route?', 'Zet de BBQ-zaken op de lijst die op onze route liggen', 'Ik wil in één streep naar San Francisco en daar dagtochten doen', 'Bewaar deze planning als Plan A'];
var SEGN = { nyc: 'New York', sea: 'Seattle', road: 'onderweg', sf: 'San Francisco' };
var STYLEN = { normal: 'rondreizen', basecamp: 'uitvalsbasis', sprint: 'snel naar SF' };
function botSave() { try { localStorage.setItem('rt27:bot', JSON.stringify({ msgs: BOT.msgs, log: BOT.log.slice(-60), spent: BOT.spent, limit: BOT.limit, day: new Date().toDateString() })); } catch (e) {} }
function roadLines(L, from) {
  return L.map(function (x, k) {
    var t = x.merged ? from + ' → ' + x.d.town + ' (twee etappes samen, slaat ' + x.d.skip.join(' en ') + ' over)' : x.d.t;
    from = x.d.town || from;
    return 'onderweg dag ' + (k + 1) + ': ' + t + ' · ' + hrs(x.d.h) + ' rijden, ' + Math.round(x.d.mi) + ' mijl' + (k < L.length - 1 ? ' · slapen in ' + x.d.town : '');
  });
}
function bbqNear(L) { // which BBQ places lie on a list of road days
  var out = [];
  R.bbq.forEach(function (it) {
    if (it.reg === 'nyc') return;
    var m = 1e9, at = -1;
    L.forEach(function (x, k) { dayPts(x).forEach(function (q) { var d = dist(q, it.xy); if (d < m) { m = d; at = k; } }); });
    if (m * KMU <= 60) out.push(it.id + ' (' + it.n + ', onderweg dag ' + (at + 1) + ', ' + Math.round(m * KMU) + ' km van de route)');
  });
  return out;
}
function planText() {
  var n = S.n, r = R.routes[S.route], L = [];
  L.push('Vandaag: ' + iso(new Date()) + '. Reis ' + iso(P.start) + ' t/m ' + iso(P.end) + ' (' + P.total + ' dagen, vluchtdata ' + (S.lock ? 'vast' : 'vrij') + ').');
  L.push('Delen: New York ' + n.nyc + ', Seattle ' + n.sea + ', onderweg ' + n.road + ', San Francisco ' + n.sf + '.');
  L.push('Route ' + S.route + ' (' + r.name + '), stijl ' + S.style + ' (' + STYLEN[S.style] + '), hotels ' + S.stay + ', auto ' + carById(S.car).n + '.');
  var pins = Object.keys(S.stayAt); L.push('Vaste nachten: ' + (pins.length ? pins.map(function (t) { return t + ' ' + S.stayAt[t]; }).join(', ') : 'geen'));
  L.push('Dagen:');
  P.days.forEach(function (x) {
    var s = (x.i + 1) + ' ' + fD(x.date) + ' · ' + (SEGN[x.seg] || 'naar huis') + ' · ' + dayTitle(x);
    if (x.seg === 'road') s += ' · ' + hrs(x.d.h) + ' rijden, ' + Math.round(x.d.mi) + ' mijl' + (x === P.road[P.road.length - 1] ? '' : ' · slapen in ' + x.d.town);
    L.push(s);
  });
  L.push('Slaapplekken onderweg: ' + P.groups.filter(function (g) { return !g.end; }).map(function (g) { return g.town + ' ' + g.nights + (g.nights === 1 ? ' nacht' : ' nachten'); }).join(', ') + '.');
  var bq = bbqRadar();
  L.push('BBQ op de lijst: ' + (S.bbq.length ? bq.filter(function (o) { return o.checked; }).map(function (o) { return o.it.id + (o.far ? ' (niet op de route)' : ' (dag ' + (o.x.i + 1) + ')'); }).join(', ') : 'nog niets') + '.');
  var mn = mineRadar();
  L.push('Eigen stops: ' + (mn.length ? mn.map(function (o) { return o.it.id + ' ' + o.it.n + (o.x ? ' (dag ' + (o.x.i + 1) + (o.km != null ? ', ' + Math.round(o.km) + ' km van de route' : '') + ')' : ' (niet op de route)'); }).join('; ') : 'geen') + '.');
  L.push('BBQ bij deze planning: ' + bq.filter(function (o) { return !o.far; }).map(function (o) { return o.it.id + ' dag ' + (o.x.i + 1) + (o.x.seg === 'road' ? ' ' + Math.round(o.km) + ' km' : ''); }).join(', ') + '.');
  return L.join('\n');
}
function setPart(k, v) { // step one day at a time, like the +/- buttons
  var guard = 30;
  while (S.n[k] !== v && guard--) {
    var d = v > S.n[k] ? 1 : -1; if (!canStep(k, d)) break;
    var other = S.lock ? partner(k, d) : null; S.n[k] += d; if (other) S.n[other] -= d;
  }
  if (!S.lock) S.ret = iso(addD(pd(S.dep), sumN(S) - 1));
}
var BOT_DO = {
  get_plan: function () { return planText(); },
  set_route: function (a) { if (!R.routes[a.route]) return 'Fout: onbekende route'; S.route = a.route; return 'Route ' + a.route + ' gekozen.'; },
  set_days: function (a) {
    var k = a.part, L = lim(k); if (!SEGN[k]) return 'Fout: onbekend deel';
    var want = Math.round(+a.days), was = S.n[k];
    if (!(want >= L[0] && want <= L[1])) return 'Fout: ' + SEGN[k] + ' kan ' + L[0] + ' tot ' + L[1] + ' dagen zijn' + (S.style === 'sprint' && k === 'road' ? ' bij stijl sprint' : '') + '.';
    setPart(k, want);
    return S.n[k] === want ? SEGN[k] + ': ' + was + ' → ' + want + ' dagen.' : 'Lukte deels: ' + SEGN[k] + ' staat nu op ' + S.n[k] + ' (andere delen zitten aan hun grens).';
  },
  set_style: function (a) { if (STYLES.indexOf(a.style) < 0) return 'Fout: onbekende stijl'; if (S.style === a.style) return 'Stijl was al ' + a.style + '.'; setStyle(a.style); return 'Stijl ' + a.style + ' gekozen.'; },
  set_nights: function (a) {
    if (S.style === 'sprint') return 'Fout: bij stijl sprint zijn de slaapplekken vast. Kies eerst normal of basecamp.';
    var towns = {}; R.routes[S.route].days.concat(R.routes[S.route].extra.map(function (e) { return e.id; })).forEach(function (id) { var d = R.days[id]; if (d && d.town && d.town !== 'San Francisco') towns[d.town.toLowerCase()] = d.town; });
    var t = towns[String(a.town).trim().toLowerCase()];
    if (!t) return 'Fout: ' + a.town + ' ligt niet op route ' + S.route + '. Plaatsen op deze route: ' + Object.keys(towns).map(function (k) { return towns[k]; }).join(', ') + '.';
    var nn = Math.round(+a.nights);
    if (!nn) { delete S.stayAt[t]; return t + ' weer automatisch.'; }
    if (nn < 1 || nn > 4) return 'Fout: 1 tot 4 nachten.';
    S.stayAt[t] = nn; buildPlan();
    var g = P.groups.filter(function (x) { return x.town === t && !x.end; }), got = g.reduce(function (s, x) { return s + x.nights; }, 0);
    return got === nn ? t + ': ' + nn + (nn === 1 ? ' nacht.' : ' nachten.') : 'Lukte niet helemaal: ' + t + ' heeft nu ' + got + ' nachten. Er zijn waarschijnlijk te weinig dagen onderweg (' + S.n.road + ').';
  },
  bbq: function (a) {
    var bad = [], add = (a.add || []), rem = (a.remove || []);
    add.forEach(function (id) { if (R.bbq.some(function (x) { return x.id === id; })) { if (S.bbq.indexOf(id) < 0) S.bbq.push(id); } else bad.push(id); });
    rem.forEach(function (id) { var i = S.bbq.indexOf(id); if (i >= 0) S.bbq.splice(i, 1); });
    BBQ = null; return 'BBQ-lijst bijgewerkt.' + (bad.length ? ' Onbekend: ' + bad.join(', ') : '');
  },
  set_car: function (a) { var c = carById(a.car); if (!c) return 'Fout: onbekende auto'; S.car = c.id; return 'Auto: ' + c.n + '.'; },
  set_hotels: function (a) { if (['budget', 'mid', 'comfort'].indexOf(a.level) < 0) return 'Fout: onbekend niveau'; S.stay = a.level; return 'Hotels: ' + a.level + '.'; },
  check_place: function (a) {
    var ll = [+a.lat, +a.lon]; if (!isFinite(ll[0]) || !isFinite(ll[1]) || (!ll[0] && !ll[1])) return 'Fout: geen geldige coördinaten.';
    var nd = nearDay(ll);
    if (nd.nyc) return a.name + ' ligt in of bij New York' + (nd.x ? ': dag ' + (nd.x.i + 1) + ' (' + fD(nd.x.date) + ') en verder.' : ', maar New York zit niet in de planning.');
    if (!nd.x) return a.name + ' ligt buiten het gebied van de reis (Seattle tot San Francisco).';
    var xy = toXY(ll[0], ll[1]), per = Object.keys(R.routes).map(function (k) { return 'route ' + k + ': ' + Math.round(minDistRoute(k, xy)) + ' km'; });
    var km = Math.round(nd.km), x = nd.x;
    return a.name + ': dichtst bij dag ' + (x.i + 1) + ' (' + fD(x.date) + ', ' + dayTitle(x) + '), ' + km + ' km van de route' + (km <= 12 ? ' (ligt erop)' : km <= 60 ? ' (kleine omweg, ± ' + Math.round(km * 2 / 70 * 60) + ' minuten heen en terug)' : ' (te ver voor een tussenstop)') + '.\nAfstand tot de andere routes (bij ' + S.n.road + ' dagen onderweg): ' + per.join(', ') + '.';
  },
  add_stop: function (a) {
    var ll = isFinite(+a.lat) && isFinite(+a.lon) && (+a.lat || +a.lon) ? [+a.lat, +a.lon] : null, day = Math.round(+a.day) || 0, at = null;
    if (day) { var dx = P.days[day - 1]; if (!dx) return 'Fout: dag ' + day + ' bestaat niet (1 tot ' + P.total + ').'; at = iso(dx.date); }
    if (!ll && !at) return 'Fout: geef coördinaten of een dag.';
    if (ll && !at) {
      var nd0 = nearDay(ll);
      if (!nd0.x || nd0.km > 60) {
        var xy0 = toXY(ll[0], ll[1]), alt = Object.keys(R.routes).filter(function (k) { return k !== S.route; }).map(function (k) { return { k: k, km: minDistRoute(k, xy0) }; }).sort(function (p, q) { return p.km - q.km; });
        return 'Niet toegevoegd: ' + a.name + ' ligt ' + (nd0.x ? Math.round(nd0.km) + ' km van route ' + S.route + ' (dichtst bij dag ' + (nd0.x.i + 1) + ')' : 'buiten het gebied van de reis') + '. ' + (alt[0] && alt[0].km < 40 ? 'Route ' + alt[0].k + ' komt er op ' + Math.round(alt[0].km) + ' km langs. ' : '') + 'Vraag de groep of ze van route willen wisselen (set_route) of de omweg toch willen maken; in dat laatste geval add_stop opnieuw met een vaste dag.';
      }
    }
    var it = addMine({ n: a.name, w: a.place, d: a.note, ll: ll, at: at, url: a.url });
    buildPlan(); var o = mineRadar().filter(function (m) { return m.it.id === it.id; })[0];
    return 'Toegevoegd (' + it.id + '): ' + it.n + (o && o.x ? ' op dag ' + (o.x.i + 1) + ' (' + fD(o.x.date) + ')' + (o.km != null ? ', ' + Math.round(o.km) + ' km van de route' : '') + (o.far ? '. Let op: dat is ver van de route.' : '.') : '. Let op: ligt niet op de huidige route.');
  },
  remove_stop: function (a) { return delMine(a.id) ? 'Weggehaald.' : 'Fout: geen eigen stop met id ' + a.id + '.'; },
  save_plan: function (a) { var nm = savePlan(a.name); renderSaved(); return nm ? 'Bewaard als "' + nm + '". Staat op de Plan-tab onder Bewaard.' : 'Fout: bewaren lukte niet.'; },
  preview_route: function (a) {
    if (!R.routes[a.route]) return 'Fout: onbekende route';
    var st = STYLES.indexOf(a.style) >= 0 ? a.style : S.style, lm = st === 'sprint' ? LIMS.road : LIM.road;
    var n = Math.max(lm[0], Math.min(lm[1], Math.round(+a.road_days) || S.n.road));
    var L = roadDays(a.route, n, { style: st, stayAt: st === 'sprint' ? {} : S.stayAt });
    var h = 0, mx = 0, mi = 0; L.forEach(function (x) { h += x.d.h; mi += x.d.mi; mx = Math.max(mx, x.d.h); });
    return 'Voorbeeld (niets veranderd): route ' + a.route + ' (' + R.routes[a.route].name + '), stijl ' + st + ', ' + n + ' dagen onderweg. Totaal ' + hrs(h) + ' rijden, ' + Math.round(mi) + ' mijl, langste dag ' + hrs(mx) + '.\n' +
      roadLines(L, 'Seattle').join('\n') + '\nBBQ langs deze route: ' + (bbqNear(L).join(', ') || 'geen') + '.';
  }
};
var MUT = { set_route: 1, set_days: 1, set_style: 1, set_nights: 1, bbq: 1, set_car: 1, set_hotels: 1, add_stop: 1, remove_stop: 1, save_plan: 1 };
function botRun(name, input) {
  var f = BOT_DO[name]; if (!f) return { t: 'Fout: onbekende tool', err: true };
  var out;
  try { out = f(input || {}); } catch (e) { return { t: 'Fout: ' + e.message, err: true }; }
  if (MUT[name] && !/^(Fout|Niet toegevoegd)/.test(out)) { S = sanitize(S); changed(); out += '\n\nNieuwe planning:\n' + planText(); }
  return { t: out, err: /^(Fout|Niet toegevoegd)/.test(out) };
}
function botLogHTML() {
  if (!BOT.log.length) return '<p class="bot-empty">Vraag Redneck AI wat je wilt: wat er te doen is onderweg, of iets op de route past, openingstijden. Hij past de planning aan, zet plekken in de rit en bewaart planningen. Alles wat hij verandert kun je terugdraaien.</p>';
  return BOT.log.map(function (m) {
    if (m.r === 'me') return '<div class="bm me">' + esc(m.t) + '</div>';
    if (m.r === 'act') return '<div class="bm act">' + esc(m.t) + '</div>';
    if (m.r === 'err') return '<div class="bm err">' + esc(m.t) + '</div>';
    if (m.r === 'src') return '<div class="bm src">Bronnen: ' + (m.l || []).map(function (x) { return '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(String(x.title).slice(0, 60)) + '</a>'; }).join(' · ') + '</div>';
    return '<div class="bm bot">' + esc(String(m.t).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '$1')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>') + '</div>';
  }).join('');
}
function botHTML() {
  return '<div class="sh-pad sh-plain bot-sh"><div class="over">AI-assistent</div><h2 class="h1">Redneck AI</h2>' +
    '<div class="bot-log" id="bot-log" aria-live="polite">' + botLogHTML() + (BOT.busy ? '<div class="bm bot typing"><i></i><i></i><i></i></div>' : '') + '</div>' +
    (BOT.log.length ? '' : '<div class="bot-chips">' + BOT_CHIPS.map(function (c) { return '<button class="pill" data-bot-chip>' + esc(c) + '</button>'; }).join('') + '</div>') +
    '<div class="bot-tools">' + (BOT.undo ? '<button class="pill" data-bot-undo>' + I.reset + ' Terugdraaien</button>' : '') + (BOT.log.length ? '<button class="pill" data-bot-new>Nieuw gesprek</button>' : '') + (BOT.spent != null ? '<span class="bot-budget">Redneck AI vandaag: $' + BOT.spent.toFixed(2).replace('.', ',') + ' van $' + BOT.limit + ' gebruikt</span>' : '') + '</div>' +
    '<form class="bot-in" id="bot-form"><textarea id="bot-q" rows="1" maxlength="800" placeholder="Bijv. twee nachten in Bend" aria-label="Vraag aan Redneck AI"' + (BOT.busy ? ' disabled' : '') + '></textarea><button class="bot-send" aria-label="Versturen"' + (BOT.busy ? ' disabled' : '') + '>' + I.send + '</button></form></div>';
}
function openBot() { openSheet(botHTML(), { type: 'bot' }); botScroll(); }
function botPaint() {
  if (!sheetOpen || !CTX || CTX.type !== 'bot') return;
  var q = $('#bot-q'), val = q ? q.value : '', foc = document.activeElement === q;
  $('#sheet .body').innerHTML = botHTML(); botScroll();
  var q2 = $('#bot-q'); if (q2) { q2.value = val; if (foc && !BOT.busy) q2.focus(); }
}
function botScroll() { var b = $('#sheet .body'); if (b) b.scrollTop = b.scrollHeight; }
function botAsk(text) {
  text = String(text || '').trim(); if (!text || BOT.busy) return;
  BOT.undo = JSON.stringify(S);
  BOT.log.push({ r: 'me', t: text });
  var blk = { type: 'text', text: '<planning>\n' + planText() + '\n</planning>\n\n' + text }, last = BOT.msgs[BOT.msgs.length - 1];
  if (last && last.role === 'user') last.content.push(blk); else BOT.msgs.push({ role: 'user', content: [blk] });
  botSave(); botLoop(0);
}
function botLoop(step) {
  BOT.busy = true; botPaint();
  var code = localStorage.getItem('rt27:code') || '';
  fetch('api/chat', { method: 'POST', headers: { 'content-type': 'application/json', 'x-crew-code': code }, body: JSON.stringify({ messages: BOT.msgs }) })
    .then(function (r) { return r.json().catch(function () { return { error: 'http' + r.status }; }).then(function (j) { j.httpStatus = r.status; return j; }); })
    .then(function (j) {
      if (j.spent != null) { BOT.spent = j.spent; BOT.limit = j.limit; }
      if (j.error) return botFail(j.error);
      if (j.spent != null) { BOT.spent = j.spent; BOT.limit = j.limit; }
      BOT.msgs.push({ role: 'assistant', content: j.content });
      var said = j.content.filter(function (c) { return c.type === 'text' && c.text.trim(); }).map(function (c) { return c.text.trim(); }).join('\n\n');
      if (said) BOT.log.push({ r: 'bot', t: said });
      if (j.sources && j.sources.length) BOT.log.push({ r: 'src', l: j.sources.filter(function (x) { return /^https:\/\//.test(x.url); }).slice(0, 6) });
      if (j.stop_reason === 'refusal') BOT.log.push({ r: 'err', t: 'Daar kan Redneck AI niet mee helpen.' });
      var uses = j.content.filter(function (c) { return c.type === 'tool_use'; });
      if (j.stop_reason === 'tool_use' && uses.length) {
        var res = uses.map(function (u) {
          var o = botRun(u.name, u.input);
          if (MUT[u.name] && !o.err) BOT.log.push({ r: 'act', t: botActText(u.name, u.input) });
          return { type: 'tool_result', tool_use_id: u.id, content: o.t, is_error: o.err };
        });
        BOT.msgs.push({ role: 'user', content: res }); botSave(); render();
        if (step < 8) return botLoop(step + 1);
        BOT.log.push({ r: 'err', t: 'Redneck AI deed te veel stappen achter elkaar en is gestopt. Kijk of de planning klopt.' });
      }
      if (j.stop_reason === 'max_tokens' && !said) BOT.log.push({ r: 'err', t: 'Het antwoord werd te lang. Probeer een kortere vraag.' });
      BOT.busy = false; botSave(); botPaint();
    })
    .catch(function () { botFail('net'); });
}
function botActText(name, a) {
  if (name === 'set_route') return '🗺️ Route ' + a.route + ': ' + R.routes[a.route].name;
  if (name === 'set_days') return '📅 ' + SEGN[a.part] + ': ' + S.n[a.part] + ' dagen';
  if (name === 'set_style') return '🧭 Reisstijl: ' + STYLEN[a.style];
  if (name === 'set_nights') return '🛏️ ' + a.town + ': ' + (+a.nights ? a.nights + (+a.nights === 1 ? ' nacht' : ' nachten') : 'automatisch');
  if (name === 'bbq') return '🍖 BBQ-lijst: ' + (a.add || []).map(function (id) { var b = R.bbq.filter(function (x) { return x.id === id; })[0]; return b ? '+ ' + b.n : ''; }).concat((a.remove || []).map(function (id) { var b = R.bbq.filter(function (x) { return x.id === id; })[0]; return b ? '− ' + b.n : ''; })).filter(Boolean).join(', ');
  if (name === 'set_car') return '🔑 Auto: ' + carById(a.car).n;
  if (name === 'set_hotels') return '🛏️ Hotels: ' + a.level;
  if (name === 'add_stop') return '📍 Toegevoegd aan de rit: ' + a.name;
  if (name === 'remove_stop') return '📍 Eigen stop weggehaald';
  if (name === 'save_plan') return '💾 Planning bewaard: ' + a.name;
  return name;
}
function botFail(err) {
  // drop the unanswered tail so the conversation stays valid: back to the last complete assistant answer
  while (BOT.msgs.length && !(BOT.msgs[BOT.msgs.length - 1].role === 'assistant' && !BOT.msgs[BOT.msgs.length - 1].content.some(function (c) { return c.type === 'tool_use'; }))) BOT.msgs.pop();
  var t = { code: 'Redneck AI vraagt om de crewcode.', nokey: 'Redneck AI staat nog niet aan: er is geen AI-model gekoppeld in Azure.', limit: 'Redneck AI heeft het budget van vandaag op ($' + (BOT.limit || 2) + ' per dag). Morgen kan het weer.', budget: 'Redneck AI kan het dagbudget nu niet controleren en zegt daarom even niets. Probeer het later nog eens.', timeout: 'Dat duurde te lang. Probeer het nog eens of stel een kortere vraag.', busy: 'Het is even druk. Probeer het over een minuut nog eens.', long: 'Het gesprek is te lang geworden. Begin een nieuw gesprek.', net: 'Geen verbinding met Redneck AI. Ben je online?', http404: 'Redneck AI werkt alleen in de Azure-versie van de app.', http405: 'Redneck AI werkt alleen in de Azure-versie van de app.' }[err] || 'Er ging iets mis (' + err + '). Probeer het nog eens.';
  BOT.log.push({ r: 'err', t: t }); BOT.busy = false; botSave(); botPaint();
  if (err === 'code') setTimeout(botCode, 200);
}
function botCode() {
  var c = prompt('Crewcode voor Redneck AI:', localStorage.getItem('rt27:code') || '');
  if (c === null) return;
  localStorage.setItem('rt27:code', c.trim());
  var L = BOT.log, e = L.length - 1; // ask the same question again with the code
  if (e > 0 && L[e].r === 'err' && L[e - 1].r === 'me') { var q = L[e - 1].t; L.splice(e - 1, 2); botAsk(q); }
}

/* ------------------------------------------------------------------ sheet */
var sheetOpen = false, layers = [], CTX = null;
function pushLayer(name) { layers.push(name); history.pushState({ layer: name }, ''); }
function openSheet(html, ctx, dir) {
  var sh = $('#sheet'), body = $('.body', sh);
  CTX = ctx || null;
  body.innerHTML = html; body.scrollTop = 0;
  if (dir) { body.classList.remove('in-l', 'in-r'); void body.offsetWidth; body.classList.add(dir > 0 ? 'in-r' : 'in-l'); }
  if (!sheetOpen) { sheetOpen = true; sh.classList.add('on'); $('#scrim').classList.add('on'); sh.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; pushLayer('sheet'); setTimeout(function () { $('.x', sh).focus({ preventScroll: true }); }, 50); }
}
function refreshSheet() { // re-render the open sheet after a change
  if (!sheetOpen || !CTX) return;
  var b = $('#sheet .body'), top = b.scrollTop;
  if (CTX.type === 'day') openDay(CTX.i); else if (CTX.type === 'stop') openStop(CTX.key); else if (CTX.type === 'rn') openRn(CTX.id); else if (CTX.type === 'bbq') openBbq(CTX.id); else if (CTX.type === 'flights') openFlights(); else return;
  b.scrollTop = top;
}
function hideSheet() {
  var sh = $('#sheet'); sheetOpen = false; CTX = null; sh.classList.remove('on'); sh.style.transform = ''; $('#scrim').classList.remove('on'); sh.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
}
function closeTop() { if (layers.length) history.back(); }
window.addEventListener('popstate', function () {
  var l = layers.pop();
  if (l === 'sheet') hideSheet();
  else if (l === 'map') { if (sheetOpen) { hideSheet(); } closeMap(); }
});
(function sheetDrag() {
  var y0 = null, dy = 0, sh, sx = null, sy = 0;
  document.addEventListener('DOMContentLoaded', function () {
    sh = $('#sheet'); var body = $('.body', sh);
    sh.addEventListener('touchstart', function (e) {
      var t = e.touches[0]; sx = t.clientX; sy = t.clientY;
      if (e.touches.length > 1 || e.target.closest('input,.hscroll')) sx = null;
      if (body.scrollTop > 0 && !e.target.closest('.grab')) { y0 = null; return; } y0 = t.clientY; dy = 0;
    }, { passive: true });
    sh.addEventListener('touchmove', function (e) {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy > 0 && Math.abs(e.touches[0].clientX - (sx == null ? 0 : sx)) < dy) { sh.style.transition = 'none'; sh.style.transform = 'translateY(' + dy + 'px)'; if (e.cancelable) e.preventDefault(); } else { y0 = null; sh.style.transform = ''; }
    }, { passive: false });
    sh.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0];
      if (sx != null && CTX && CTX.type === 'day') {
        var dx = t.clientX - sx, ddy = t.clientY - sy;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(ddy) * 1.8) {
          var ni = CTX.i + (dx < 0 ? 1 : -1);
          sh.style.transition = ''; sh.style.transform = ''; y0 = null;
          if (ni >= 0 && ni < P.days.length) openDay(ni, dx < 0 ? 1 : -1);
          return;
        }
      }
      if (y0 == null) return; sh.style.transition = ''; if (dy > 110) closeTop(); else sh.style.transform = ''; y0 = null;
    });
  });
})();

/* ------------------------------------------------------------------ flights */
function yymmdd(d) { return iso(d).slice(2).replace(/-/g, ''); }
function openFlights() {
  var dd = domDate(), h = '<div class="sh-hero"><img src="' + img('flight') + '" alt=""></div><div class="sh-head"><div class="over">Vluchten</div><h2 class="h1">Heen & terug</h2><p class="lead">Geboekt bij KLM. Verandert een datum, dan rekent de app de dagen opnieuw uit.</p></div><div class="sh-pad">';
  h += '<div class="fl-edit card"><label><span>✈️ Heen · Amsterdam → ' + (S.n.nyc ? 'New York' : 'Seattle') + '</span><input type="date" id="f-dep" value="' + S.dep + '" min="2027-01-01" max="2027-12-31"></label>' +
    '<label><span>✈️ Terug · San Francisco → Amsterdam</span><input type="date" id="f-ret" value="' + S.ret + '" min="2027-01-01" max="2027-12-31"></label>' +
    '<p class="small mute" style="margin:6px 2px 0">' + (S.dep === R.flights.out.date ? 'Heen: ' + R.flights.out.dep + ' vanaf Schiphol, landing JFK ' + R.flights.out.arr + '. ' : '') + (S.ret === R.flights.back.date ? 'Terug: ' + R.flights.back.dep + ' vanaf SFO, landing Schiphol ' + fDL(addD(pd(S.ret), 1)) + ' om ' + R.flights.back.arr + '.' : 'Landing in Amsterdam: ' + fDL(addD(pd(S.ret), 1)) + '.') + ' Klopt een datum niet met jullie boeking? Pas hem hier aan.</p></div>';
  h += '<button class="toggle card" id="lock-t" role="switch" aria-checked="' + S.lock + '" style="margin-top:10px"><span>Data liggen vast<small>Dag erbij = elders een dag eraf</small></span><span class="sw"></span></button>';
  if (S.n.nyc && dd) {
    var q = 'https://www.skyscanner.nl/transport/vluchten/nyca/sea/' + yymmdd(dd) + '/?adultsv2=' + R.crew.length + '&cabinclass=economy&rtn=0';
    var g = 'https://www.google.com/travel/flights?q=' + encodeURIComponent('Flights from New York to Seattle on ' + iso(dd) + ' one way ' + R.crew.length + ' adults');
    h += '<h3 class="over" style="margin:26px 0 8px">Nog te boeken</h3><div class="card dom"><div class="dom-h"><b>New York → Seattle</b><span>' + fDL(dd) + ' · ' + plural(R.crew.length, 'persoon', 'personen') + '</span></div>' +
      '<p class="small mute">Rechtstreeks ± 6 uur (Alaska, Delta, JetBlue vanaf JFK of Newark). Vroeg vliegen = ’s middags al in Seattle. Dag verschuiven? Gebruik de knoppen bij New York en Seattle in Plan.</p>' +
      '<div class="hotels"><a class="btn pri" href="' + q + '" target="_blank" rel="noopener">Skyscanner</a><a class="btn" href="' + g + '" target="_blank" rel="noopener">Google Flights</a></div>' +
      '<button class="toggle" id="dom-t" role="switch" aria-checked="' + S.domBooked + '"><span>Geboekt<small>Vink aan zodra de tickets binnen zijn</small></span><span class="sw"></span></button></div>';
  }
  h += '<div class="note"><span class="ic">🧑‍🎓</span><span>' + (S.n.nyc ? 'Laurens vliegt zelf van Seattle naar New York en sluit daar aan. ' : '') + 'Na de reis vliegt hij van San Francisco terug naar Seattle.</span></div></div>';
  openSheet(h, { type: 'flights' });
}
function setDates(dep, ret) {
  var t = Object.assign({}, S, { dep: dep, ret: ret, n: Object.assign({}, S.n) }), T = tripLen(t);
  if (!(T >= minSum(t) && T <= maxSum(t))) { toast('Kies een reis van ' + (minSum(t) - 0) + ' tot ' + maxSum(t) + ' dagen'); return false; }
  S.dep = dep; S.ret = ret; if (S.lock) fitTotal(S); changed(); return true;
}

/* ------------------------------------------------------------------ export: Google My Maps (KML) & agenda (ICS) */
var GEO = null;
function geoPath(d) { // sample a day path into lat/lon points
  if (!GEO) { GEO = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); GEO.setAttribute('style', 'position:absolute;width:0;height:0;visibility:hidden'); document.body.appendChild(GEO); }
  var el = document.createElementNS('http://www.w3.org/2000/svg', 'path'); el.setAttribute('d', d); GEO.appendChild(el);
  var L = el.getTotalLength(), n = Math.max(2, Math.min(80, Math.round(L * 1.5))), out = [];
  for (var i = 0; i <= n; i++) { var q = el.getPointAtLength(L * i / n); out.push([q.x, q.y]); }
  GEO.removeChild(el); return out;
}
function xmlEsc(s) { return String(s).replace(/[<>&'"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]; }); }
function kmlPt(ll) { return ll[1].toFixed(5) + ',' + ll[0].toFixed(5) + ',0'; }
function buildKML() {
  var r = R.routes[S.route], o = [];
  function pm(name, desc, style, geom) { o.push('<Placemark><name>' + xmlEsc(name) + '</name>' + (desc ? '<description>' + xmlEsc(desc) + '</description>' : '') + '<styleUrl>#' + style + '</styleUrl>' + geom + '</Placemark>'); }
  o.push('<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + xmlEsc('Roadtrip 2027 · ' + r.name) + '</name>' +
    '<Style id="stop"><IconStyle><color>ff8b3dff</color><scale>1.2</scale></IconStyle></Style><Style id="hl"><IconStyle><color>ff3fd2ff</color><scale>.9</scale></IconStyle></Style>' +
    '<Style id="rn"><IconStyle><color>ff17a0d4</color><scale>1.1</scale></IconStyle></Style><Style id="road"><LineStyle><color>ff1f8aff</color><width>4</width></LineStyle></Style>');
  o.push('<Folder><name>Slapen</name>');
  stops().forEach(function (st, k) {
    var xy = st.seg === 'sea' ? START : st.end ? END : st.g ? st.g.pos : null, ll = st.seg === 'nyc' ? [40.758, -73.9855] : toLL(xy[0], xy[1]);
    pm((k + 1) + '. ' + st.town, fD(st.from) + ' – ' + fD(addD(st.from, st.nights)) + ' · ' + plural(st.nights, 'nacht', 'nachten'), 'stop', '<Point><coordinates>' + kmlPt(ll) + '</coordinates></Point>');
  });
  o.push('</Folder><Folder><name>Rijdagen</name>');
  P.road.forEach(function (x) {
    if (!x.d.p || x.d.h <= 1.5) return;
    var pts = geoPath(x.d.p).map(function (q) { return kmlPt(toLL(q[0], q[1])); }).join(' ');
    pm('Dag ' + (x.i + 1) + ' · ' + dayTitle(x), fD(x.date) + ' · ' + hrs(x.d.h) + ' · ' + nf(km(x.d.mi)) + ' km', 'road', '<LineString><tessellate>1</tessellate><coordinates>' + pts + '</coordinates></LineString>');
  });
  o.push('</Folder><Folder><name>Highlights</name>');
  var seen = {};
  P.days.forEach(function (x) {
    if (x.seg === 'home') return;
    (x.d.st || []).forEach(function (id) { var p = R.pois[id]; if (!p || !p.ll || seen[id] || p.c === 'air') return; seen[id] = 1; pm(p.n, 'Dag ' + (x.i + 1) + ' · ' + p.d, 'hl', '<Point><coordinates>' + kmlPt(p.ll) + '</coordinates></Point>'); });
  });
  o.push('</Folder><Folder><name>Redneck Radar</name>');
  radar().forEach(function (q) { if (q.checked || (!q.far && q.status !== 'off')) pm(q.it.e + ' ' + q.it.n, (q.far ? '' : 'Dag ' + (q.x.i + 1) + ' · ') + q.it.when + ' · ' + q.it.d, 'rn', '<Point><coordinates>' + kmlPt(q.it.ll) + '</coordinates></Point>'); });
  o.push('</Folder></Document></kml>');
  return o.join('\n');
}
function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function icsFold(l) { var out = []; while (l.length > 72) { out.push(l.slice(0, 72)); l = ' ' + l.slice(72); } out.push(l); return out.join('\r\n'); }
function buildICS() {
  var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Roadtrip 2027//NL', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Roadtrip 2027'];
  var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  P.days.forEach(function (x) {
    var d = x.d, blocks = (d.parts ? [].concat.apply([], d.parts.map(function (p) { return p.b; })) : d.b).map(function (b) { return b[0] + ': ' + b[1].join(' '); }).join('\n');
    var desc = blocks + (d.sl ? '\n\nSlapen: ' + d.sl : '') + (x.seg === 'road' && d.h > 1.5 ? '\nRijden: ' + hrs(d.h) + ' · ' + nf(km(d.mi)) + ' km' : '');
    L.push('BEGIN:VEVENT', 'UID:rt27-' + iso(x.date) + '-' + x.i + '@roadtrip2027', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + iso(x.date).replace(/-/g, ''), 'DTEND;VALUE=DATE:' + iso(addD(x.date, 1)).replace(/-/g, ''),
      icsFold('SUMMARY:' + icsEsc(SEG[x.seg].e + ' Dag ' + (x.i + 1) + ' · ' + dayTitle(x))), icsFold('DESCRIPTION:' + icsEsc(desc)), 'TRANSP:TRANSPARENT', 'END:VEVENT');
  });
  L.push('END:VCALENDAR');
  return L.join('\r\n');
}
function download(name, type, text) {
  var blob = new Blob([text], { type: type });
  try {
    var f = new File([blob], name, { type: type });
    if (navigator.canShare && navigator.canShare({ files: [f] }) && /iPhone|iPad|Android/i.test(navigator.userAgent)) { navigator.share({ files: [f], title: name }).catch(function () {}); return; }
  } catch (e) {}
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  toast('⬇️ ' + name + ' gedownload');
}
function openExport() {
  var h = '<div class="sh-pad sh-plain"><div class="over">Meenemen</div><h2 class="h1">Exporteer je route</h2><p class="lead">Zet het plan in Google Maps of in je agenda.</p>' +
    '<div class="exp card"><div class="exp-h"><span class="ei">🗺️</span><span><b>Google Maps · navigeren</b><small>Opent de route met je slaapplekken als tussenstops (max. 9).</small></span></div><a class="btn pri block" href="' + routeGm() + '" target="_blank" rel="noopener">' + I.nav + ' Open in Google Maps</a></div>' +
    '<div class="exp card"><div class="exp-h"><span class="ei">📍</span><span><b>Google My Maps · alles op één kaart</b><small>Slaapplekken, rijdagen, highlights en je Redneck Radar-lijst.</small></span></div>' +
    '<button class="btn block" data-act="kml">' + I.down2 + ' Download .kml</button><ol class="steps-ol"><li>Open <a href="https://www.google.com/mymaps" target="_blank" rel="noopener">google.com/mymaps</a> en maak een nieuwe kaart.</li><li>Kies <b>Importeren</b> en selecteer het bestand.</li><li>Delen met de crew: de kaart staat daarna ook in Google Maps onder <b>Opgeslagen → Kaarten</b>.</li></ol></div>' +
    '<div class="exp card"><div class="exp-h"><span class="ei">📅</span><span><b>Agenda</b><small>Elke dag als afspraak voor de hele dag, met programma en slaapplek.</small></span></div><button class="btn block" data-act="ics">' + I.down2 + ' Download .ics</button></div>' +
    '<div class="exp card"><div class="exp-h"><span class="ei">📬</span><span><b>Deel met vrienden</b><small>Een link waarmee zij precies dit plan openen.</small></span></div><button class="btn block" data-act="share">' + I.share + ' Deel dit plan</button></div></div>';
  openSheet(h, { type: 'export' });
}

/* ------------------------------------------------------------------ eggs */
var EGGS = [
  ['honk', '📯', 'Truckerhoorn', 'Tik een paar keer snel op het logo.'],
  ['bigfoot', '🦶', 'Sasquatch-spotter', 'Iemand verstopt zich in de redwoods. Kijk goed op de kaart.'],
  ['dbcooper', '🪂', 'D.B. Cooper', 'Een sterretje langs de Columbia River.'],
  ['hyperion', '🌲', 'Hyperion', 'De hoogste boom ter wereld staat ergens op de kaart.'],
  ['goonies', '💀', 'Goonies', 'Astoria heeft een geheim.'],
  ['doubtfire', '🧹', 'Hellooo!', 'Ook in San Francisco twinkelt iets.'],
  ['yeehaw', '🤠', 'Yeehaw!', 'Wat roept een cowboy? Zet het op je nummerplaat.'],
  ['karl', '🌫️', 'Karl the Fog', 'De mist van San Francisco heeft een naam. Probeer die als nummerplaat.'],
  ['cheat', '🎮', 'Cheater', 'Een beroemde cheatcode van zeven letters.'],
  ['oranje', '🧡', 'Oranje boven', 'Laat op je plaat zien waar je vandaan komt.'],
  ['speed', '⏱️', 'Speedrun', 'Maak de roadtrip zo kort mogelijk.'],
  ['slow', '🐢', 'Pensionado', 'En nu zo lang mogelijk.'],
  ['redneck', '🤠', 'Certified Redneck', 'Zet vijf dingen op je Redneck Radar-lijst.'],
  ['playback', '🎬', 'Regisseur', 'Speel de hele route af op de kaart.'],
  ['cb', '📻', 'Breaker breaker', 'Er is een geheime zender. Wat zegt een trucker op de CB?'],
  ['dj', '🎧', 'DJ', 'Maak een playlist in Spotify.']
];
function egg(id, silent) {
  if (S.eggs.indexOf(id) >= 0) return;
  S.eggs.push(id); save();
  var e = EGGS.filter(function (x) { return x[0] === id; })[0];
  if (e && !silent) toast(e[1] + ' Geheim ontgrendeld: ' + e[2] + ' (' + S.eggs.length + '/' + EGGS.length + ')', true);
  if (S.eggs.length === EGGS.length) setTimeout(function () { rain(['🏆', '🤠', '🛻', '🦶'], 40); toast('🏆 Alle geheimen gevonden.', true); }, 2600);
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
  HESOYAM: function () { toast('🎮 Cheat geactiveerd. Het budget blijft helaas hetzelfde.', true); if (navigator.vibrate) navigator.vibrate(200); setTimeout(function () { egg('cheat'); }, 2700); },
  ORANJE: function () { document.body.classList.toggle('oranje'); egg('oranje'); },
  NL: function () { document.body.classList.toggle('oranje'); egg('oranje'); },
  HONK: function () { horn(); egg('honk'); },
  BIGFOOT: function () { peek(); },
  SASQUATCH: function () { peek(); },
  BREAKER: function () { unlockCB(); },
  CB: function () { unlockCB(); },
  TENFOUR: function () { unlockCB(); }
};
function unlockCB() { var fresh = S.eggs.indexOf('cb') < 0; egg('cb'); S.station = 'cb19'; save(); radioStatic(); if (!fresh) toast('📻 Kanaal 19 staat al aan, good buddy'); setTimeout(function () { setTab('radio'); }, fresh ? 1200 : 400); }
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
  'nyc-0': 'Geen New York: jullie vliegen rechtstreeks naar Seattle.', 'nyc-5': 'Vijf dagen New York. Genoeg tijd voor Brooklyn en een middag Coney Island.',
  'sea-1': 'Eén dag Seattle: landen, slapen bij Laurens en de volgende ochtend de weg op.', 'sea-5': 'Vijf dagen Seattle, met ruimte voor een dagtrip.',
  'road-4': 'Korte roadtrip: reken op lange dagen achter het stuur.', 'road-10': 'Lange roadtrip: veel dagen met maar een paar uur rijden.',
  'sf-1': 'Eén dag San Francisco: aankomen, slapen en naar het vliegveld.', 'sf-5': 'Vijf dagen San Francisco, met tijd voor een dag Big Sur.', 'sf-6': 'Zes dagen Bay Area. Ruimte voor Big Sur en een dag Napa of Sausalito.'
};

/* ------------------------------------------------------------------ share */
function planCode() { return [S.route, S.n.nyc, S.n.sea, S.n.road, S.n.sf, S.car, S.stay, S.seaHome ? 1 : 0, S.rn.join('~'), S.style, S.bbq.join('~'), Object.keys(S.stayAt).map(function (t) { return t.replace(/[^A-Za-z ]/g, '') + '_' + S.stayAt[t]; }).join('~')].join('.'); }
function readCode(c) {
  var a = decodeURIComponent(String(c)).split('.'); if (a.length < 8) return false;
  var s = Object.assign({}, S, { route: a[0], n: { nyc: +a[1], sea: +a[2], road: +a[3], sf: +a[4] }, car: a[5], stay: a[6], seaHome: a[7] === '1' });
  if (a[8]) { var ok = R.redneck.concat(R.missions).map(function (x) { return x.id; }); s.rn = a[8].split('~').filter(function (x) { return ok.indexOf(x) >= 0; }); }
  if (a.length > 9) { s.style = a[9]; s.bbq = a[10] ? a[10].split('~') : []; s.stayAt = {}; (a[11] || '').split('~').forEach(function (p) { var q = p.split('_'); if (q[0] && q[1]) s.stayAt[q[0]] = +q[1]; }); }
  S = sanitize(s); save(); return true;
}
function share() {
  var url = location.origin + location.pathname + '#p=' + planCode();
  var r = R.routes[S.route], c = carById(S.car);
  var text = 'Mijn plan voor de roadtrip: ' + r.name + ' · ' + P.total + ' dagen (' + S.n.road + ' op de weg) · ' + c.n + '. Bekijk het hier:';
  function sheet() {
    openSheet('<div class="sh-pad sh-plain"><div class="over">Delen</div><h2 class="h1">Deel je plan</h2><p class="lead">' + esc(text) + '</p>' +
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
    '<ul class="menu-list"><li><button data-act="flights">' + I.plane + 'Vluchten & data</button></li><li><button data-act="export">' + I.down2 + 'Exporteer naar Google Maps of agenda</button></li><li><button data-act="share">' + I.share + 'Deel dit plan met de groep</button></li><li><button data-act="intro">' + I.play + 'Laadscherm opnieuw</button></li><li><button data-act="reset">' + I.reset + 'Plan terugzetten naar standaard</button></li></ul>' +
    '<h3 class="over" style="margin-top:24px">' + I.trophy.replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px"') + ' Geheimen · ' + got + '/' + EGGS.length + '</h3>' +
    '<div class="eggs">' + EGGS.map(function (e) { var ok = S.eggs.indexOf(e[0]) >= 0; return '<div class="egg' + (ok ? ' got' : '') + '"><b>' + (ok ? e[1] + ' ' + esc(e[2]) : '🔒 ???') + '</b>' + esc(e[3]) + '</div>'; }).join('') + '</div>' +
    '<p class="small mute" style="margin-top:22px">Prijzen, tijden en regels zijn indicaties van december 2026: check altijd de officiële sites. Wat je invult blijft op je eigen telefoon. Werkt ook zonder bereik.</p></div>';
  openSheet(h);
}
function openPlate() {
  var h = '<div class="sh-pad sh-plain"><div class="over">Garage</div><h2 class="h1">Eigen nummerplaat</h2><p class="lead">Maximaal 7 tekens. Een paar teksten ontgrendelen een geheim.</p>' +
    '<form class="plate-edit" id="plate-form"><input id="plate-in" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(S.plate) + '" aria-label="Tekst nummerplaat"><button class="btn pri" type="submit">Zet erop</button></form></div>';
  openSheet(h);
  setTimeout(function () { var i = $('#plate-in'); if (i) { i.focus(); i.select(); } }, 300);
}

/* ------------------------------------------------------------------ tabs & render */
var TABS = ['plan', 'dagen', 'garage', 'radio', 'budget'];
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
  if (tab === 'radio') renderRadio();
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
window.__rt = { S: function () { return S; }, P: function () { return P; }, roadDays: roadDays, setStyle: setStyle, changed: changed, bbq: function () { return bbqRadar(); }, plan: function () { return planText(); }, run: function (n, a) { return botRun(n, a); } }; // voor tests
function syncTodo(id, on) { var i = S.todo.indexOf(id); if (on && i < 0) S.todo.push(id); if (!on && i >= 0) S.todo.splice(i, 1); }
function missionPassed() {
  var el = document.createElement('div'); el.className = 'passed'; el.innerHTML = '<b>Missie geslaagd!</b><span>Alle to-do’s zijn afgevinkt</span>';
  document.body.appendChild(el); horn(); setTimeout(function () { el.remove(); }, 3600);
}

/* ------------------------------------------------------------------ launch screen */
// GTA-style loading screen: painted scenes that slowly pan and cross-fade, a new tip per scene, tap to start.
// f = which part of the painting the camera follows (0 = left edge, 1 = right edge), from → to.
var SLIDES = [
  { a: 'hero', t: 'Highway 101', p: 'Oregon Coast', f: [.22, .5] },
  { a: 'ggb', t: 'Golden Gate Bridge', p: 'San Francisco', f: [.62, .28] },
  { a: 'timessq', t: 'Times Square', p: 'New York', f: [.3, .7] },
  { a: 'yall', t: 'Ergens langs de I-5', p: 'Oregon', f: [.66, .4] },
  { a: 'drivethru', t: 'Tour-Thru Tree', p: 'Klamath, California', f: [.42, .76] },
  { a: 'dunes', t: 'Oregon Dunes', p: 'Florence', f: [.5, .74] },
  { a: 'craterlake', t: 'Crater Lake', p: 'Oregon', f: [.72, .4] },
  { a: 'bigsur', t: 'Bixby Bridge', p: 'Big Sur', f: [.32, .66] },
  { a: 'seattle', t: 'Elliott Bay', p: 'Seattle', f: [.7, .34] },
  { a: 'redwoods', t: 'Avenue of the Giants', p: 'Humboldt County', f: [.4, .6] }
];
var LN = { i: 0, layer: 0, t: 0, tips: [], shown: 0, at: 0, DUR: 8500, PAN: .2 };
function lnPlace(im, s, d) {
  var W = innerWidth, H = innerHeight, r = (im.naturalWidth || 3) / (im.naturalHeight || 2), w, h;
  if (W / H < r) { h = H; w = H * r; } else { w = W; h = W / r; }
  im.style.width = w + 'px'; im.style.height = h + 'px';
  function at(f, sc) {
    var x = Math.min(0, Math.max(W - w * sc, W / 2 - f * w * sc)), y = Math.min(0, Math.max(H - h * sc, (H - h * sc) / 2));
    return 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + sc + ')';
  }
  if (im._anim) im._anim.cancel();
  // gentle Ken Burns: only a short stretch of the planned pan, and a light zoom
  var mid = (s.f[0] + s.f[1]) / 2, f0 = mid + (s.f[0] - mid) * LN.PAN, f1 = mid + (s.f[1] - mid) * LN.PAN;
  var z = LN.shown % 2 ? [1.075, 1.04] : [1.04, 1.075];
  if (im.animate) im._anim = im.animate([{ transform: at(f0, z[0]) }, { transform: at(f1, z[1]) }], { duration: d, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });
  else im.style.transform = at(f1, z[1]);
}
function lnShow() {
  var el = $('#launch'); if (!el.classList.contains('on') || el.classList.contains('out')) return;
  var s = SLIDES[LN.i % SLIDES.length], imgs = $$('#ln-stage img'), im = imgs[LN.layer], old = imgs[1 - LN.layer];
  var go = function () {
    if (!el.classList.contains('on') || el.classList.contains('out')) return;
    lnPlace(im, s, LN.DUR + 3000);
    im.classList.add('on'); old.classList.remove('on');
    var loc = $('#ln-loc'); loc.innerHTML = '<small>' + esc(s.p) + '</small>' + esc(s.t); loc.classList.remove('in'); void loc.offsetWidth; loc.classList.add('in');
    if (LN.shown) {
      var tp = $('#ln-tip'), n = LN.shown; tp.classList.add('swap');
      setTimeout(function () { tp.textContent = LN.tips[n % LN.tips.length]; tp.classList.remove('swap'); }, 450);
    }
    var k = LN.i % SLIDES.length;
    $$('#ln-segs i').forEach(function (x, j) { x.className = j < k ? 'done' : j === k ? 'now' : ''; });
    LN.shown++; LN.i++; LN.layer = 1 - LN.layer;
    var nx = new Image(); nx.src = img(SLIDES[LN.i % SLIDES.length].a); // warm the cache for the next scene
    clearTimeout(LN.t); LN.t = setTimeout(lnShow, LN.DUR);
  };
  im.src = img(s.a);
  (im.decode ? im.decode() : Promise.resolve()).then(go, go);
}
function launch(force) {
  var el = $('#launch');
  var seen = false; try { seen = sessionStorage.getItem('rt27:launch') === '1'; } catch (e) {}
  if (!force && (seen || matchMedia('(prefers-reduced-motion: reduce)').matches)) { el.classList.add('gone'); return; }
  try { sessionStorage.setItem('rt27:launch', '1'); } catch (e) {}
  LN.tips = R.tips.slice().sort(function () { return Math.random() - .5; });
  $('#ln-tip').textContent = LN.tips[0];
  $('#ln-segs').innerHTML = SLIDES.map(function () { return '<i></i>'; }).join('');
  el.style.setProperty('--seg', LN.DUR + 'ms');
  $$('#ln-stage img').forEach(function (x) { x.classList.remove('on'); if (x._anim) x._anim.cancel(); });
  LN.i = 0; LN.shown = 0; LN.layer = 0; LN.at = Date.now();
  el.classList.remove('gone', 'out', 'ready'); el.classList.add('on');
  lnShow();
  clearTimeout(launch.a); launch.a = setTimeout(function () { el.classList.add('ready'); }, 2200);
}
function launchDone() {
  var el = $('#launch'); if (!el || !el.classList.contains('on') || el.classList.contains('out')) return;
  clearTimeout(LN.t); clearTimeout(launch.a);
  if (navigator.vibrate) navigator.vibrate(12);
  el.classList.add('out');
  setTimeout(function () {
    el.classList.remove('on', 'out', 'ready'); el.classList.add('gone');
    $$('#ln-stage img').forEach(function (x) { if (x._anim) x._anim.cancel(); x.classList.remove('on'); });
  }, 860);
}

/* ------------------------------------------------------------------ events */
document.addEventListener('click', function (e) {
  var t = e.target, b;
  if ((b = t.closest('[data-tab]'))) { setTab(b.getAttribute('data-tab')); return; }
  if (t.closest('[data-bot]')) { openBot(); return; }
  if ((b = t.closest('[data-bot-chip]'))) { botAsk(b.textContent); return; }
  if (t.closest('[data-bot-undo]')) { if (BOT.undo) { S = sanitize(Object.assign(JSON.parse(JSON.stringify(DEF)), JSON.parse(BOT.undo))); MINE = null; BOT.undo = null; changed(); BOT.log.push({ r: 'act', t: '↩️ Teruggedraaid naar de planning van voor je laatste vraag' }); botSave(); botPaint(); } return; }
  if (t.closest('[data-bot-new]')) { if (BOT.busy) return; BOT.msgs = []; BOT.log = []; BOT.undo = null; botSave(); botPaint(); return; }
  if ((b = t.closest('[data-route]'))) {
    S.route = b.getAttribute('data-route'); changed();
    var rail = $('#rail'), i = Object.keys(R.routes).indexOf(S.route), w = rail.children[0].offsetWidth + 12;
    if (Math.abs(rail.scrollLeft - i * w) > 4) rail.scrollTo({ left: i * w, behavior: 'smooth' });
    return;
  }
  if ((b = t.closest('[data-step]'))) {
    var k = b.getAttribute('data-step'), dd = +b.getAttribute('data-d');
    if (!canStep(k, dd)) return;
    var other = S.lock ? partner(k, dd) : null, v = S.n[k] + dd;
    S.n[k] = v; if (other) S.n[other] -= dd;
    changed();
    var q = quips[k + '-' + v];
    $('#quip').textContent = q || (other ? (dd > 0 ? '+1 ' : '−1 ') + SEG[k].n + ' · ' + (dd > 0 ? '−1 ' : '+1 ') + SEG[other].n : '');
    if (other) { var row = $('[data-row="' + other + '"]'); if (row) { row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash'); } }
    if (k === 'road' && v === LIM.road[0]) egg('speed');
    if (k === 'road' && v === LIM.road[1]) egg('slow');
    var nb = $('[data-step="' + k + '"][data-d="' + b.getAttribute('data-d') + '"]'); if (nb && !nb.disabled) nb.focus({ preventScroll: true });
    return;
  }
  if ((b = t.closest('[data-rn]'))) { toggleRn(b.getAttribute('data-rn')); render(); refreshSheet(); return; }
  if ((b = t.closest('[data-bbq]'))) { var on = toggleBbq(b.getAttribute('data-bbq')); if (on) toast('🍖 Op de lijst'); render(); refreshSheet(); return; }
  if ((b = t.closest('[data-mine-del]'))) { var mid = b.getAttribute('data-mine-del'), mit = S.mine.filter(function (x) { return x.id === mid; })[0]; if (mit && confirm(mit.n + ' van de rit halen?')) { delMine(mid); changed(); refreshSheet(); toast('📍 Weggehaald'); } return; }
  if (t.closest('[data-save-new]')) { var nm = prompt('Naam voor deze planning:', 'Route ' + S.route + ', ' + S.n.road + ' dagen onderweg'); if (nm !== null) { var sv = savePlan(nm); renderSaved(); toast(sv ? '💾 Bewaard: ' + sv : 'Bewaren lukte niet'); } return; }
  if ((b = t.closest('[data-save-load]'))) { var ln = loadPlan(b.getAttribute('data-save-load')); if (ln) toast('💾 Geladen: ' + ln); return; }
  if ((b = t.closest('[data-save-del]'))) { var sid = b.getAttribute('data-save-del'), sit = savedList().filter(function (x) { return x.id === sid; })[0]; if (sit && confirm('"' + sit.name + '" verwijderen?')) { delPlan(sid); renderSaved(); } return; }
  if ((b = t.closest('[data-bbq-open]')) && !t.closest('#mapfull')) { openBbq(b.getAttribute('data-bbq-open')); return; }
  if ((b = t.closest('[data-style]'))) { var stl = b.getAttribute('data-style'); if (setStyle(stl)) { changed(); toast(stl === 'sprint' ? '🏁 Snel naar San Francisco' : stl === 'basecamp' ? '⛺ Uitvalsbasis: lange ritten, vaker twee nachten' : '🛣️ Rondreizen'); } return; }
  if ((b = t.closest('[data-pin]'))) {
    var tw = b.getAttribute('data-pin'), stp = stops().filter(function (x) { return x.town === tw && x.seg === 'road'; })[0];
    if (stp) { S.stayAt[tw] = Math.max(1, Math.min(4, stp.nights + (+b.getAttribute('data-d')))); changed(); var nst = stops().filter(function (x) { return x.town === tw && x.seg === 'road'; })[0]; if (nst) openStop(nst.key); }
    return;
  }
  if ((b = t.closest('[data-pin-reset]'))) { var tw2 = b.getAttribute('data-pin-reset'); delete S.stayAt[tw2]; changed(); var rst = stops().filter(function (x) { return x.town === tw2 && x.seg === 'road'; })[0]; if (rst) openStop(rst.key); else closeTop(); return; }
  if ((b = t.closest('[data-rn-open]')) && !t.closest('#mapfull')) { openRn(b.getAttribute('data-rn-open')); return; }
  if (t.closest('[data-rn-all]')) { $('#rn-list').dataset.all = '1'; renderRadar(); return; }
  if ((b = t.closest('[data-stop]'))) { openStop(b.getAttribute('data-stop')); return; }
  if ((b = t.closest('[data-station]'))) {
    var sid = b.getAttribute('data-station'), was = S.station; S.station = sid; save();
    if (sid !== was) radioStatic();
    if (tab !== 'radio') { if (sheetOpen) closeTop(); setTab('radio'); } else renderRadio();
    var d0 = $('.stn.on'); if (d0) d0.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    return;
  }
  if ((b = t.closest('[data-sp]'))) {
    var sp = b.getAttribute('data-sp');
    if (sp === 'connect') SP.login(); else if (sp === 'logout') { localStorage.removeItem(SP.KEY); renderRadio(); toast('Spotify ontkoppeld'); } else makePlaylist(sp);
    return;
  }
  if (t.closest('#lock') || t.closest('#lock-t')) {
    S.lock = !S.lock; if (S.lock) { if (S.n.nyc < 1) S.n.nyc = 1; fitTotal(S); } else S.ret = iso(addD(pd(S.dep), sumN(S) - 1));
    changed(); refreshSheet(); toast(S.lock ? '🔒 Vluchtdata liggen vast' : '🔓 Vrij plannen: de terugreis schuift mee'); return;
  }
  if (t.closest('#dom-t')) { S.domBooked = !S.domBooked; syncTodo('t2', S.domBooked); changed(); refreshSheet(); if (S.domBooked) toast('✈️ New York → Seattle geboekt'); return; }
  if (t.closest('#flights')) { openFlights(); return; }
  if (t.closest('#map-play')) { if (!PB.el.length) pbStart(); else pbToggle(); return; }
  if (t.closest('#map-pb')) { openMap(true); return; }
  if (t.closest('#launch')) { launchDone(); return; }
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
    if (id === 't2') S.domBooked = ix < 0;
    save(); renderBudget();
    if (ix < 0 && R.todo.every(function (x) { return S.todo.indexOf(x.id) >= 0; })) missionPassed();
    return;
  }
  if (t.closest('#logo')) { logoTap(); return; }
  if (t.closest('#btn-share')) { share(); return; }
  if (t.closest('#btn-menu')) { openMenu(); return; }
  if ((b = t.closest('[data-act]'))) {
    var a = b.getAttribute('data-act');
    if (a === 'share') share();
    if (a === 'flights') { openFlights(); return; }
    if (a === 'export') { openExport(); return; }
    if (a === 'kml') { download('roadtrip-2027-route-' + S.route + '.kml', 'application/vnd.google-earth.kml+xml', buildKML()); return; }
    if (a === 'ics') { download('roadtrip-2027.ics', 'text/calendar', buildICS()); return; }
    if (a === 'intro') { closeTop(); setTimeout(function () { launch(true); }, 250); return; }
    if (a === 'reset' && !b.dataset.sure) { b.dataset.sure = '1'; b.lastChild.textContent = 'Zeker weten? Tik nogmaals (geheimen en to-do’s blijven)'; setTimeout(function () { delete b.dataset.sure; b.lastChild.textContent = 'Plan terugzetten naar standaard'; }, 4000); return; }
    if (a === 'reset') {
      var keep = { todo: S.todo, eggs: S.eggs, plate: S.plate, rn: S.rn, domBooked: S.domBooked, dep: S.dep, ret: S.ret, mig: S.mig }; S = sanitize(Object.assign(JSON.parse(JSON.stringify(DEF)), keep)); save();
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
  if (t.closest('#btn-export')) { openExport(); return; }
  if (t.closest('#map-open') || t.closest('#mapcard svg')) { openMap(); return; }
  if (t.closest('#map-close')) { closeTop(); return; }
  if (t.closest('#map-reset')) { FM.vb = fitVB(routeBounds(), innerWidth, innerHeight, 20); drawFull(); return; }
});
document.addEventListener('change', function (e) {
  var id = e.target.id;
  if (id === 'f-dep' || id === 'f-ret') {
    var a = $('#f-dep').value, b = $('#f-ret').value;
    if (a && b && setDates(a, b)) { toast('📅 Plan past zich aan: ' + plural(P.total, 'dag', 'dagen')); refreshSheet(); }
    else { $('#f-dep').value = S.dep; $('#f-ret').value = S.ret; }
  }
});
document.addEventListener('submit', function (e) {
  if (e.target.id === 'bot-form') { e.preventDefault(); var q = $('#bot-q'); if (q && q.value.trim() && !BOT.busy) { var v0 = q.value; q.value = ''; botAsk(v0); } return; }
  if (e.target.id === 'sp-form') {
    e.preventDefault(); var v = $('#sp-cid').value.trim().replace(/[^a-zA-Z0-9]/g, '');
    if (v.length < 20) { toast('Dat lijkt geen Client ID'); return; }
    localStorage.setItem(SP.ID, v); SP.login(); return;
  }
  if (e.target.id !== 'plate-form') return;
  e.preventDefault();
  var v = $('#plate-in').value.toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 7) || DEF.plate;
  S.plate = v; save(); $('#plate-txt').textContent = v; closeTop();
  setTimeout(function () { if (!tryCode(v)) toast('Nieuwe plaat: ' + v); }, 350);
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'bot-q') { e.preventDefault(); var f = $('#bot-form'); if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.m-pin')) { e.preventDefault(); mapTap(e.target); }
});
var ro = null;
window.addEventListener('resize', function () { clearTimeout(ro); ro = setTimeout(function () { if (tab === 'plan') renderMapCard(false); if ($('#mapfull').classList.contains('on')) drawFull(); if (tab === 'garage') { var r = $('#g-rail'); r.scrollLeft = gIdx * r.clientWidth; } }, 150); });
window.addEventListener('scroll', function () { $('.top').classList.toggle('scrolled', scrollY > 8); }, { passive: true });

/* ------------------------------------------------------------------ boot */
document.addEventListener('DOMContentLoaded', function () {
  // static icons
  $$('[data-i]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', I[el.getAttribute('data-i')]); });
  $('#hero-crew').innerHTML = R.crew.map(function (p) { return '<i style="background:' + p.color + '" title="' + esc(p.name) + '">' + crewIcon(p) + '</i>'; }).join('');
  var hsh = location.hash.replace('#', '');
  if (hsh.indexOf('p=') === 0) { if (readCode(hsh.slice(2))) setTimeout(function () { toast('📬 Gedeeld plan geladen'); }, 400); hsh = 'plan'; }
  var spBack = /[?&](code|error)=/.test(location.search);
  if (spBack) hsh = 'radio';
  setTab(hsh || 'plan', true);
  if (/github\.io$/.test(location.hostname)) $('#bot-fab').hidden = true; // geen /api op GitHub Pages
  if (spBack) { $('#launch').classList.add('gone'); SP.back().then(function (after) { renderRadio(); if (after) makePlaylist(after); }); }
  else launch();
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
