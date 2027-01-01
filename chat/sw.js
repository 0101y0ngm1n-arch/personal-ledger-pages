
const prefix = 'ledger:' + self.registration.scope + ':';
const cacheName = prefix + "e316e95a617a67dd";
const shell = new URL('./', self.registration.scope).href;
const index = new URL('index.html', shell).href;
const root = new URL('../', shell);
const assets = new Set(["chat/","chat/index.html","chat/manifest.webmanifest","unit01-apple-180.png","unit01-icon-192.png","unit01-icon-512.png","unit02-stock-192.png","unit02-stock-apple-180.png","unit00-coin-192.png","unit03-sleep-192.png","mark6-symbol-192.png","assets/index-room-attachments-0b0e73976d13ab4a.css","assets/styles-CABM3k81.css","assets/DemoMarket-s_rqSt9G.css","assets/index-room-attachments-f42755fbad376497.js","assets/book-open-Evmf7PCg.js","assets/sleep-roster-D22-gdiD.js","assets/market-final-format-BPs6CAGh.js","assets/preload-helper-Cc5XkYHn.js","assets/styles-l6LHlb7K.js","assets/real-mode-Dd7SmxUR.js","assets/Access-CyJiluoh.js","assets/PushSettings-BwS50yNT.js","assets/DemoMarket-DsEPSP3N.js","assets/bell-D5oSuES5.js","assets/store-c8bctz1j.js","assets/types-BQ5Jkv_j.js","assets/list-checks-DdClvGqr.js","assets/supabase-DMbSeats.js","chat/room-32.png","chat/room-180.png","chat/room-192.png","chat/room-512.png","chat/models/pickle.jpg","chat/models/muse.webp","chat/models/chatgpt.webp","chat/models/gemini.webp","chat/models/antigravity.webp","chat/models/claude.webp","chat/office/map.webp","chat/office/robot-poses.webp","chat/office/robot-seated.webp","chat/office/robot-walk.webp","assets/supabase-C-xrmkeU.js","assets/store-D8HOlFFL.js","assets/real-mode-mfa-cceac859096c9e84.js","assets/DemoMarket-BRyVzSfb.js"].map(path => new URL(path, root).href));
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

