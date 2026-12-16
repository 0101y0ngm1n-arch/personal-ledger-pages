
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "048e72e1ef7d9dd2";
const shell = new URL('./', self.registration.scope).href;
const assets = new Set(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-Bt1yLgFZ.css","assets/index-CllOSO4S.js","assets/real-mode-CN2pSxgC.js","assets/read-excel-file-Csuu1vbt.js"].map(path => new URL(path, shell).href));
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...assets]))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.hash = '';
  const navigation = event.request.mode === 'navigate' && (url.href === shell || url.href === new URL('index.html', shell).href);
  if (!assets.has(url.href) || (event.request.mode === 'navigate' && !navigation)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    return await cache.match(navigation ? shell : url.href) || fetch(event.request);
  }));
});
