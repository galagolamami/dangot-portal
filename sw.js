// מטמון בסיסי לעמוד עצמו כדי שהאפליקציה תיפתח מהר ותוכל להיות מותקנת.
// נתונים (דיווחים) תמיד מגיעים מהשרת.
const CACHE = 'dangot-portal-v19-15';
const SHELL = ['./', 'index.html', 'logo.png', 'danbot.png', 'img/banners/danbot-vacation.jpg', 'img/banners/danbot-sick.jpg', 'img/banners/danbot-expense.jpg', 'img/banners/danbot-wfh.jpg', 'img/banners/danbot-div-lab.jpg', 'img/banners/dept-management.jpg', 'img/banners/dept-product.jpg', 'img/banners/dept-purchasing.jpg', 'img/banners/dept-sales.jpg', 'img/avatars/av-01.jpg', 'img/avatars/av-02.jpg', 'img/avatars/av-03.jpg', 'img/avatars/av-04.jpg', 'img/avatars/av-05.jpg', 'img/avatars/av-06.jpg', 'img/avatars/av-07.jpg', 'img/avatars/av-08.jpg', 'img/banners/danbot-welcome.jpg', 'img/banners/danbot-reserve.jpg', 'img/banners/danbot-dayoff.jpg', 'img/banners/contacts.jpg', 'img/banners/dept-warehouse.jpg', 'img/banners/dept-computing.jpg', 'img/banners/dept-it.jpg', 'img/banners/dept-operations.jpg', 'img/banners/contacts-m.jpg', 'img/banners/danbot-phonebook.jpg', 'img/banners/danbot-phonebook2.jpg', 'img/banners/danbot-vacation2.jpg', 'img/banners/danbot-div-service.jpg', 'img/banners/danbot-div-finance.jpg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // API ופונטים – ישירות לרשת
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
