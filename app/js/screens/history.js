// היסטוריה: מפת גוף של 30 יום, החודש לעומת החודש הקודם באותה תקופה, ורשימת האימונים לפי חודש.
(function () {
  var ui = WA.ui, $ = ui.$;
  var MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  var stopMap = function () {};

  function dm(d) { return d.getDate() + '.' + (d.getMonth() + 1); }

  // "+1" / "-27" / "0", עם כיוון קבוע משמאל לימין
  function delta(a, b) {
    var d = a - b;
    return '<span class="delta ' + (d > 0 ? 'up' : d < 0 ? 'down' : '') + '"><bdi dir="ltr">' + (d > 0 ? '+' : '') + d + '</bdi></span>';
  }

  function render(list) {
    stopMap();
    var now = new Date(), from = now.getTime() - 30 * 864e5;
    var last30 = list.filter(function (w) { return w.start >= from; });
    $('hi-sub').textContent = last30.length + (last30.length === 1 ? ' אימון' : ' אימונים') + ' ב-30 הימים האחרונים';
    $('hi-empty').hidden = !!list.length;
    $('hi-full').hidden = !list.length;
    if (!list.length) return;

    // מפת 30 יום: 3 ומעלה, פעמיים, פעם אחת
    var counts = WA.workouts.regionCounts(list, from), scores = {};
    Object.keys(counts).forEach(function (r) { scores[r] = Math.min(3, counts[r]); });
    $('hi-range').textContent = '\u2066' + dm(new Date(from)) + '–' + dm(now) + '\u2069';
    stopMap = WA.bodymap($('hi-map'), scores, 'freq');
    var regions = Object.keys(WA.regions).filter(WA.builder.targetOfRegion);
    var min = Math.min.apply(null, regions.map(function (r) { return counts[r] || 0; }));
    var least = regions.filter(function (r) { return (counts[r] || 0) === min; }).map(function (r) { return WA.regions[r]; });
    $('hi-least').innerHTML = 'הכי פחות: <b>' + ui.esc(least.slice(0, 4).join(', ') + (least.length > 4 ? ' ועוד ' + (least.length - 4) : '')) + '</b> (' +
      (min === 0 ? 'לא עבדו' : min === 1 ? 'פעם אחת' : min + ' פעמים') + ')';

    // החודש לעומת החודש הקודם באותה תקופה
    var c = WA.workouts.monthCompare(list, now);
    $('hi-month').textContent = MONTHS[now.getMonth()] + ' עד עכשיו';
    $('hi-vs').textContent = 'לעומת ' + MONTHS[c.prevMonth] + ' באותה תקופה';
    $('hi-stats').innerHTML =
      '<div><b>' + c.cur.n + '</b><span>אימונים</span>' + delta(c.cur.n, c.prev.n) + '</div>' +
      '<div><b>' + c.cur.min + '</b><span>דקות</span>' + delta(c.cur.min, c.prev.min) + '</div>' +
      '<div><b>' + c.cur.home + ' / ' + c.cur.gym + '</b><span>בית / מכון</span><span class="delta">בית ' + delta(c.cur.home, c.prev.home) + ' מכון ' + delta(c.cur.gym, c.prev.gym) + '</span></div>';

    // רשימה לפי חודש
    var html = '', curKey = '';
    list.forEach(function (w) {
      var d = new Date(w.start), key = d.getFullYear() + '-' + d.getMonth();
      if (key !== curKey) {
        curKey = key;
        html += '<h2 class="h3 wmonth">' + MONTHS[d.getMonth()] + (d.getFullYear() !== now.getFullYear() ? ' ' + d.getFullYear() : '') + '</h2>';
      }
      html += ui.wRow(w, 'muscles');
    });
    $('hi-list').innerHTML = html;
  }

  function show() {
    WA.workouts.recent(12).then(function (list) { if (!$('v-history').hidden) render(list); });
  }

  WA.workouts.onChange(function () { if (!$('v-history').hidden) show(); });
  WA.screens.history = { show: show, hide: function () { stopMap(); } };
})();
