const CACHE = 'nippon-world-shell-2026-12-23-1';
const PREFIX = 'nippon-world-shell-';
const FILES = [
  './','./index.html','./styles.css','./editorial.css','./community.css','./places.css',
  './app.js','./community.js','./locales.js','./voices-anime.js','./travel-content.js',
  './destination-data.js','./city-places.js','./service-worker.js'
];
const STATIC_PATHS = new Set(FILES.map(file=>new URL(file,self.registration.scope).pathname));

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(file=>new URL(file,self.registration.scope).href))).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||!STATIC_PATHS.has(url.pathname))return;
  const key=new URL(url.pathname,self.location.origin).href;
  event.respondWith((async()=>{
    try {
      const response=await fetch(request);
      if(response.ok){const cache=await caches.open(CACHE);await cache.put(key,response.clone());}
      return response;
    } catch {
      const cached=await caches.match(key);
      if(cached)return cached;
      return caches.match(new URL('./index.html',self.registration.scope).href);
    }
  })());
});

