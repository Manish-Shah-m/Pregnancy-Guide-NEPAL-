/* Pregnancy Guide Nepal service worker.
   - Caches only PUBLIC educational pages and static assets.
   - NEVER caches private areas, API responses, or anything personal (diary, pregnancy profile, account, admin). */
const VERSION = "pgn-v1";
const PAGES = `${VERSION}-pages`;
const STATIC = `${VERSION}-static`;
const PRIVATE = [/^\/api\//, /^\/admin/, /^\/account/, /^\/my-pregnancy/, /^\/health\/wellness/, /^\/health\/appointments/, /^\/health\/nutrition/, /^\/baby\/vaccination/, /^\/login/, /^\/register/, /^\/forgot-password/, /^\/reset-password/, /^\/verify-email/, /^\/discover\/community\/[a-f0-9]{24}/];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(["/offline"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (PRIVATE.some((re) => re.test(url.pathname))) return;

  if (url.pathname.startsWith("/_next/static/") || /\.(?:woff2?|png|svg|ico|webp|avif)$/.test(url.pathname)) {
    event.respondWith(caches.open(STATIC).then(async (c) => { const hit = await c.match(req); if (hit) return hit; const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }));
    return;
  }
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        // Only cache pages that are explicitly public (no cookies-dependent redirects, no errors).
        if (res.ok && res.type === "basic" && !res.redirected) { const copy = res.clone(); caches.open(PAGES).then((c) => c.put(req, copy)); }
        return res;
      }).catch(async () => (await caches.match(req)) || (await caches.match("/offline")) || Response.error()),
    );
  }
});
