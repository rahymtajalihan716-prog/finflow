const CACHE='ffbeta-static-v14-links';
const PDF_ASSETS=['../pdf.min.mjs','../pdf.worker.min.mjs'];
const ASSETS=['./links.js','./index.html','./manifest.json','./FinFlow-Beta.txt','./FinFlow-Beta.scriptable'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ffbeta-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
if(u.href===new URL('./links.js',self.location.href).href){e.respondWith(caches.open(CACHE).then(async c=>{try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r;}}catch{}return c.match(e.request);}));return;}
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));}
else if(!u.search&&PDF_ASSETS.some(a=>new URL(a,self.location.href).href===u.href)){e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}));}
else if(!u.search&&ASSETS.some(a=>new URL(a,self.location.href).href===u.href)){e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));}});
