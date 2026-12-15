/* Morvandria RPG Service Worker: holt immer die neueste Version aus dem Netz.
   Nur wenn das Netz fehlt, wird die zuletzt geladene Startseite gezeigt. Firebase und Google werden nie angefasst. */
const CACHE='emberfall-shell-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('./index.html',c)).catch(()=>{});return res}).catch(()=>caches.match('./index.html')))}});
