// Keeps Bookmark working offline. Shared links arrive as ?url=...; the page is
// always requested without that part, so the host never receives saved links.
const SHELL = 'bookmark-shell-2', THUMBS = 'bookmark-thumbs-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    if (k.startsWith('bookmark-') && k !== SHELL && k !== THUMBS) await caches.delete(k);
  await self.clients.claim();
})()));

async function shell(key) {
  const cache = await caches.open(SHELL), hit = await cache.match(key);
  const fresh = fetch(key, { cache: 'no-cache' }).then(r => {
    if (r.ok) return cache.put(key, r.clone()).then(() => r);
    return r;
  });
  if (hit) { fresh.catch(() => {}); return [hit, fresh]; }
  return [await fresh, null];
}

// The page stores each finished picture itself; this only serves the stored copy.
async function image(req) {
  return (await (await caches.open(THUMBS)).match(req.url)) || fetch(req);
}

self.addEventListener('fetch', e => {
  const { request: q } = e, u = new URL(q.url);
  if (q.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (!u.pathname.startsWith(new URL('./', location).pathname)) return;
    const p = shell(q.mode === 'navigate' ? new URL('./', location).href : u.origin + u.pathname);
    e.respondWith(p.then(x => x[0]));
    e.waitUntil(p.then(x => x[1]).catch(() => {}));
  } else if (q.destination === 'image') e.respondWith(image(q));
});
