const CACHE_NAME = 'sakina-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

// تثبيت التطبيق وحفظ الملفات
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// تشغيل التطبيق من الذاكرة لو مفيش نت
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
