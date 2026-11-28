// Bookzello PWA Service Worker (v1)
// Designed for high data safety, zero cross-tenant leakage, and honest offline behavior.

const STATIC_CACHE = "bookzello-static-v1";

const PRECACHE_ASSETS = [
  "/offline.html",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-192.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png",
  "/favicon.ico",
];

// Install: precache offline fallback and essential brand assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    }).then(() => {
      return self.skipWaiting();
    })
  );
});

// Activate: clean up old versions and claim active clients
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== STATIC_CACHE) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch: Strictly enforce network-only for sensitive data and provide offline fallback
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 1. Never intercept non-GET requests (mutations, bookings, server actions)
  if (request.method !== "GET") {
    return;
  }

  // 2. Ignore non-HTTP/HTTPS schemes (e.g. chrome-extension)
  if (!url.protocol.startsWith("http")) {
    return;
  }

  // 3. Strictly bypass third-party APIs (Supabase auth, external endpoints)
  if (url.origin !== self.location.origin) {
    return;
  }

  // 4. Strictly bypass internal APIs and dynamic server routes
  if (
    url.pathname.startsWith("/api/") ||
    url.searchParams.has("_rsc") ||
    request.headers.get("RSC") === "1" ||
    request.headers.get("Next-Router-Prefetch") === "1"
  ) {
    return;
  }

  // 5. Next.js immutable static build assets (hashed .js, .css, fonts)
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // 6. Navigation requests (HTML pages): Strictly Network-First, NEVER cache dashboard HTML
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => {
        // Honest offline fallback — never serve stale tenant data
        return caches.match("/offline.html").then((offlineRes) => {
          return offlineRes || new Response("Offline", { status: 503, statusText: "Service Unavailable" });
        });
      })
    );
    return;
  }

  // 7. Public static icons and branding images
  if (
    url.pathname.startsWith("/images/") ||
    PRECACHE_ASSETS.includes(url.pathname)
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }
});

