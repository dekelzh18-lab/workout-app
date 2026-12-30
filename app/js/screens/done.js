// סיום: האימון נשמר מיד כשנכנסים למסך. הדירוג (קל/בסדר/קשה) מעדכן את רמת הקושי של הקבוצות שעבדו,
// ונשמר יחד עם האימון כשלוחצים "שמור וחזור לבית".
(function () {
  var ui = WA.ui, $ = ui.$, B = WA.builder;
  var rating = null, savedId = null, stopMap = function () {};
  var RATE = { easy: 1, ok: 0, hard: -1 };

  function cats(w) {
    var out = [];
    w.exercises.forEach(function (e) {
      if (!e.done || !WA.byId(e.id) || WA.byId(e.id).type) return;   // הרמה היא של תרגילי כוח
      var c = B.catOf(WA.byId(e.id));
      if (out.indexOf(c) < 0) out.push(c);
    });
    return out;
  }

  function savedText(weekN) {
    $('d-saved').textContent = weekN ? 'נשמר בהיסטוריה · האימון ה-' + weekN + ' השבוע' : 'נשמר בהיסטוריה';
  }

  function render(w) {
    stopMap();
    var done = w.exercises.filter(function (e) { return e.done; });
    var units = done.reduce(function (n, e) { return n + e.done; }, 0);
    $('d-sub').textContent = ui.LOC[w.loc] + ' · ' + B.LEN[w.len].name + ' · ' + B.label(w.targets);
    $('d-min').textContent = w.minutes;
    $('d-ex').textContent = done.length;
    $('d-units').textContent = units;
    $('d-units-l').textContent = w.mode === 'timer' ? 'סבבי תרגיל' : 'סטים';
    savedText(0);
    if (done.length) stopMap = WA.bodymap($('d-worked'), WA.workouts.regionScores(w), 'done');
    else { stopMap = function () {}; $('d-worked').innerHTML = '<span class="muted sm">לא הושלם אף תרגיל</span>'; }
    $('d-list').innerHTML = w.exercises.map(function (e) {
      var ex = WA.byId(e.id), what = e.skipped ? 'דולג'
        : (w.mode === 'timer' ? e.done + ' מתוך ' + e.planned + ' סבבים' : e.done + ' מתוך ' + e.planned + ' סטים') + (e.kg != null ? ' · ' + e.kg + ' ק״ג' : '');
      return '<div class="srow"><span class="grow"><b>' + ui.esc(ex ? ex.name : e.id) + '</b></span><span class="muted sm">' + what + '</span></div>';
    }).join('');
    $('d-rate').querySelectorAll('[data-rate]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.rate === rating); });
    var cs = cats(w).map(function (c) { return B.CATS.filter(function (x) { return x.id === c; })[0].name; });
    $('d-rate-note').textContent = !cs.length ? '' :
      'קל מעלה את רמת הקושי של ' + cs.join(', ') + ', וקשה מוריד אותה.' +
      (w.exercises.some(function (e) { return e.kg > 0; }) ? ' הדירוג גם משנה את המשקל שיוצע בפעם הבאה.' : '');
  }

  $('d-rate').addEventListener('click', function (e) {
    var b = e.target.closest('[data-rate]');
    if (!b) return;
    rating = rating === b.dataset.rate ? null : b.dataset.rate;
    $('d-rate').querySelectorAll('[data-rate]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.rate === rating); });
  });

  $('d-save').addEventListener('click', function () {
    var w = WA.session.result();
    if (!w) { location.hash = '#home'; return; }
    w.rating = rating;
    WA.data.adjustLevels(cats(w), rating ? RATE[rating] : 0);
    Promise.all([WA.workouts.save(w), WA.workouts.saveWeights(w)])
      .catch(function () {});
    WA.session.clear();
    savedId = null;
    ui.toast(rating ? 'נשמר. רמת הקושי ' + (RATE[rating] > 0 ? 'עלתה' : RATE[rating] < 0 ? 'ירדה' : 'נשארה') : 'האימון נשמר');
    location.hash = '#home';
  });

  WA.screens.done = {
    show: function () {
      var w = WA.session.result();
      if (!w) { location.replace('#home'); return; }
      rating = w.rating || null;
      render(w);
      // נשמר מיד, כדי שאימון לא ילך לאיבוד גם אם לא לוחצים "שמור".
      var first = savedId !== w.id;
      savedId = w.id;
      (first ? WA.workouts.save(w) : Promise.resolve()).catch(function () {}).then(function () {
        return WA.workouts.recent(2);
      }).then(function (list) {
        var n = WA.workouts.thisWeek(list).length;
        if (!$('v-done').hidden) savedText(n);
      }).catch(function () {});
    },
    hide: function () { stopMap(); }
  };
})();
