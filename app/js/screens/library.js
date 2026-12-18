// ספרייה: חיפוש, סינון (מועדפים, מיקום, קבוצת שרירים, חסומים) ושורה לכל תרגיל עם אנימציה ממוזערת.
// האנימציות הממוזערות רצות רק כשהן על המסך (IntersectionObserver), כדי שרשימה ארוכה לא תכביד.
(function () {
  var ui = WA.ui, $ = ui.$;
  var MUSCLE_CHIPS = [
    { id: 'chest', name: 'חזה', regions: ['chest_upper', 'chest_lower'] },
    { id: 'back', name: 'גב', regions: ['lats', 'traps', 'lower_back'] },
    { id: 'shoulders', name: 'כתפיים', regions: ['delt_front', 'delt_side', 'delt_rear'] },
    { id: 'arms', name: 'ידיים', regions: ['biceps', 'triceps'] },
    { id: 'legs', name: 'רגליים', regions: ['glutes', 'quads', 'hamstrings', 'calves'] },
    { id: 'core', name: 'ליבה', regions: ['abs', 'obliques', 'lower_back'] }
  ];
  var CHIPS = [{ id: 'fav', name: 'מועדפים', star: true }, { id: 'home', name: 'בית' }, { id: 'gym', name: 'מכון' }, { id: 'gear', name: 'גומיות ומוט' }]
    .concat(MUSCLE_CHIPS, [{ id: 'blocked', name: 'חסומים' }]);
  var on = {};          // צ'יפים פעילים
  var figs = [], io = null;

  $('l-chips').innerHTML = CHIPS.map(function (c) {
    return '<button type="button" class="fchip" data-chip="' + c.id + '" aria-pressed="false">' + (c.star ? ui.icon.star : '') + c.name + '</button>';
  }).join('');
  $('l-chips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-chip]');
    if (!b) return;
    var id = b.dataset.chip;
    on[id] = !on[id];
    if (on[id] && id === 'fav') on.blocked = false;      // מועדפים וחסומים לא יחד
    if (on[id] && id === 'blocked') on.fav = false;
    render();
  });
  $('l-q').addEventListener('input', render);
  $('l-list').addEventListener('click', function (e) {
    var s = e.target.closest('[data-fav]');
    if (!s) return;
    var now = WA.data.toggleFav(s.dataset.fav);
    ui.toast(now ? 'נוסף למועדפים' : 'הוסר מהמועדפים');
  });
  WA.data.onChange(function () { if (!$('v-library').hidden) render(); });

  function matches(ex, q) {
    if (on.fav && !WA.data.isFav(ex.id)) return false;
    if (on.blocked && !WA.data.isBlocked(ex.id)) return false;
    if ((on.home || on.gym) && !ex.location.some(function (l) { return on[l]; })) return false;
    if (on.gear && !ex.gear) return false;
    var mchips = MUSCLE_CHIPS.filter(function (c) { return on[c.id]; });
    if (mchips.length) {
      var regs = ex.muscles.primary.concat(ex.muscles.secondary);
      if (!mchips.some(function (c) { return c.regions.some(function (r) { return regs.indexOf(r) >= 0; }); })) return false;
    }
    if (q) {
      var hay = [ex.name, ex.equipment].concat(
        ex.muscles.primary.concat(ex.muscles.secondary).map(function (r) { return WA.regions[r] + ' ' + WA.groupOf(r).name; })
      ).join(' ');
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  }

  function row(ex) {
    var fav = WA.data.isFav(ex.id), blk = WA.data.isBlocked(ex.id);
    var tags = ex.muscles.primary.map(function (r) { return ui.tag('primary', WA.regions[r]); }).join('') +
      ex.muscles.secondary.map(function (r) { return ui.tag('secondary', WA.regions[r]); }).join('');
    return '<li class="' + (blk ? 'blocked' : '') + '">' +
      '<a class="lib-a" href="#ex-' + ex.id + '">' +
        '<span class="thumb"><svg data-thumb="' + ex.id + '" aria-hidden="true"></svg></span>' +
        '<span class="lib-t"><b>' + ui.esc(ex.name) + '</b><span class="tags">' + tags + '</span>' +
        '<span class="meta">' + ui.esc(ui.exMeta(ex)) + (blk ? ' · <span class="badge-x">חסום</span>' : '') + '</span></span>' +
      '</a>' +
      '<button type="button" class="star" data-fav="' + ex.id + '" aria-pressed="' + fav + '" aria-label="מועדף: ' + ui.esc(ex.name) + '">' + ui.icon.star + '</button>' +
      '</li>';
  }

  function stopThumbs() {
    if (io) { io.disconnect(); io = null; }
    figs.forEach(function (f) { f.stop(); });
    figs = [];
  }

  function render() {
    stopThumbs();
    document.querySelectorAll('#l-chips [data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', !!on[b.dataset.chip]); });
    var q = $('l-q').value.trim();
    var list = WA.exercises.filter(function (ex) { return matches(ex, q); });
    var c = WA.data.counts();
    $('l-count').textContent = WA.exercises.length + ' תרגילים · ' + c.fav + ' מועדפים · ' + c.blocked + ' חסומים';
    $('l-shown').textContent = list.length ? 'מוצגים ' + list.length + '. לחיצה על תרגיל פותחת את הדף שלו.' : '';
    $('l-list').innerHTML = list.length ? list.map(row).join('') : '<li class="empty">לא נמצאו תרגילים. נסה לשנות את החיפוש או את הסינון.</li>';

    // הדמות נבנית רק כשהשורה מגיעה למסך, כדי ש-100 תרגילים לא יאטו את פתיחת הספרייה.
    function make(svg) {
      var ex = WA.byId(svg.dataset.thumb);
      var f = WA.figure(svg, ex, { autoplay: false, lite: true });
      if (!ex.poses) svg.classList.add('still');
      svg._fig = f;
      figs.push(f);
      return f;
    }
    io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var svg = en.target, f = svg._fig;
        if (en.isIntersecting && !f) f = make(svg);
        if (!f || ui.reduced || !WA.byId(svg.dataset.thumb).poses) return;
        if (en.isIntersecting) f.play(); else f.pause();
      });
    }) : null;
    document.querySelectorAll('#l-list [data-thumb]').forEach(function (svg) {
      if (io) io.observe(svg); else { var f = make(svg); if (!ui.reduced) f.play(); }
    });
  }

  WA.screens.library = { show: render, hide: stopThumbs };
})();
