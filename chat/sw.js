
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "bb4da69f925b465c";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/ReviewChat-BE4Ut7c4.css","assets/AppUpdateNotice-yXS7C6Ji.css","assets/styles-gBqd7Udj.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-CbtpSnQg.js","assets/index-gFBPOGK5.js","assets/main-BWZ63nvb.js","assets/ReviewChat-CYDwGJj1.js","assets/AppUpdateNotice-DhvOgAGd.js","assets/styles-D2-Lpy3T.js","assets/real-mode-C4UIzazc.js","assets/PushSettings-B0srBw3Y.js","assets/BrandIcon-JzjaS98m.js","assets/DemoMarket-DjyYfKEr.js","assets/store-CPW-Z1hX.js","assets/CoinWorkspace-Bs6Cq9hZ.js","assets/AssetsPage-CH7o0HJV.js","assets/coin-market-DviGU4aC.js","assets/MarketModelSettings-4bvn4XCD.js","assets/StockMfa-OZ1J6d1_.js","assets/shield-check-BhNP2BWb.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-DYcGpTk_.js","assets/CoinHoldings-DjbF7UNk.js","assets/supabase-atiugIQh.js"].map(path => new URL(path, root).href));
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

