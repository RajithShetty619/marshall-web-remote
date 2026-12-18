const cacheName = 'stanmore-remote-v1';
const home = new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.add(home))
));
self.addEventListener('fetch',event=>{
  if (event.request.mode !== 'navigate' || event.request.url !== home) return;
  event.respondWith((async()=>{
    const cache = await caches.open(cacheName);
    try {
      const page = await fetch(event.request);
      if (page.ok) await cache.put(home,page.clone());
      return page;
    } catch {
      return cache.match(home);
    }
  })());
});
