
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "8305241773c87fa0";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-Y61cOt9N.css","assets/index-BrA6C2QC.css","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/ReviewChat-s_rqSt9G.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/styles-CABM3k81.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-DMaTiOCk.js","assets/index-S1Wctvw6.js","assets/index-CdGLFu7T.js","assets/main-BzpxrEuK.js","assets/ReviewChat-BWi0f25i.js","assets/chevron-right-CU4jVH4d.js","assets/preload-helper-Cc5XkYHn.js","assets/AppUpdateNotice-D0dSS6tV.js","assets/styles-BdDrRNAk.js","assets/real-mode-CBHw3BSA.js","assets/PushSettings-BTPIqqyL.js","assets/DemoMarket-s31Vn63q.js","assets/store-BC7IwS-c.js","assets/CoinWorkspace-C62Qb0TJ.js","assets/AssetsPage-Cim4vRt7.js","assets/coin-market-BatbA_tg.js","assets/MarketModelSettings-pJDgHW-6.js","assets/StockMfa-CYGvUZPN.js","assets/shield-check-DeSE3AtZ.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-BUGX759j.js","assets/CoinHoldings-Ci3nrBAe.js","assets/supabase-C-EWH5MT.js","chat/room-32.png","chat/room-180.png","chat/room-192.png","chat/room-512.png"].map(path => new URL(path, root).href));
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

self.addEventListener('push',event=>{
 let data;try{data=event.data?.json()}catch{return}
 if(data?.page!=='chat')return;
 event.waitUntil(self.registration.showNotification('상황실',{body:data.body,icon:new URL('chat/room-192.png',root).href}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const wins=await self.clients.matchAll({type:'window'});const opened=wins.find(c=>c.url===shell);return opened?opened.focus():self.clients.openWindow(shell)})());});

