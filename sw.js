// önce internetten al (güncellemeler hemen gelsin), internet yoksa son kopyayı aç
const C='rdtr-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k));}return r;}).catch(()=>caches.match(q,{ignoreSearch:true})));});
