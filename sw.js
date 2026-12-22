const cache='hero-free-v1-'+self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./index.html','./192.png','./512.png','./manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
const url=new URL(e.request.url)
if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
const file=url.href.slice(self.registration.scope.length).split('?')[0]||'index.html'
if(!['index.html','192.png','512.png','manifest.webmanifest'].includes(file))return
e.respondWith((async()=>{const c=await caches.open(cache);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(file,r.clone());return r}catch{return c.match(file)}})())})
