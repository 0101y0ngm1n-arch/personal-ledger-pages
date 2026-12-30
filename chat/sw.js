
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "75cbfee7c515870d";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-Y61cOt9N.css","assets/index-BrA6C2QC.css","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/ReviewChat-s_rqSt9G.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/styles-CABM3k81.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-C3tmF8_P.js","assets/index-5ptKfQoj.js","assets/index-B1zWqgw-.js","assets/main-Bmf0VYbd.js","assets/ReviewChat-Cqjc2TLt.js","assets/chevron-right-CudH6w3E.js","assets/preload-helper-Cc5XkYHn.js","assets/AppUpdateNotice-CuZwhvgH.js","assets/styles-vBQrMMVZ.js","assets/real-mode-CTQTBYu1.js","assets/PushSettings-Ci7eMKzj.js","assets/BrandIcon-tDvnGwbT.js","assets/DemoMarket-ohBYZcZY.js","assets/store-tMLJI41j.js","assets/CoinWorkspace-DP8llUr-.js","assets/AssetsPage-C6OgI71j.js","assets/coin-market-xZL-aJ1r.js","assets/MarketModelSettings-4fv82-Uv.js","assets/StockMfa-BxFvBQKG.js","assets/shield-check-CX5N7P9o.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-DsgT4I4a.js","assets/CoinHoldings-DOJNNnZC.js","assets/supabase-yFPoRTG_.js"].map(path => new URL(path, root).href));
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
 event.waitUntil(self.registration.showNotification('2호기 검토 채팅',{body:data.body,icon:new URL('unit02-stock-192.png',root).href}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const wins=await self.clients.matchAll({type:'window'});const opened=wins.find(c=>c.url===shell);return opened?opened.focus():self.clients.openWindow(shell)})());});

