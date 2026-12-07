/* Offline support. Serves the saved copy instantly, then refreshes it in the
   background, so updates pushed to GitHub show up on the next app open. */
var CACHE = 'calorie-cat-v7';
var FILES = [
  './', './index.html', './app.js', './data.js', './plan.js', './img-food.jpg', './img-workout.jpg', './img-plan.jpg', './img-hello.webp', './xlsx.mini.min.js', './manifest.json',
  './icon-180.png', './icon-192.png', './icon-512.png',
  './fredoka-latin-500-normal.woff2', './fredoka-latin-600-normal.woff2',
  './nunito-latin-400-normal.woff2', './nunito-latin-600-normal.woff2',
  './nunito-latin-700-normal.woff2', './nunito-latin-800-normal.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var fresh = fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      if (hit) { e.waitUntil(fresh); return hit; }
      return fresh;
    });
  }));
});
