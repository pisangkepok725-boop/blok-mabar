// ambil dari internet dulu, pakai simpanan kalau offline
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET')return;
  e.respondWith(caches.open('blok-v1').then(async c=>{
    try{const r=await fetch(e.request);if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r}
    catch(x){return (await c.match(e.request))||Response.error()}
  }));
});
