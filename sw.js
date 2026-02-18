self.addEventListener('install', e => {
  e.waitUntil(caches.open('jarvis').then(cache => cache.addAll(['.', 'manifest.json'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});