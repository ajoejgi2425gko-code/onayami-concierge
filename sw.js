const CACHE_NAME = 'onayami-concierge-v53.0.1-audit1-guide1-full1-read2-safe3';
const CORE_ASSETS = [
  './engine.js',
  './transfer.js',
  './register.js',
  './studio.css',
  './friends.jpg',
  './heart.svg',
  './heart-192.png',
  './heart-512.png',
  './kotora.png',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './character-01.webp',
  './character-02.webp',
  './character-03.webp',
  './character-04.webp',
  './character-05.webp',
  './character-06.webp',
  './character-07.webp',
  './character-08.webp',
  './character-09.webp',
  './character-10.webp',
  './character-11.webp',
  './character-12.webp',
  './character-13.webp',
  './character-14.webp',
  './character-15.webp',
  './character-16.webp',
  './character-17.webp',
  './character-18.webp',
  './character-19.webp',
  './character-20.webp',
  './character-21.webp',
  './character-22.webp',
  './character-23.webp',
  './character-24.webp',
  './role-01-female.webp',
  './role-01-male.webp',
  './role-01-neutral.webp',
  './role-02-female.webp',
  './role-02-male.webp',
  './role-02-neutral.webp',
  './role-03-female.webp',
  './role-03-male.webp',
  './role-03-neutral.webp',
  './role-04-female.webp',
  './role-04-male.webp',
  './role-04-neutral.webp',
  './role-05-female.webp',
  './role-05-male.webp',
  './role-05-neutral.webp',
  './role-06-female.webp',
  './role-06-male.webp',
  './role-06-neutral.webp',
  './role-07-female.webp',
  './role-07-male.webp',
  './role-07-neutral.webp',
  './role-08-female.webp',
  './role-08-male.webp',
  './role-08-neutral.webp',
  './role-09-female.webp',
  './role-09-male.webp',
  './role-09-neutral.webp',
  './role-10-female.webp',
  './role-10-male.webp',
  './role-10-neutral.webp',
  './role-11-female.webp',
  './role-11-male.webp',
  './role-11-neutral.webp',
  './role-12-female.webp',
  './role-12-male.webp',
  './role-12-neutral.webp',
  './role-13-female.webp',
  './role-13-male.webp',
  './role-13-neutral.webp',
  './role-14-female.webp',
  './role-14-male.webp',
  './role-14-neutral.webp'
];
const scope = self.registration.scope;
const assets = new Set(CORE_ASSETS.map(path => new URL(path, scope).href));

self.addEventListener('install', event => {
  const requests = [...assets].map(url => new Request(url, {cache: 'reload'}));
  event.waitUntil(caches.open(CACHE_NAME)
    .then(cache => cache.addAll(requests))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(key => key.startsWith('onayami-concierge-') && key !== CACHE_NAME)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  url.search = '';
  // The directory and index.html share one offline copy.
  const key = url.href === scope ? new URL('index.html', scope).href : url.href;
  if (!assets.has(key)) return;
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request, {cache: 'no-cache'});
    } catch {
      return (await caches.match(key, {cacheName: CACHE_NAME})) || Response.error();
    }
    if (response.status === 200 && !response.redirected) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(key, copy)).catch(() => {}));
    }
    return response;
  })());
});
