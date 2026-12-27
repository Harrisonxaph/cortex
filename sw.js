const cacheName='cortex-001-v11'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','lab.js','engine.js','lessons.js','player.js','network.js','training.js','recordings.js','workshop.js','arena.js','diagnostics.js'])))
self.onfetch=e=>{
 if(e.request.method==='GET') e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
}
