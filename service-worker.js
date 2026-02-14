const CACHE_NAME = "para-sara-v1";
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./amor.mp3",
  "./foto1.jpg",
  "./foto2.jpg",
  "./foto3.jpg",
  "./foto4.jpg",
  "./icon-192.png",
  "./icon-512.png"
];

/* INSTALACIÓN */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting(); // 🔥 CLAVE
});

/* ACTIVACIÓN */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim(); // 🔥 CLAVE
});

/* FETCH */
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    }).catch(() => {
      // fallback offline
      if (event.request.mode === "navigate") {
        return caches.match("./index.html");
      }
    })
  );
});