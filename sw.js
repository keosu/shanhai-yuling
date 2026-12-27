/* 离线缓存。清单与版次由构建时填入（见 vite.config.ts）：一版一匣，新版装好便换下旧匣。 */
const VER = '06c2af493444', FILES = ["./assets/index-Bj0gYIdQ.js","./assets/index-frskzlAt.css","./fonts/yuling-brush.woff2","./fonts/yuling-kai.woff2","./icons/apple-180.png","./icons/icon-192.png","./icons/icon-512.png","./icons/mask-512.png","./","./manifest.webmanifest","./models/Mage.glb"], BOX = `yuling-${VER}`;
self.addEventListener('install', (e) => { e.waitUntil(caches.open(BOX).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('yuling-') && k !== BOX).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
/* 页面先问网络，三息不应便用存着的；其余文件先用存着的 */
const page = (req) => new Promise((done) => {
  const old = () => caches.match('./', { cacheName: BOX, ignoreVary: true }), t = setTimeout(() => old().then((r) => r && done(r)), 3000);
  fetch(req).then((r) => { clearTimeout(t); done(r); }, () => { clearTimeout(t); old().then((r) => done(r || Response.error())); });
});
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  if (q.mode === 'navigate') { e.respondWith(page(q)); return; }
  e.respondWith(caches.match(q, { cacheName: BOX, ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(q)));
});
