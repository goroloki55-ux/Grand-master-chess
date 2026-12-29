const C='lir-v1',OWN=['./','index.html','manifest.json','icon-192.png','icon-512.png'],LIBS=["https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js", "https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(OWN);await Promise.all(LIBS.map(async u=>c.put(u,await fetch(u,{mode:'no-cors'}))))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreVary:true}).then(r=>r||fetch(e.request))));
