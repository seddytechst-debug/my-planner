// Offline support. The page is fetched fresh when the network answers within 2.5 s,
// otherwise the cached copy opens straight away (fast launches on weak signal).
// Bump CACHE whenever icons or manifest.json change, so installed phones pick them up.
const CACHE = 'planner-v2';
const CORE = ['./', './index.html', './manifest.json', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isAppPage = url => url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  if (req.mode === 'navigate') {
    if (!isAppPage(url)) return; // let other files open normally
    const network = fetch(req.url, { cache: 'no-cache' }).then(res => {
      const type = res.headers.get('content-type') || '';
      if (res.ok && type.includes('text/html')) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy));
      }
      return res;
    });
    const timeout = new Promise(resolve => setTimeout(resolve, 2500));
    e.respondWith(
      Promise.race([network, timeout.then(() => caches.match('./index.html'))])
        .then(res => res || network)
        .catch(() => caches.match('./index.html').then(r => r || Response.error()))
    );
    return;
  }

  // Cache first for icons, manifest and fonts (CORS responses only, never opaque).
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
