
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "0f644dea283ad4e2";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["mark6/","mark6/index.html","mark6/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-CiHAkgMk.js","assets/styles-BdDrRNAk.js","assets/AppUpdateNotice-D0dSS6tV.js","assets/check-BqrGQlvh.js","assets/styles-CABM3k81.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/index-D1GKnTTl.css","mark6-symbol-32.png","mark6-symbol-apple-180.png","mark6-symbol-512.png","mark6/data.json"].map(path => new URL(path, root).href));
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  await cache.addAll([...assets].map(url => new Request(url, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.hash = '';
  if (event.request.mode === 'navigate') {
    url.search = '';
    if (url.href !== shell && url.href !== index) return;
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request, { cache: 'no-store' });
        if (response.ok || response.status < 500) return response;
      } catch {}
      const cache = await caches.open(cacheName);
      return await cache.match(index) || await cache.match(shell) || Response.error();
    })());
    return;
  }

  if (url.href === new URL('data.json', shell).href) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(event.request, { cache: 'no-store' });
        if (response.ok) {
          await cache.put(url.href, response.clone()).catch(() => {});
          return response;
        }
      } catch {}
      return await cache.match(url.href) || Response.error();
    })());
    return;
  }

  if (!assets.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    return await cache.match(url.href) || fetch(event.request);
  }));
});

