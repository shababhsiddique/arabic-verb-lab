const CACHE = 'arabic-verb-lab-f030bd636e19-pwa1';
const ROOT = new URL('./', self.location.href).href;
const FILES = ['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('arabic-verb-lab-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin||!u.href.startsWith(ROOT))return;
if(e.request.mode==='navigate'||u.href===ROOT+'offline.html'){e.respondWith(caches.open(CACHE).then(c=>c.match(ROOT+'index.html')).then(r=>r||fetch(e.request)));return;}
if(FILES.includes(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
