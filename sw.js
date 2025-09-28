// sw.js

// Nombre del caché
var cacheName = "pwa3-cache-v1";
// Archivos a precachear
var precacheFiles = [
  "index.html",
  "lib1.js",
  "lib2.js",
  "hola.png",
  "unicorn.jpg",
  "utp.png",
  "manifiest.json",
  "iconos/homescreen144.png",
  "iconos/homescreen192.png",
];

// Precaching durante la instalación
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(cacheName).then(function (cache) {
      return cache.addAll(precacheFiles);
    })
  );
});

// Interceptar peticiones y responder desde caché o red
self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (response) {
      if (response) {
        return response;
      }
      var requestToCache = event.request.clone();
      return fetch(requestToCache).then(function (response) {
        if (!response || response.status !== 200) {
          return response;
        }
        var responseToCache = response.clone();
        caches.open(cacheName).then(function (cache) {
          cache.put(requestToCache, responseToCache);
        });
        return response;
      });
    })
  );
});
