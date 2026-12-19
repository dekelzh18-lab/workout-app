// פרטי אימון (#w-<id>): מה עבד, מה בוצע בפועל, "חזור על האימון" ו"מחק אימון".
(function () {
  var ui = WA.ui, $ = ui.$, B = WA.builder;
  var cur = null, stopMap = function () {}, stopThumbs = function () {};

  // מה בוצע בפועל: "3 × 40 שנ׳ · דילגת על סבב 3" / "2 מתוך 3 סטים · 42.5 ק״ג" / "דולג"
  function did(w, e) {
    if (e.skipped) return 'דולג';
    var unit = w.mode === 'timer' ? 'סבבים' : 'סטים';
    var s = e.done === e.planned ? e.done + ' ' + unit : e.done + ' מתוך ' + e.planned + ' ' + unit;
    if (e.done < e.planned && w.mode === 'timer') s += ' · דילגת על ' + (e.planned - e.done === 1 ? 'סבב ' + e.planned : (e.planned - e.done) + ' סבבים');
    if (e.kg != null) s += ' · ' + e.kg + ' ק״ג';
    return s;
  }

  function render(w) {
    stopMap(); stopThumbs();
    var d = new Date(w.start);
    $('wd-date').textContent = d.toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' +
      d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
    $('wd-name').textContent = B.label(w.targets);
    var chips = [ui.LOC[w.loc], w.minutes + ' דק׳ · ' + B.LEN[w.len].name, w.mode === 'timer' ? w.rounds + ' סבבים' : w.sets + ' סטים'];
    if (w.rating) chips.push('דירוג: ' + ui.RATE[w.rating]);
    $('wd-chips').innerHTML = chips.map(function (c) { return '<span>' + ui.esc(c) + '</span>'; }).join('');

    // מה עבד: האזור מקבל את הרמה הגבוהה ביותר שלו בתרגילים שבוצעו
    var scores = {};
    WA.workouts.doneEx(w).forEach(function (e) {
      var m = WA.byId(e.id).muscles;
      [['primary', 3], ['secondary', 2], ['stabilizer', 1]].forEach(function (l) {
        m[l[0]].forEach(function (r) { scores[r] = Math.max(scores[r] || 0, l[1]); });
      });
    });
    stopMap = WA.bodymap($('wd-map'), scores, 'done');

    var exs = w.exercises.filter(function (e) { return WA.byId(e.id); });
    $('wd-n').textContent = exs.length + ' תרגילים';
    $('wd-rule').textContent = w.mode === 'timer' && w.work ? ui.secs(w.work) + ' עבודה, ' + ui.secs(w.rest) + ' מנוחה' : '';
    $('wd-list').innerHTML = exs.map(function (e) {
      var ex = WA.byId(e.id);
      return '<li class="' + (e.skipped ? 'blocked' : '') + '"><a class="lib-a" href="#ex-' + ex.id + '">' +
        '<span class="thumb"><svg data-thumb="' + ex.id + '" aria-hidden="true"></svg></span>' +
        '<span class="lib-t"><b>' + ui.esc(ex.name) + '</b><span class="meta">' + ui.esc(did(w, e)) + '</span>' +
        '<span class="meta">' + ex.muscles.primary.map(function (r) { return WA.regions[r]; }).join(', ') + '</span></span></a></li>';
    }).join('');
    stopThumbs = ui.thumbs($('wd-list'));
  }

  // "חזור על האימון": אותם תרגילים (בלי כפולים ובלי מה שנחסם), עם הזמנים והסבבים של הרמה של היום.
  $('wd-again').addEventListener('click', function () {
    var w = cur; if (!w) return;
    var opts = WA.flow.options({ loc: w.loc, len: w.len, targets: w.targets, gear: WA.data.gear() });
    WA.flow.build(opts);
    var plan = WA.flow.plan, seen = {}, items = [];
    w.exercises.forEach(function (e) {
      var ex = WA.byId(e.id);
      if (!ex || seen[e.id] || WA.data.isBlocked(e.id)) return;
      seen[e.id] = 1;
      items.push({ id: e.id, block: e.block != null ? e.block : -1 });
    });
    // לאימון ישן בלי בלוקים: בלוק לפי קטגוריה (עליון, תחתון, ליבה) כשיש יותר מבלוק אחד
    var cats = B.CATS.map(function (c) { return c.id; });
    items.forEach(function (it) {
      if (it.block >= 0) return;
      it.block = plan.blocks > 1 ? Math.min(plan.blocks - 1, cats.indexOf(B.catOf(WA.byId(it.id)))) : 0;
    });
    plan.items = items;
    plan.minutes = B.estimate(plan);
    WA.flow.save();
    location.hash = '#preview';
  });

  $('wd-del').addEventListener('click', function () {
    var w = cur; if (!w) return;
    if (!confirm('למחוק את האימון מ-' + new Date(w.start).toLocaleDateString('he-IL') + '? אי אפשר לבטל את זה.')) return;
    WA.workouts.remove(w).then(function () {
      ui.toast('האימון נמחק');
      location.hash = '#history';
    }).catch(function () { ui.toast('המחיקה נכשלה. נסה שוב.'); });
  });

  WA.screens.workout = {
    show: function (id) {
      cur = null;
      WA.workouts.find(id).then(function (w) {
        if (!w) { ui.toast('האימון לא נמצא'); location.replace('#history'); return; }
        cur = w;
        if (!$('v-workout').hidden) render(w);
      }).catch(function () { location.replace('#history'); });
    },
    hide: function () { stopMap(); stopThumbs(); }
  };
})();
