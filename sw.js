/* ===========================================================
   SBS — Portal do Vendedor · Service Worker
   Offline-first for field use on mobile data.
   - App shell (HTML/CSS/JS/fonts/icons): cache-first
   - Google Fonts (alt fonts): stale-while-revalidate
   =========================================================== */
const VERSION = "sbs-portal-v1";
const SHELL = VERSION + "-shell";
const RUNTIME = VERSION + "-runtime";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/styles.css",
  "./assets/css/fonts.css",
  "./assets/vendor/lucide.min.js",
  "./assets/js/theme.js",
  "./assets/js/data.js",
  "./assets/js/screens.js",
  "./assets/js/screens2.js",
  "./assets/js/app.js",
  "./assets/js/pwa.js",
  "./assets/fonts/plus-jakarta-sans-latin-400-normal.woff2",
  "./assets/fonts/plus-jakarta-sans-latin-500-normal.woff2",
  "./assets/fonts/plus-jakarta-sans-latin-600-normal.woff2",
  "./assets/fonts/plus-jakarta-sans-latin-700-normal.woff2",
  "./assets/fonts/plus-jakarta-sans-latin-800-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
];

self.addEventListener("install", (e)=>{
  e.waitUntil(
    caches.open(SHELL).then(c=>c.addAll(SHELL_ASSETS)).then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate", (e)=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(
      keys.filter(k=>!k.startsWith(VERSION)).map(k=>caches.delete(k))
    )).then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch", (e)=>{
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Fonts (alt fonts loaded on demand): stale-while-revalidate
  if(url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")){
    e.respondWith(
      caches.open(RUNTIME).then(async cache=>{
        const cached = await cache.match(req);
        const network = fetch(req).then(res=>{
          if(res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
          return res;
        }).catch(()=>cached);
        return cached || network;
      })
    );
    return;
  }

  // Same-origin app shell: cache-first, fall back to network, then offline shell
  if(url.origin === self.location.origin){
    e.respondWith(
      caches.match(req).then(cached=> cached || fetch(req).then(res=>{
        const copy = res.clone();
        caches.open(RUNTIME).then(c=>c.put(req, copy)).catch(()=>{});
        return res;
      }).catch(()=>{
        if(req.mode === "navigate") return caches.match("./index.html");
      }))
    );
  }
});
