const C='gym-1';
const F=['./','index.html','manifest.webmanifest','syne.woff2','figtree.woff2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gym-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Siempre responde con lo guardado; la red solo se usa si falta algo
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
