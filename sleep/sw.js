
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "ac407d4d5e463a76";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["sleep/","sleep/index.html","sleep/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","assets/index-HS6NXPZv.css","assets/main-D9WAhN1t.css","assets/styles-gBqd7Udj.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-Cjx4tqA1.js","assets/main-BfO9fETa.js","assets/styles-CZYcL1X5.js","assets/real-mode-B4NCcta1.js","assets/CoinWorkspace-DDONkLuX.js","assets/AssetsPage-DG7L-f78.js","assets/coin-market-DYcORhH5.js","assets/MarketModelSettings-OZDtDXA2.js","assets/StockMfa-DjjFyKsx.js","assets/shield-check-CkNfGoKm.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-C8QdBMNM.js","assets/CoinHoldings-aAjWmS93.js","assets/supabase-C_hfOakJ.js","unit03-sleep-32.png","unit03-sleep-apple-180.png","unit03-sleep-512.png"].map(path => new URL(path, root).href));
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

