
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "b2de98c3b97c0a08";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-CKQbgo5U.css","assets/index-CUEdmSds.css","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/AppUpdateNotice-Dqq70GwH.css","assets/styles-CABM3k81.css","assets/DemoMarket-s_rqSt9G.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-D_nr0shA.js","assets/index-CwcYiEdk.js","assets/book-open-BaUQH-U1.js","assets/index-DBn6MRrK.js","assets/sleep-roster-D22-gdiD.js","assets/main-BkpgqigQ.js","assets/market-final-format-9Fg_G5UD.js","assets/check-BO_rtc-E.js","assets/chevron-right-D2I-Yaks.js","assets/preload-helper-Cc5XkYHn.js","assets/AppUpdateNotice-Cf2xJR11.js","assets/styles-COTN5yri.js","assets/real-mode-BULr6cUj.js","assets/Access-DFhFKxEp.js","assets/PushSettings-Q1bF4_d_.js","assets/DemoMarket-ojX79Ix1.js","assets/bell-C2Wlc6kZ.js","assets/store-DUr1X0yd.js","assets/types-BQ5Jkv_j.js","assets/CoinWorkspace-3j-4QGkF.js","assets/list-checks-DPc6dwIu.js","assets/AssetsPage-CxTOPPmR.js","assets/coin-market-B7LhVkWl.js","assets/MarketModelSettings-CpgY1lDs.js","assets/StockMfa-BRQmZQjV.js","assets/shield-check-7Kv6dkAM.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-k4Egq-j2.js","assets/CoinHoldings-CkBrLC1U.js","assets/supabase-5qKh9QRH.js","chat/room-32.png","chat/room-180.png","chat/room-192.png","chat/room-512.png","chat/models/pickle.jpg","chat/models/muse.webp","chat/models/chatgpt.webp","chat/models/gemini.webp"].map(path => new URL(path, root).href));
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

