const CACHE_NAME = "md-eyasin-identity-v5-dark";
const BASE = new URL("./", self.location);
const CORE = [
  "", "index.html", "profile.json", "manifest.webmanifest",
  "src/style.css", "src/dark-performance.css", "src/animations.js",
  "src/performance.js", "src/app.js",
  "media/images/favicon.svg", "media/images/profile.svg",
  "media/images/md-eyasin-profile.png"
];
const localURL = path => new URL(path, BASE).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE.map(async path => {
      try {
        const response = await fetch(localURL(path), { cache: "reload" });
        if (response.ok) await cache.put(localURL(path), response);
      } catch (_) { /* Optional assets can be fetched on first use. */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("md-eyasin-identity-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(localURL(""), copy));
      }
      return response;
    }).catch(async () => (await caches.match(localURL(""))) || (await caches.match(localURL("index.html")))));
    return;
  }

  // Profile data is network-first to avoid stale identity/project details.
  if (url.pathname.endsWith("/profile.json")) {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request)));
    return;
  }

  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  })));
});
