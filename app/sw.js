// Service worker: שומר את קבצי האפליקציה במטמון כדי שתעבוד גם בלי אינטרנט.
// בכל פרסום של גרסה חדשה מעלים את VERSION. האפליקציה תציע להתעדכן.
var VERSION = 'v14';
var CACHE = 'wa-' + VERSION;
var SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/muscles.js', 'js/exercises.js', 'js/exercises-gear.js', 'js/exercises-gym.js', 'js/exercises-more.js',
  'js/rig.js', 'js/anatomy.js', 'js/anims.js', 'js/figure.js',
  'js/storage.js', 'js/account.js', 'js/data.js', 'js/ui.js', 'js/filter.js', 'js/cue.js', 'js/builder.js', 'js/workouts.js', 'js/bodymap.js', 'js/diagnostics.js', 'js/pwa.js',
  'js/screens/welcome.js', 'js/screens/home.js', 'js/screens/library.js', 'js/screens/exercise.js', 'js/screens/settings.js',
  'js/screens/setup.js', 'js/screens/preview.js', 'js/screens/active.js', 'js/screens/done.js',
  'js/screens/history.js', 'js/screens/workout.js',
  'js/router.js', 'js/firebase-config.js', 'js/cloud.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
// פונטים וספריית Firebase (בגרסה קבועה) נשמרים במטמון בפעם הראשונה שהם נטענים.
// בקשות ל-Firestore ולהתחברות לא עוברות כאן, כי הן לא מהמארחים האלה.
// האנימציות של המאגר החיצוני (media/) כבדות, ולכן נשמרות רק אחרי שצופים בהן. המטמון שלהן נשאר בין גרסאות.
var MEDIA = 'media-1';
var CDN_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];

self.addEventListener('install', function (e) {
  // לא מחליפים מיד את הגרסה הפעילה: מחכים שהמשתמש ילחץ "רענן" בבאנר.
  // cache: 'reload' עוקף את המטמון הרגיל של הדפדפן, כדי שגרסה חדשה לא תשמור בטעות קובץ ישן.
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('wa-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (e) {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // פונטים ו-Firebase: מהמטמון אם יש, ובמקביל מתעדכנים מהרשת.
  if (CDN_HOSTS.indexOf(url.hostname) >= 0 && (url.hostname !== 'www.gstatic.com' || url.pathname.indexOf('/firebasejs/') === 0)) {
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (r) { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; })
          .catch(function () { return hit; });
        return hit || net;
      });
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (url.pathname.indexOf('/media/') >= 0) {
    e.respondWith(caches.open(MEDIA).then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || fetch(req).then(function (r) { if (r.ok) c.put(req, r.clone()); return r; });
      });
    }));
    return;
  }

  // ניווט (פתיחת האפליקציה): תמיד index.html מהמטמון.
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(function (hit) { return hit || fetch(req); }));
    return;
  }
  // שאר הקבצים: מהמטמון, ואם אין, מהרשת.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || fetch(req); }));
});
