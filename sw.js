const cacheName='cortex-001-v33'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','lab.js','engine.js','lessons.js','player.js','network.js','training.js','recordings.js','block.js','workshop.js','arena.js','diagnostics.js','experiment.js','qualify.js','worker.js','guide.js','review.js','practice.js','practice.py','python-worker.js'])))
self.onfetch=e=>{
 if(e.request.method==='GET') e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||load(e.request,c)))
}
async function load(request,cache){
 const response=await fetch(request)
 if(response.ok&&request.url.startsWith(new URL('runtime/',self.registration.scope).href)){
  await cache.put(request,response.clone())
 }
 return response
}
self.onactivate=e=>e.waitUntil(self.clients.claim())
