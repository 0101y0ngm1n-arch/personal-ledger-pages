
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "9c14d675cef39dfa";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-Dg5yHKpA.css","assets/index-CUEdmSds.css","assets/index-HS6NXPZv.css","assets/main-C7aHTmRq.css","assets/assets-s_rqSt9G.css","assets/AppUpdateNotice-Dqq70GwH.css","assets/styles-CABM3k81.css","assets/CoinWorkspace-DM7-vxnp.css","assets/AssetsPage-C63RwFqy.css","assets/index-J72Tb7yz.js","assets/index-cAFlpowg.js","assets/index-Ctjr4TG9.js","assets/sleep-roster-D22-gdiD.js","assets/main-Cdz2UijI.js","assets/assets-Ca5l8vHJ.js","assets/check-BqrGQlvh.js","assets/bell-Lh0lod79.js","assets/chevron-right-CU4jVH4d.js","assets/preload-helper-Cc5XkYHn.js","assets/AppUpdateNotice-DVkMiNpV.js","assets/styles-BdDrRNAk.js","assets/real-mode-DXEv3zJk.js","assets/Access-5XWJRFi4.js","assets/PushSettings-11uxIL5d.js","assets/DemoMarket-DMo8Zadh.js","assets/store-CUpaGV6K.js","assets/CoinWorkspace-mFXGfbZ2.js","assets/AssetsPage-Dvdw4vOo.js","assets/coin-market-BatbA_tg.js","assets/MarketModelSettings-CYFWXzGN.js","assets/StockMfa-DGBXZ9wN.js","assets/shield-check-DeSE3AtZ.js","assets/read-excel-file-Csuu1vbt.js","assets/sleep-ocr-Bo8QQCeX.js","assets/CoinHoldings-COTJ3mR0.js","assets/supabase-D-IUQmA6.js","chat/room-32.png","chat/room-180.png","chat/room-192.png","chat/room-512.png"].map(path => new URL(path, root).href));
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

