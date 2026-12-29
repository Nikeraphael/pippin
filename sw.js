const root=self.registration.scope,cacheName='pippin-'+root+'-2.7.0'
const assets=['./','./index.html','./icon-180.png','./icon-192.png','./icon-512.png','./app.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pippin-'+root+'-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||!assets.some(a=>new URL(a,root).href===e.request.url))return
e.respondWith((async()=>{let c=await caches.open(cacheName);try{const res=await fetch(e.request);if(res.ok){await c.put(e.request,res.clone());return res}return await c.match(e.request)||res}catch{return await c.match(e.request)||Response.error()}})())
})
