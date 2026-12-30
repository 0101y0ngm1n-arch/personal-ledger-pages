
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "476fc3f69c8a1654";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-DIY9lTSl.css","assets/index-CUEdmSds.css","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/AppUpdateNotice-Dqq70GwH.css","assets/styles-CABM3k81.css","assets/ReviewChat-s_rqSt9G.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-D6iI8dTb.js","assets/index-Cy5Wk6rf.js","assets/book-open-B629KrRb.js","assets/index--XkYKMCv.js","assets/sleep-roster-D22-gdiD.js","assets/main-DTsbzWIA.js","assets/market-final-format-DEv49Nl4.js","assets/check-CvaG7yhZ.js","assets/chevron-right-Cybg5SUP.js","assets/preload-helper-Cc5XkYHn.js","assets/AppUpdateNotice-CvPyRCsz.js","assets/styles-C07XQ7_I.js","assets/real-mode-CrEkh8sp.js","assets/Access-BOPJdSaf.js","assets/PushSettings-CouwMu2Q.js","assets/DemoMarket-QOqMGFIV.js","assets/store-B7uvr7d3.js","assets/ReviewChat-CK8VCIxF.js","assets/bell-sNXzz0cL.js","assets/types-Ds556ue8.js","assets/CoinWorkspace-BoWFHrvz.js","assets/clock-3-BuTLvcQB.js","assets/AssetsPage-RCV8ZrND.js","assets/coin-market-BVFwCH3P.js","assets/MarketModelSettings-ccBdPB6i.js","assets/StockMfa-BhfIID3I.js","assets/shield-check-DWyVpjO_.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-rmcEdiVb.js","assets/CoinHoldings-D4IDniej.js","assets/supabase-DFqH16ix.js","chat/room-32.png","chat/room-180.png","chat/room-192.png","chat/room-512.png"].map(path => new URL(path, root).href));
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

