// Dernière version : vide les caches de l'ancienne appli et se désinstalle.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('craie-'))await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url);
})())});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request))});
