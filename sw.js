const CACHE_NAME = 'spade-score-v5';
const NETWORK_TIMEOUT_MS = 1500; // Fall back to cache if signal hangs past 1.5s

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icon.svg',
  './icon-180.png'
];

const RUNTIME_CACHE_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Same-origin app shell: Network-First with a 1.5s timeout so weak/hanging signals never stall
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkPromise = fetch(event.request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            return response;
          }
          return cached || response;
        });

        // First-ever visit (nothing cached yet): wait for the network response directly
        if (!cached) {
          return networkPromise;
        }

        // Keep the background fetch alive so late responses still refresh the cache for next time
        event.waitUntil(networkPromise.catch(() => {}));

        const timeoutPromise = new Promise((resolve) => {
          setTimeout(() => resolve(cached), NETWORK_TIMEOUT_MS);
        });

        return Promise.race([
          networkPromise.catch(() => cached),
          timeoutPromise
        ]);
      })
    );
    return;
  }

  // Optional runtime cache (Stale-While-Revalidate) for Google Fonts (falls back to system-ui offline)
  if (RUNTIME_CACHE_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkFetch = fetch(event.request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return response;
          })
          .catch(() => cached);

        if (cached) {
          event.waitUntil(networkFetch.catch(() => {}));
          return cached;
        }
        return networkFetch;
      })
    );
  }
});
