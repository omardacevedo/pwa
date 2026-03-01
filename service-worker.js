const CACHE_NAME = 'pwa-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon512_maskable.png',
  './icon512_rounded.png',
  './css/css.css',
  './css/bootstrap-material-design.min.css',
  './js/app.js',
  './js/jquery-3.2.1.slim.min.js',
  './js/popper.js',
  './js/bootstrap-material-design.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});