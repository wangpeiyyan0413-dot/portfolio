// Limited to this static portfolio. Never serve a cached fragment for a media request.
const VERSION='wpy-entry-1';
const ROOT=new URL('./',self.location.href).href;
const eligible=/^(?:huashang\/[AC]-sm\.svg|stream\/projects-[a-f0-9]+\.js|(?:edition26|revision)\/[AC]\d+-sm\.jpg|human-imprint\/viewer\/(?:model-viewer\.js|(?:clay|studio)\.txt)|studio\/(?:shore\.jpg|cast-01\.bin))$/;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  try{
    const cache=await caches.open(VERSION);
    const page=await fetch(ROOT,{cache:'force-cache'});
    if(page.ok&&page.headers.get('content-type')?.includes('text/html'))await cache.put(ROOT,page)
  }catch{}
  await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Seed from the local HTTP cache only, without adding any network transfers.
self.addEventListener('message',event=>{
  if(!Array.isArray(event.data?.posters))return;
  event.waitUntil((async()=>{
    const cache=await caches.open(VERSION);
    for(const file of new Set(event.data.posters.slice(0,50))){
      if(!eligible.test(file))continue;
      try{
        const res=await fetch(ROOT+file,{mode:'same-origin',cache:'only-if-cached'});
        if(res.status===200&&res.headers.get('content-type')?.startsWith('image/'))await cache.put(ROOT+file,res)
      }catch{}
    }
  })().catch(()=>{}))
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('range')||!req.url.startsWith(ROOT))return;
  const path=req.url.slice(ROOT.length);
  const nav=req.mode==='navigate'&&/^(?:index\.html)?(?:\?.*)?$/.test(path);
  if(!nav&&!eligible.test(path))return;
  const key=nav?ROOT:req.url;
  const cached=caches.open(VERSION).then(c=>c.match(key)).catch(()=>null);
  const online=fetch(req);
  event.waitUntil(online.then(res=>{
    if(res.status!==200||res.redirected||nav&&!res.headers.get('content-type')?.includes('text/html'))return;
    const copy=res.clone();
    return caches.open(VERSION).then(c=>c.put(key,copy))
  }).catch(()=>{}));
  event.respondWith((async()=>{
    let timer;
    const fallback=async()=>{const copy=await cached;return copy||online};
    try{
      const r=await Promise.race([online,new Promise(resolve=>{timer=setTimeout(()=>resolve(null),nav?2800:2200)})]);
      if(!r||r.status>=500||r.status===429)return await fallback();
      return r
    }catch{return fallback()}finally{clearTimeout(timer)}
  })())
});
