
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "f8e182b2c785";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["coins/","coins/index.html","coins/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","assets/main-DScZBYUN.css","assets/CoinWorkspace-CEy1qdxx.css","assets/AssetsPage-C63RwFqy.css","assets/main-0VNf-I2c-unit03-7733d7db1ae0.js","assets/real-mode-C4SAZTZf-unit03-7733d7db1ae0.js","assets/CoinWorkspace-hqaBfNVT-unit03-7733d7db1ae0.js","assets/AssetsPage-DxjKhbU1-unit03-7733d7db1ae0.js","assets/coin-market-CKr3_1u7-unit03-7733d7db1ae0.js","assets/read-excel-file-Csuu1vbt.js","unit00-coin-32.png","unit00-coin-apple-180.png","unit00-coin-512.png","unit03-sleep-192.png"].map(path => new URL(path, root).href));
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
  if (!assets.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    return await cache.match(url.href) || fetch(event.request);
  }));
});

