/* West Coast Roadtrip 2027 · offline cache */
const CACHE='wc27-v8-f33f14ddc0';
const FILES=["./", "index.html", "css/app.css?v=8", "js/config.js?v=8", "js/data.js?v=8", "js/app.js?v=8", "fonts/anton.woff2", "fonts/passion-one-900.woff2", "fonts/mr-dafoe.woff2", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "img/bigfoot.avif", "img/bigsur.avif", "img/cannon.avif", "img/car-ev.avif", "img/car-jeep.avif", "img/car-minivan.avif", "img/car-pickup.avif", "img/car-suv.avif", "img/cover.avif", "img/craterlake.avif", "img/drivethru.avif", "img/dunes.avif", "img/flight.avif", "img/ggb.avif", "img/goldyose.avif", "img/gorge.avif", "img/hero.avif", "img/hoh.avif", "img/napa.avif", "img/nyc.avif", "img/rainier.avif", "img/redwoods.avif", "img/sanfrancisco.avif", "img/seattle.avif", "img/shasta.avif", "img/smithrock.avif", "img/thorswell.avif", "img/timessq.avif", "img/yall.avif", "img/yosemite.avif"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wc27-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(caches.open(CACHE).then(c=>c.match('index.html')).then(m=>m||fetch(r)).catch(()=>fetch(r)));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
});
