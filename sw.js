const CACHE_NAME = "md-eyasin-identity-v3";
const BASE = new URL("./", self.location);
const CORE = ["", "index.html", "profile.json", "manifest.webmanifest", "src/style.css", "src/animations.js", "src/app.js"];
const urlFor = path => new URL(path, BASE).href;
self.addEventListener("install", event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await Promise.all(CORE.map(async path=>{
      try { const response=await fetch(urlFor(path),{cache:"reload"}); if(response.ok) await cache.put(urlFor(path),response); }
      catch(error){ console.warn("Cache skipped:",path,error); }
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith("md-eyasin-identity-")&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||!url.pathname.startsWith(BASE.pathname))return;
  if(request.mode==="navigate"){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(urlFor(""),copy));}
      return response;
    }).catch(()=>caches.match(urlFor("")).then(cached=>cached||caches.match(urlFor("index.html")))));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}
    return response;
  })));
});