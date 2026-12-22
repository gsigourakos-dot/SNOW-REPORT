const C="xioni-v1",A=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r.url,{cache:"no-cache"}).then(x=>{if(x.ok)c.put(r.url,x.clone());return x});
    if(!hit)return net;net.catch(()=>{});
    return Promise.race([net.then(x=>x.ok?x:hit),new Promise(z=>setTimeout(()=>z(hit),3500))]).catch(()=>hit)})())});
