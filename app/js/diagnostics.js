// לשונית "בדיקות": התקנה, שמירת נתונים וגיבוי, ובדיקות קטנות למסך האימון הפעיל.
window.WA = window.WA || {};

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var MANUAL_Q = {
    staySigned: 'בכניסה הבאה נשארת מחובר?',
    offlineSync: 'הופיע "ממתין לסנכרון", ואחרי החזרה "סונכרן"?',
    offline: 'במצב טיסה, האפליקציה נטענה?',
    wake: 'המסך נשאר דלוק כל הזמן?',
    cue: 'ראית הבהוב ושמעת צפצוף?'
  };
  var res = { auto: {}, manual: {} };   // התוצאות שנכנסות ל"העתק תוצאות"
  var diag = null;                       // המסמך "diag" בענן
  var unwatch = null;

  function device() {
    var u = navigator.userAgent, d = 'אחר', b = '';
    if (/iPhone/.test(u)) d = 'iPhone';
    else if (/iPad/.test(u)) d = 'iPad';
    else if (/Android/.test(u)) d = 'Android';
    else if (/Mac/.test(u)) d = 'Mac';
    else if (/Windows/.test(u)) d = 'Windows';
    if (/Edg\//.test(u)) b = 'Edge';
    else if (/CriOS|Chrome\//.test(u)) b = 'Chrome';
    else if (/FxiOS|Firefox\//.test(u)) b = 'Firefox';
    else if (/Safari\//.test(u)) b = 'Safari';
    return b ? d + ' · ' + b : d;
  }
  function fmt(t) {
    return t ? new Date(t).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' }) : '—';
  }
  function pill(el, kind, text) {
    el.className = 'pill ' + kind;
    el.textContent = text;
  }
  function saveDiag() {
    if (!diag) return;
    diag.manual = res.manual;
    WA.store.set('diag', diag).catch(function () {});
  }

  // ---------- 5. התקנה ועבודה בלי אינטרנט (לא חובה) ----------
  function installTest() {
    var inst = WA.isInstalled();
    pill($('st-install'), inst ? 'ok' : 'off', inst ? 'כן ✓' : 'לא, מהדפדפן');
    res.auto.installed = inst ? 'כן' : 'לא (נפתחה בדפדפן)';
    var st = $('st-sw');
    if (!WA.swReady) { pill(st, 'bad', 'לא נתמך'); res.auto.sw = 'לא נתמך'; return; }
    WA.swReady.then(function (reg) {
      var on = !!navigator.serviceWorker.controller;
      pill(st, reg ? (on ? 'ok' : 'wait') : 'bad', reg ? (on ? 'מוכן ✓' : 'מוכן מהפתיחה הבאה') : 'נכשל');
      res.auto.sw = reg ? (on ? 'פעיל' : 'נרשם, יפעל מהפתיחה הבאה') : WA.swState;
    });
  }

  // ---------- 1–2. חשבון, שמירה בענן ושמירה בלי רשת ----------
  function devicesText(v) {
    var seen = {};
    (v.log || []).forEach(function (x) { seen[x.dev] = 1; });
    return Object.keys(seen).join(', ');
  }
  function showVisits(v) {
    $('db-info').textContent = 'ביקורים: ' + v.count + ' · ראשון: ' + fmt(v.first) + ' · אחרון לפני זה: ' + fmt(v.prev) +
      ' · מכשירים: ' + devicesText(v);
  }
  function addVisit(d) {
    var now = Date.now();
    d = d || { visits: { count: 0, first: now, log: [] }, manual: {} };
    var v = d.visits;
    v.prev = v.last || null;
    v.count += 1; v.last = now;
    v.log = (v.log || []).concat([{ t: now, dev: device() }]).slice(-30);
    return d;
  }
  function storageFail(e) {
    var code = e && e.code;
    if (code === 'signed-out') {
      pill($('st-auth'), 'off', 'לא מחובר');
      pill($('st-db'), 'off', 'צריך להתחבר');
      $('db-info').textContent = '';
      res.auto.auth = 'לא מחובר';
      return;
    }
    if (code === 'no-cloud') {
      pill($('st-auth'), 'off', 'אין ענן');
      pill($('st-db'), 'off', 'לא זמין');
      $('db-info').textContent = 'הענן לא נטען. בדוק את החיבור לאינטרנט ורענן.';
      res.auto.db = 'הענן לא זמין';
      return;
    }
    pill($('st-db'), 'bad', 'שגיאה');
    $('db-info').textContent = (e && (e.code || e.message)) || 'שגיאה לא ידועה';
    res.auto.db = 'שגיאה: ' + ((e && (e.code || e.message)) || '');
  }
  function storageTest() {
    pill($('st-db'), 'wait', 'קורא…');
    WA.store.ready().then(function (c) {
      pill($('st-auth'), 'ok', 'כן ✓');
      res.auto.auth = 'כן';
      return WA.store.get('diag');
    }).then(function (d) {
      d = addVisit(d);
      Object.keys(d.manual || {}).forEach(function (k) { if (!(k in res.manual)) res.manual[k] = d.manual[k]; });
      d.manual = res.manual;
      diag = d;
      renderManual();
      return WA.store.set('diag', d).then(function (w) {
        var v = d.visits;
        pill($('st-db'), 'wait', 'שומר…');
        showVisits(v);
        res.auto.db = v.count + ' ביקורים, ראשון ' + fmt(v.first) + ', מכשירים: ' + devicesText(v);
        w.synced.then(function () { pill($('st-db'), 'ok', v.count === 1 ? 'ביקור ראשון ✓' : 'נשמר ✓'); },
          function (e) { storageFail(e); });
        watchSync();
      });
    }).catch(storageFail);
  }
  // מציג אם יש כתיבה שעוד לא הגיעה לשרת (למשל במצב טיסה).
  function watchSync() {
    if (unwatch) return;
    WA.store.watch('diag', function (d, meta) {
      if (d) { diag.visits = d.visits; showVisits(d.visits); }
      if (!res.auto.sync) return;   // עד שלוחצים "רשום ביקור" לא מציגים כלום
      if (meta.pending) {
        pill($('st-sync'), 'wait', 'ממתין לסנכרון');
        res.auto.sync = 'נשמר מקומית, ממתין לסנכרון';
      } else if (!meta.fromCache) {
        pill($('st-sync'), 'ok', 'סונכרן ✓');
        res.auto.sync = res.auto.sync.indexOf('ממתין') >= 0 ? 'נשמר בלי רשת וסונכרן אחר כך ✓' : 'סונכרן ✓';
      }
    }).then(function (u) { unwatch = u; }).catch(function () {});
  }
  function manualVisit() {
    if (!diag) { pill($('st-sync'), 'off', 'צריך להתחבר'); return; }
    res.auto.sync = res.auto.sync || 'נרשם';
    diag = addVisit(diag);
    diag.manual = res.manual;
    WA.store.set('diag', diag).then(function () {
      showVisits(diag.visits);
      $('m-offlineSync').hidden = false;
    }).catch(storageFail);
  }
  function onUser(u) {
    if (unwatch) { unwatch(); unwatch = null; }
    diag = null;
    storageTest();
  }

  function exportBackup() {
    var st = $('st-export');
    pill(st, 'wait', 'מכין…');
    WA.backup.export().then(function (r) {
      var txt = { shared: 'נשלח לשיתוף', downloaded: 'ירד כקובץ', cancelled: 'בוטל' }[r.how];
      pill(st, r.how === 'cancelled' ? 'off' : 'ok', txt);
      res.auto.exportBackup = txt + ' (' + r.keys + ' מפתחות)';
    }).catch(function (e) {
      pill(st, 'bad', 'נכשל');
      res.auto.exportBackup = 'שגיאה: ' + ((e && (e.name || e.message)) || '');
    });
  }
  function importBackup(e) {
    var file = e.target.files && e.target.files[0];
    var st = $('st-import');
    if (!file) return;
    WA.backup.import(file).then(function (n) {
      pill(st, 'ok', 'נטען ✓ (' + n + ')');
      res.auto.importBackup = 'נטען, ' + n + ' מפתחות';
      return WA.store.get('diag').then(function (d) {
        if (!d) return;
        diag = d;
        $('db-info').textContent = 'אחרי הייבוא: ' + d.visits.count + ' ביקורים, ראשון ' + fmt(d.visits.first);
      });
    }).catch(function (err) {
      pill(st, 'bad', 'נכשל');
      res.auto.importBackup = 'שגיאה: ' + ((err && err.message) || '');
    }).then(function () { e.target.value = ''; });
  }

  // ---------- 3. מסך האימון הפעיל ----------
  var wake = null, wakeTimer = 0;
  async function testWake() {
    var st = $('st-wake');
    if (!('wakeLock' in navigator)) { pill(st, 'bad', 'לא נתמך'); res.auto.wake = 'לא נתמך'; return; }
    try {
      wake = await navigator.wakeLock.request('screen');
      res.auto.wake = 'הבקשה אושרה';
      var left = 90;
      pill(st, 'ok', 'פעיל · ' + left);
      $('m-wake').hidden = false;
      clearInterval(wakeTimer);
      wakeTimer = setInterval(function () {
        left -= 1;
        if (left <= 0 || (wake && wake.released)) {
          clearInterval(wakeTimer);
          if (wake && !wake.released) wake.release();
          pill(st, 'ok', 'הבדיקה הסתיימה');
          return;
        }
        pill(st, 'ok', 'פעיל · ' + left);
      }, 1000);
    } catch (e) {
      pill(st, 'bad', 'נחסם');
      res.auto.wake = 'נחסם: ' + ((e && e.name) || '');
    }
  }
  function testCue() {
    var r = WA.cue.transition();
    var ok = r.beep && r.flash;
    pill($('st-cue'), ok ? 'ok' : 'bad', ok ? 'הופעל' : (r.flash ? 'רק הבהוב' : 'נכשל'));
    res.auto.cue = 'צפצוף: ' + (r.beep ? 'נוגן' : 'לא נתמך') + ', הבהוב: ' + (r.flash ? 'כן' : 'לא');
    $('m-cue').hidden = false;
  }

  // שאלות "כן/לא" שאתה עונה עליהן אחרי כל בדיקה.
  function renderManual() {
    Object.keys(MANUAL_Q).forEach(function (k) {
      var box = $('m-' + k);
      if (!box) return;
      if (res.manual[k]) box.hidden = false;
      box.innerHTML = '<span>' + MANUAL_Q[k] + '</span>' +
        ['כן', 'לא'].map(function (a) {
          return '<button type="button" class="yn" data-k="' + k + '" data-a="' + a + '" aria-pressed="' + (res.manual[k] === a) + '">' + a + '</button>';
        }).join('');
    });
  }

  function summary() {
    var lines = ['תוצאות בדיקות, שלב א\' (ווב + ענן)', 'מכשיר: ' + device() + ' · ' + fmt(Date.now()), ''];
    var A = res.auto, M = res.manual;
    var q = function (k, label) { return M[k] ? ' · ' + label + ': ' + M[k] : ''; };
    lines.push('מחובר: ' + (A.auth || '—') + q('staySigned', 'נשאר מחובר'));
    lines.push('שמירה בענן: ' + (A.db || '—'));
    lines.push('שמירה בלי רשת: ' + (A.sync || 'לא נבדק') + q('offlineSync', 'עבד'));
    lines.push('ייצוא גיבוי: ' + (A.exportBackup || 'לא נבדק'));
    lines.push('ייבוא גיבוי: ' + (A.importBackup || 'לא נבדק'));
    lines.push('מסך דלוק: ' + (A.wake || 'לא נבדק') + q('wake', 'נשאר דלוק'));
    lines.push('התראת מעבר: ' + (A.cue || 'לא נבדק') + q('cue', 'הורגש'));
    lines.push('נפתחה מהאייקון: ' + (A.installed || '—') + ' · נטענת בלי אינטרנט: ' + (A.sw || '—') + q('offline', 'נבדק'));
    lines.push('', 'דפדפן: ' + navigator.userAgent);
    return lines.join('\n');
  }
  async function copy() {
    var text = summary();
    var out = $('copy-out');
    out.value = text;
    try {
      await navigator.clipboard.writeText(text);
      $('copy-btn').textContent = 'הועתק ✓';
      setTimeout(function () { $('copy-btn').textContent = 'העתק תוצאות'; }, 2000);
    } catch (e) {
      out.hidden = false;
      out.select();
    }
  }

  WA.initChecks = function () {
    renderManual();
    $('export-btn').addEventListener('click', exportBackup);
    $('import-file').addEventListener('change', importBackup);
    $('wake-btn').addEventListener('click', testWake);
    $('cue-btn').addEventListener('click', testCue);
    $('v-checks').addEventListener('click', function (e) {
      var b = e.target.closest('.yn');
      if (!b) return;
      res.manual[b.dataset.k] = b.dataset.a;
      renderManual();
      saveDiag();
    });
    $('copy-btn').addEventListener('click', copy);
    $('visit-btn').addEventListener('click', manualVisit);
    installTest();
    // onUser נקרא פעם אחת כשמצב ההתחברות ידוע, ושוב בכל התחברות או התנתקות.
    WA.onUser(onUser);
  };
})();
