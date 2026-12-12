const C='yz-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin&&!u.hostname.endsWith('jsdelivr.net'))return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{const n=fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(k=>k.put(r,y))}return x}).catch(()=>c);return c||n}))});
