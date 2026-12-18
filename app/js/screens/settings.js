// הגדרות: חשבון וסנכרון, רמת קושי לכל קבוצה, מקרא הרמות, גיבוי, גרסה וקישור לכלי הבדיקה.
(function () {
  var ui = WA.ui, $ = ui.$;
  var unwatch = null, pending = false;

  $('s-legend').innerHTML = ui.legendHtml();

  $('s-out').addEventListener('click', function () {
    if (confirm('להתנתק מהחשבון במכשיר הזה? הנתונים נשארים שמורים בחשבון.')) WA.signOut();
  });
  $('s-reset').addEventListener('click', function () {
    if (!confirm('לאפס את רמת הקושי של כל הקבוצות לרמת ההתחלה?')) return;
    WA.data.resetLevels();
    ui.toast('רמת הקושי אופסה');
  });
  $('s-export').addEventListener('click', function () {
    WA.backup.export().then(function (r) {
      if (r.how === 'cancelled') return;
      $('s-exp-note').textContent = 'גיבוי אחרון: עכשיו';
      ui.toast(r.how === 'shared' ? 'הקובץ נשלח לשיתוף' : 'הקובץ ירד');
    }).catch(function (e) { ui.toast('הייצוא נכשל: ' + ((e && e.message) || 'שגיאה')); });
  });
  $('s-import').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    if (!confirm('לייבא את "' + f.name + '"? הנתונים שבקובץ יחליפו את הנתונים הנוכחיים.')) return;
    WA.backup.import(f).then(function (n) { ui.toast('הגיבוי נטען (' + n + ' פריטים)'); })
      .catch(function (err) { ui.toast('הייבוא נכשל: ' + ((err && err.message) || 'שגיאה')); });
  });
  addEventListener('online', syncText);
  addEventListener('offline', syncText);

  function syncText() {
    var el = $('s-sync');
    if (!WA.hasCloud()) { el.textContent = 'אין ענן: הנתונים לא נשמרים'; return; }
    if (!navigator.onLine) { el.textContent = 'אין רשת. השינויים יסתנכרנו כשהיא תחזור'; return; }
    el.innerHTML = pending ? 'ממתין לסנכרון…' : '<span style="color:var(--ok)">●</span> מסונכרן';
  }

  function levelsHtml() {
    return WA.data.groups.map(function (g) {
      var n = WA.data.level(g.id), dots = '';
      for (var i = 1; i <= WA.data.max; i++) dots += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
      return '<div class="srow"><span class="grow"><b>' + g.name + '</b></span><span class="dots" role="img" aria-label="דרגה ' + n + ' מתוך ' + WA.data.max + '">' + dots + '</span></div>';
    }).join('');
  }
  WA.data.onChange(function () { if (!$('v-settings').hidden) $('s-levels').innerHTML = levelsHtml(); });

  function show() {
    var u = WA.user();
    $('s-name').textContent = 'מחובר עם Google';
    $('s-name').nextElementSibling.textContent = (u && u.displayName) || 'החשבון שלך';
    $('s-out').hidden = !u;
    $('s-levels').innerHTML = levelsHtml();
    syncText();
    if (u && !unwatch) {
      WA.store.watch('prefs', function (v, meta) { pending = !!(meta && meta.pending); syncText(); })
        .then(function (x) { unwatch = x; }).catch(function () {});
    }
    if (window.caches) caches.keys().then(function (ks) {
      var k = ks.filter(function (x) { return x.indexOf('wa-') === 0; })[0];
      $('s-version').textContent = 'גרסה 1.0' + (k ? ' (' + k.slice(3) + ')' : '');
    });
  }
  function hide() { if (unwatch) { unwatch(); unwatch = null; } }

  WA.screens.settings = { show: show, hide: hide };
})();
