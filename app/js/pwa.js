// רישום ה-service worker, ובאנר "יש גרסה חדשה" כשיש עדכון.
window.WA = window.WA || {};

(function () {
  WA.isInstalled = function () {
    return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  };
  WA.swState = 'לא נתמך';
  if (!('serviceWorker' in navigator)) return;

  var banner = document.getElementById('update');
  var reloading = false;

  function offer(worker) {
    if (!worker || !navigator.serviceWorker.controller) return;   // התקנה ראשונה: אין מה לעדכן
    banner.hidden = false;
    banner.querySelector('button').onclick = function () { worker.postMessage('skip'); };
  }
  function watch(reg) {
    if (reg.waiting) offer(reg.waiting);
    reg.addEventListener('updatefound', function () {
      var w = reg.installing;
      w.addEventListener('statechange', function () { if (w.state === 'installed') offer(w); });
    });
  }

  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (reloading) return;
    reloading = true;
    location.reload();
  });

  WA.swReady = navigator.serviceWorker.register('sw.js').then(function (reg) {
    WA.swState = navigator.serviceWorker.controller ? 'פעיל' : 'נרשם';
    watch(reg);
    // אפליקציה מותקנת כמעט לא נטענת מחדש, אז בודקים עדכון בכל חזרה אליה.
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') reg.update().catch(function () {});
    });
    return reg;
  }).catch(function (e) {
    WA.swState = 'נכשל: ' + ((e && e.message) || '');
    return null;
  });
})();
