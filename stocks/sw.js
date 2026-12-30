
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "50a8b6e19d886172";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["stocks/","stocks/index.html","stocks/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-Y61cOt9N.css","assets/index-BrA6C2QC.css","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/ReviewChat-s_rqSt9G.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/styles-CABM3k81.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-DMaTiOCk.js","assets/index-S1Wctvw6.js","assets/index-CdGLFu7T.js","assets/main-BzpxrEuK.js","assets/ReviewChat-BWi0f25i.js","assets/chevron-right-CU4jVH4d.js","assets/preload-helper-Cc5XkYHn.js","assets/AppUpdateNotice-D0dSS6tV.js","assets/styles-BdDrRNAk.js","assets/real-mode-CBHw3BSA.js","assets/PushSettings-BTPIqqyL.js","assets/DemoMarket-s31Vn63q.js","assets/store-BC7IwS-c.js","assets/CoinWorkspace-C62Qb0TJ.js","assets/AssetsPage-Cim4vRt7.js","assets/coin-market-BatbA_tg.js","assets/MarketModelSettings-pJDgHW-6.js","assets/StockMfa-CYGvUZPN.js","assets/shield-check-DeSE3AtZ.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-BUGX759j.js","assets/CoinHoldings-Ci3nrBAe.js","assets/supabase-C-EWH5MT.js"].map(path => new URL(path, root).href));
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

const stocks = true;
function notificationPage(value) { return stocks ? value === 'performance' ? 'performance' : 'holdings' : value === 'review' ? 'review' : 'transactions'; }
self.addEventListener('push', event => {
  let payload;
  try { payload = event.data?.json(); } catch {}
  const stockNotification = payload?.page === 'holdings' || payload?.page === 'performance';
  if (stocks !== stockNotification) return;
  const title = typeof payload?.title === 'string' && payload.title ? payload.title : "2호기";
  const body = typeof payload?.body === 'string' ? payload.body : stocks ? '주식에 새 소식이 있어요.' : '장부에 새 소식이 있어요.';
  const page = notificationPage(payload?.page);
  event.waitUntil(self.registration.showNotification(title, {
    body, data: { page }, icon: new URL("unit02-stock-192.png", root).href
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const page = notificationPage(event.notification.data?.page);
  const destination = new URL('#' + page, shell).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const window of windows) {
      const url = new URL(window.url);
      if (url.searchParams.get('view') === 'pickle') continue;
      url.search = '';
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

