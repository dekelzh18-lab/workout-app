// ספרייה: חיפוש, סינון (WA.filter) ושורה לכל תרגיל עם אנימציה ממוזערת.
// האנימציות הממוזערות רצות רק כשהן על המסך (IntersectionObserver), כדי שרשימה ארוכה לא תכביד.
(function () {
  var ui = WA.ui, $ = ui.$;
  var stopThumbs = function () {};
  var filter = WA.filter($('l-filter'), { blocked: true, onChange: render });

  $('l-q').addEventListener('input', render);
  $('l-list').addEventListener('click', function (e) {
    var s = e.target.closest('[data-fav]');
    if (!s) return;
    var now = WA.data.toggleFav(s.dataset.fav);
    ui.toast(now ? 'נוסף למועדפים' : 'הוסר מהמועדפים');
  });
  WA.data.onChange(function () { if (!$('v-library').hidden) render(); });

  function row(ex) {
    var fav = WA.data.isFav(ex.id), blk = WA.data.isBlocked(ex.id);
    return '<li class="' + (blk ? 'blocked' : '') + '">' +
      '<a class="lib-a" href="#ex-' + ex.id + '">' +
        '<span class="thumb"><svg data-thumb="' + ex.id + '" aria-hidden="true"></svg></span>' +
        '<span class="lib-t"><b>' + ui.esc(ex.name) + '</b><span class="tags">' + ui.exTags(ex) + '</span>' +
        '<span class="meta">' + ui.esc(ui.exMeta(ex)) + (blk ? ' · <span class="badge-x">חסום</span>' : '') + '</span></span>' +
      '</a>' +
      '<button type="button" class="star" data-fav="' + ex.id + '" aria-pressed="' + fav + '" aria-label="מועדף: ' + ui.esc(ex.name) + '">' + ui.icon.star + '</button>' +
      '</li>';
  }

  function render() {
    stopThumbs();
    var q = $('l-q').value.trim();
    var list = WA.exercises.filter(function (ex) { return filter.match(ex, q); });
    var c = WA.data.counts();
    $('l-count').textContent = WA.exercises.length + ' תרגילים · ' + c.fav + ' מועדפים · ' + c.blocked + ' חסומים';
    $('l-shown').textContent = list.length ? 'מוצגים ' + list.length + '. לחיצה על תרגיל פותחת את הדף שלו.' : '';
    $('l-list').innerHTML = list.length ? list.map(row).join('') : '<li class="empty">לא נמצאו תרגילים. נסה לשנות את החיפוש או את הסינון.</li>';

    // הדמות נבנית רק כשהשורה מגיעה למסך, כדי ש-100 תרגילים לא יאטו את פתיחת הספרייה.
    stopThumbs = ui.thumbs($('l-list'));
  }

  WA.screens.library = { show: render, hide: function () { stopThumbs(); } };
})();
