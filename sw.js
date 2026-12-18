
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "3317ea46e11669a4";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const assets = new Set(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-CDgWcJj2.css","assets/index-BkQxltgx.js","assets/real-mode-yf-Tscfx.js","assets/read-excel-file-Csuu1vbt.js"].map(path => new URL(path, shell).href));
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
    event.respondWith(fetch(event.request, { cache: 'no-cache' }).catch(async () => {
      return await caches.match(shell, { cacheName }) || Response.error();
    }));
    return;
  }
  if (!assets.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    return await cache.match(url.href) || fetch(event.request);
  }));
});
self.addEventListener('push', event => {
  let payload;
  try { payload = event.data?.json(); } catch {}
  const body = typeof payload?.body === 'string' ? payload.body : '장부에 새 소식이 있어요.';
  const page = payload?.page === 'review' ? 'review' : 'transactions';
  event.waitUntil(self.registration.showNotification('나만의 장부', {
    body, data: { page }, icon: new URL('icon-192.png', shell).href
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const page = event.notification.data?.page === 'review' ? 'review' : 'transactions';
  const destination = new URL('#' + page, shell).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const window of windows) {
      const url = new URL(window.url);
      url.hash = '';
      if (url.href !== shell && url.href !== index) continue;
      const opened = window.url === destination ? window : await window.navigate(destination);
      if (!opened) continue;
      opened.postMessage('ledger-notification-opened');
      return opened.focus();
    }
    return self.clients.openWindow(destination);
  })());
});
