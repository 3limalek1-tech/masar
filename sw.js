const CACHE = 'masar-v3';
const ASSETS = ['./','./index.html','./assets/app.css','./assets/data.js','./assets/app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png',
 './fonts/Cairo-arabic.woff2','./fonts/Cairo-latin.woff2','./fonts/ReadexPro-arabic.woff2','./fonts/ReadexPro-latin.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(()=>{})));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* network first, fall back to cache — so a new version lands on the next open */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{});
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
