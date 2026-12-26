// This app moved to /dotective/. Clear the old offline copy and step aside.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(/^(dotwork|databench)-/.test(k))await caches.delete(k);await self.registration.unregister()})()));
