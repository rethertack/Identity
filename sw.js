const CACHE_NAME = 'md-eyasin-digital-identity-v1';
const BASE_URL = new URL('./', self.location);

const APP_SHELL = [
  '',
  '404.html',
  'profile.json',
  'manifest.webmanifest',
  'src/style.css',
  'src/animations.js',
  'src/app.js',
  'media/images/favicon.svg',
  'media/images/profile.svg',
  'media/images/work-placeholder.svg',
  'media/images/work-1.svg',
  'media/images/work-2.svg',
  'media/images/1791479421551.jpg',
  'media/images/1791914324333.jpg',
  'media/images/1793811737240.jpg',
  'media/images/IMG-20261117-WA0018.jpg'
];

const withBase = (path) => new URL(path, BASE_URL).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL.map(withBase)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('md-eyasin-digital-identity-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (!requestUrl.pathname.startsWith(BASE_URL.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(withBase(''), copy));
          }
          return response;
        })
        .catch(() => caches.match(withBase('')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
