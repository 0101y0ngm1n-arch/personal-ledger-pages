
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "f812e02f791097a5";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/ReviewChat-PUxgIsIw.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/styles-DyZbeEcJ.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-BEmDbd_s.js","assets/index-woWbQeof.js","assets/main-C3r6iDda.js","assets/ReviewChat-DHQOOzo5.js","assets/AppUpdateNotice-9YmjGW-k.js","assets/styles-PZDEMYRX.js","assets/real-mode-D4To6hxm.js","assets/PushSettings-Bex8KLV4.js","assets/BrandIcon-B2QdjO7z.js","assets/DemoMarket-cF742fka.js","assets/store-9tqh8iZi.js","assets/CoinWorkspace-Cm7rQRNo.js","assets/AssetsPage-ug5fLz_r.js","assets/coin-market-BgWp_adm.js","assets/MarketModelSettings-CBPLfEpN.js","assets/StockMfa-BzqPe6nG.js","assets/shield-check-c0t4geKy.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-DNdoyXXn.js","assets/CoinHoldings-BGE7uGz9.js","assets/supabase-DhxldnRI.js"].map(path => new URL(path, root).href));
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

