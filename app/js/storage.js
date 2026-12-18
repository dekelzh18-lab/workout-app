// שמירת נתונים: ממשק "מפתח-ערך" (WA.store) מעל הענן (js/cloud.js, Firebase).
// cloud.js הוא מודול שנטען אחרי הסקריפטים הרגילים, ולכן כאן מחכים לו.
// גיבוי לקובץ (WA.backup) נשאר כשכבת ביטחון נוספת.
window.WA = window.WA || {};

(function () {
  // cloud.js קורא ל-WA._cloudResolve עם אובייקט הענן, או null כשאין הגדרות Firebase.
  // אם הוא לא נטען (למשל אין רשת ו-Firebase לא במטמון), אחרי 15 שניות ממשיכים בלי ענן.
  WA.cloudReady = new Promise(function (resolve) {
    WA._cloudResolve = resolve;
    setTimeout(function () { resolve(null); }, 15000);
  });

  function err(code, message) { var e = new Error(message); e.code = code; return e; }

  // מחכה לענן ולמשתמש מחובר. נכשל עם code: 'no-cloud' או 'signed-out'.
  function ready() {
    return WA.cloudReady.then(function (c) {
      if (!c) throw err('no-cloud', 'הענן לא זמין');
      return c.authKnown.then(function () {
        if (!c.user()) throw err('signed-out', 'צריך להתחבר');
        return c;
      });
    });
  }

  WA.store = {
    ready: ready,
    get: function (key) { return ready().then(function (c) { return c.get(key); }); },
    // מתממש מיד אחרי שהכתיבה נכנסה לעותק המקומי. { synced } מתממש כשהשרת אישר.
    set: function (key, val) { return ready().then(function (c) { return c.set(key, val); }); },
    all: function () { return ready().then(function (c) { return c.all(); }); },
    watch: function (key, cb) { return ready().then(function (c) { return c.watch(key, cb); }); }
  };

  // שולח קובץ דרך תפריט השיתוף של הטלפון (שמירה ב-Files, יומן, מייל).
  // אם אין תפריט שיתוף לקבצים, מוריד את הקובץ בהורדה רגילה.
  // מחזיר 'shared' / 'cancelled' / 'downloaded'.
  WA.shareFile = function (file) {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file] }).then(function () { return 'shared'; }, function (e) {
        if (e && e.name === 'AbortError') return 'cancelled';
        throw e;
      });
    }
    var url = URL.createObjectURL(file);
    var a = document.createElement('a');
    a.href = url; a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    return Promise.resolve('downloaded');
  };

  function today() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  WA.backup = {
    build: function () {
      return WA.store.all().then(function (data) {
        return { app: 'workout-app', format: 1, exported: new Date().toISOString(), data: data };
      });
    },
    export: function () {
      return WA.backup.build().then(function (b) {
        var file = new File([JSON.stringify(b, null, 1)], 'workout-backup-' + today() + '.json', { type: 'application/json' });
        return WA.shareFile(file).then(function (how) {
          if (how !== 'cancelled') WA.store.set('meta.lastBackup', Date.now()).catch(function () {});
          return { how: how, keys: Object.keys(b.data).length };
        });
      });
    },
    // טוען קובץ גיבוי ודורס את המפתחות שבו. מחזיר את מספר המפתחות שנטענו.
    import: function (file) {
      return file.text().then(function (text) {
        var b = JSON.parse(text);
        if (!b || b.app !== 'workout-app' || typeof b.data !== 'object') throw new Error('זה לא קובץ גיבוי של האפליקציה');
        var keys = Object.keys(b.data);
        return keys.reduce(function (p, k) {
          return p.then(function () { return WA.store.set(k, b.data[k]); });
        }, Promise.resolve()).then(function () { return keys.length; });
      });
    }
  };
})();
