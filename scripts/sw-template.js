// Service worker: keeps a copy of the site so it still opens with no connection.
// The build fills in VERSION and FILES. See scripts/build-sw.mjs.
const VERSION = '__VERSION__';
const FILES = __FILES__;

// Other sites can share this web address, so only touch caches with our name.
const PREFIX = 'howflowcanyougo-';
const CACHE = PREFIX + VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => names.filter((name) => name.startsWith(PREFIX) && name !== CACHE))
      .then((old) => Promise.all(old.map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  const saved = async (key) => (await caches.open(CACHE)).match(key);

  if (request.mode === 'navigate') {
    // The page: newest version first, saved copy only when offline.
    event.respondWith(fetch(request).catch(async () => (await saved('./')) ?? Response.error()));
  } else {
    // Photos, fonts and code: their names change when they do, so the copy is safe to reuse.
    event.respondWith(saved(request).then((copy) => copy ?? fetch(request)));
  }
});
