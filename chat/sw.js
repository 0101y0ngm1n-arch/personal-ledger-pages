
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "2b1e50a1cd28f42d";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/ReviewChat-438ywZ-G.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/styles-gBqd7Udj.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-BqzCE50T.js","assets/index-gFBPOGK5.js","assets/main-fAqveThv.js","assets/ReviewChat-C2MDyywe.js","assets/AppUpdateNotice-DhvOgAGd.js","assets/styles-D2-Lpy3T.js","assets/real-mode-B12J7i5D.js","assets/PushSettings-BikCQReD.js","assets/BrandIcon-JzjaS98m.js","assets/DemoMarket-Dncg7SlN.js","assets/store-ecaM3mVr.js","assets/CoinWorkspace-C9_Wdb4E.js","assets/AssetsPage-Dr0swW0M.js","assets/coin-market-DviGU4aC.js","assets/MarketModelSettings-DMUp_cja.js","assets/StockMfa-p5bs2Wxc.js","assets/shield-check-BhNP2BWb.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-DYcGpTk_.js","assets/CoinHoldings-Ff0T7wbg.js","assets/supabase-Bl5aul6g.js"].map(path => new URL(path, root).href));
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

