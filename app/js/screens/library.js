// ספרייה: חיפוש, סינון (WA.filter) ושורה לכל תרגיל עם אנימציה ממוזערת.
// האנימציות הממוזערות רצות רק כשהן על המסך (IntersectionObserver), כדי שרשימה ארוכה לא תכביד.
(function () {
  var ui = WA.ui, $ = ui.$;
  var shown = null;   // הרשימה המוצגת ({ stop, shown })
  function stopThumbs() { if (shown) shown.stop(); }
  var filter = WA.filter($('l-filter'), { blocked: true, onChange: function () { render(); } });

  $('l-q').addEventListener('input', function () { render(); });
  $('l-list').addEventListener('click', function (e) {
    var s = e.target.closest('[data-fav]');
    if (!s) return;
    var now = WA.data.toggleFav(s.dataset.fav);
    ui.toast(now ? 'נוסף למועדפים' : 'הוסר מהמועדפים');
  });
  WA.data.onChange(function () { if (!$('v-library').hidden) render(true); });

  function row(ex) {
    var fav = WA.data.isFav(ex.id), blk = WA.data.isBlocked(ex.id);
    return '<li class="' + (blk ? 'blocked' : '') + '">' +
      '<a class="lib-a" href="#ex-' + ex.id + '">' +
        ui.thumb(ex) +
        '<span class="lib-t"><b>' + ui.esc(ex.name) + '</b><span class="tags">' + ui.exTags(ex) + '</span>' +
        '<span class="meta">' + ui.esc(ui.exMeta(ex)) + (blk ? ' · <span class="badge-x">חסום</span>' : '') + '</span></span>' +
      '</a>' +
      '<button type="button" class="star" data-fav="' + ex.id + '" aria-pressed="' + fav + '" aria-label="מועדף: ' + ui.esc(ex.name) + '">' + ui.icon.star + '</button>' +
      '</li>';
  }

  // keep: ציור חוזר של אותה רשימה (סימון מועדף), בלי לקפוץ לראש.
  function render(keep) {
    var min = keep && shown ? shown.shown : 0;
    stopThumbs();
    var q = $('l-q').value.trim();
    var list = WA.exercises.filter(function (ex) { return filter.match(ex, q); });
    var c = WA.data.counts();
    $('l-count').textContent = WA.exercises.length + ' תרגילים · ' + c.fav + ' מועדפים · ' + c.blocked + ' חסומים';
    $('l-shown').textContent = list.length ? 'מוצגים ' + list.length + '. לחיצה על תרגיל פותחת את הדף שלו.' : '';
    if (!list.length) { shown = null; $('l-list').innerHTML = '<li class="empty">לא נמצאו תרגילים. נסה לשנות את החיפוש או את הסינון.</li>'; return; }

    // השורות מצוירות במנות, והדמות נבנית רק כשהשורה מגיעה למסך, כדי ש-1,165 תרגילים לא יאטו את הספרייה.
    shown = ui.list($('l-list'), list, row, min);
  }

  WA.screens.library = { show: function () { render(); }, hide: function () { stopThumbs(); } };
})();
