// הגדרת אימון: מיקום, אורך, ציוד בבית ושרירי יעד (עם הצעה לפי מה שלא עבד לאחרונה).
// כאן גם WA.flow: האימון שנבנה, ששאר מסכי המסלול (תצוגה מקדימה, בחירה, אימון פעיל) עובדים עליו.
(function () {
  var ui = WA.ui, $ = ui.$, B = WA.builder;
  var KEY = 'wa-plan';
  var st = { loc: 'home', len: 'medium', gear: { band: false, bar: false }, targets: [] };
  var days = {}, history = [], sugg = null, touched = false;   // touched: המשתמש כבר שינה את הבחירה

  // האימון שבתכנון נשמר במכשיר, כדי שרענון בתצוגה המקדימה לא יאבד אותו.
  WA.flow = {
    plan: null, opts: null, pick: null,
    save: function () { try { sessionStorage.setItem(KEY, JSON.stringify({ plan: WA.flow.plan, opts: WA.flow.opts })); } catch (e) {} },
    load: function () {
      if (WA.flow.plan) return true;
      try {
        var v = JSON.parse(sessionStorage.getItem(KEY));
        if (v && v.plan) { WA.flow.plan = v.plan; WA.flow.opts = v.opts; return true; }
      } catch (e) {}
      return false;
    },
    // ההגדרות שהמנוע צריך, מתוך ההגדרה והנתונים של המשתמש.
    options: function (s) {
      var last = history.filter(function (w) { return w.loc === s.loc; })[0];
      return {
        loc: s.loc, len: s.len, targets: s.targets.slice(), gear: s.gear,
        levels: WA.data.levels(), fav: WA.data.fav(), blocked: WA.data.blocked(),
        last: last ? last.exercises.map(function (e) { return e.id; }) : []
      };
    },
    build: function (opts) {
      opts.seed = Date.now();
      WA.flow.opts = opts;
      WA.flow.plan = B.build(opts);
      WA.flow.save();
    }
  };

  function daysText(d) {
    if (d == null) return 'עוד לא עבד';
    if (d === 0) return 'היום';
    if (d === 1) return 'אתמול';
    return 'לפני ' + d + ' ימים';
  }
  function heat(d) { return d == null || d >= 10 ? 'h3' : d >= 5 ? 'h2' : 'h1'; }

  function seg(group, attr, val) {
    $(group).querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === val); });
  }

  function render() {
    seg('su-loc', 'data-loc', st.loc);
    seg('su-len', 'data-len', st.len);
    $('su-gear').hidden = st.loc !== 'home';
    $('su-band').checked = !!st.gear.band;
    $('su-bar').checked = !!st.gear.bar;

    $('su-sugg').hidden = !sugg;
    if (sugg) {
      $('su-sugg-t').textContent = 'ההצעה: ' + B.label(sugg.targets, true);
      $('su-sugg-w').textContent = sugg.why;
      $('su-sugg-use').hidden = sugg.targets.slice().sort().join(',') === st.targets.slice().sort().join(',');
    }
    var quick = B.TEMPLATES.map(function (t) { return { name: t.name, targets: t.targets }; });
    WA.data.recent().forEach(function (r) {
      var name = B.label(r);
      if (!quick.some(function (q) { return q.name === name; })) quick.push({ name: name, targets: r, recent: true });
    });
    $('su-quick').innerHTML = quick.map(function (q) {
      var on = q.targets.slice().sort().join(',') === st.targets.slice().sort().join(',');
      return '<button type="button" class="fchip" data-set="' + q.targets.join(',') + '" aria-pressed="' + on + '">' +
        (q.recent ? '<span class="muted sm">אחרון:</span> ' : '') + ui.esc(q.name) + '</button>';
    }).join('');

    $('su-cats').innerHTML = B.CATS.map(function (c) {
      var ts = B.TARGETS.filter(function (t) { return t.cat === c.id; });
      var n = ts.filter(function (t) { return st.targets.indexOf(t.id) >= 0; }).length;
      return '<div class="mcat"><div class="spread"><h3 class="h3">' + c.name +
        ' <span class="muted sm">' + n + ' מתוך ' + ts.length + '</span></h3>' +
        '<button type="button" class="linkbtn" data-cat="' + c.id + '">' + (n === ts.length ? 'נקה' : 'בחר הכל') + '</button></div>' +
        '<div class="grid2">' + ts.map(function (t) {
          return '<button type="button" class="mchip" data-m="' + t.id + '" aria-pressed="' + (st.targets.indexOf(t.id) >= 0) + '">' +
            '<b>' + t.name + '</b><small><i class="' + heat(days[t.id]) + '"></i>' + daysText(days[t.id]) + '</small></button>';
        }).join('') + '</div></div>';
    }).join('');
    var n = st.targets.length;
    $('su-sum').textContent = n ? 'נבחרו ' + n : 'לא נבחר שריר';
    $('su-go').disabled = !n;
  }

  $('su-loc').addEventListener('click', function (e) {
    var b = e.target.closest('[data-loc]'); if (b) { st.loc = b.dataset.loc; render(); }
  });
  $('su-len').addEventListener('click', function (e) {
    var b = e.target.closest('[data-len]'); if (b) { st.len = b.dataset.len; render(); }
  });
  $('su-band').addEventListener('change', function (e) { st.gear.band = e.target.checked; });
  $('su-bar').addEventListener('change', function (e) { st.gear.bar = e.target.checked; });
  $('su-sugg-use').addEventListener('click', function () { st.targets = sugg.targets.slice(); render(); });
  $('su-quick').addEventListener('click', function (e) {
    var b = e.target.closest('[data-set]'); if (b) { touched = true; st.targets = b.dataset.set.split(','); render(); }
  });
  $('su-cats').addEventListener('click', function (e) {
    var m = e.target.closest('[data-m]'), c = e.target.closest('[data-cat]');
    if (m || c) touched = true;
    if (m) {
      var i = st.targets.indexOf(m.dataset.m);
      if (i >= 0) st.targets.splice(i, 1); else st.targets.push(m.dataset.m);
      render();
    } else if (c) {
      var ids = B.TARGETS.filter(function (t) { return t.cat === c.dataset.cat; }).map(function (t) { return t.id; });
      var all = ids.every(function (id) { return st.targets.indexOf(id) >= 0; });
      st.targets = st.targets.filter(function (id) { return ids.indexOf(id) < 0; });
      if (!all) st.targets = st.targets.concat(ids);
      render();
    }
  });
  // מפת הגוף: כמה זמן עבר מאז שכל אזור עבד. נבנית רק כשפותחים את החלק.
  var stopMap = function () {};
  function drawMap() {
    stopMap();
    if (!$('su-map-d').open) return;
    var d = WA.workouts.regionDays(history), scores = {};
    Object.keys(WA.regions).filter(B.targetOfRegion).forEach(function (r) {
      var v = d[r];
      scores[r] = v == null || v >= 10 ? 3 : v >= 6 ? 2 : v >= 3 ? 1 : 0;
    });
    stopMap = WA.bodymap($('su-map'), scores, 'stale');
  }
  $('su-map-d').addEventListener('toggle', drawMap);

  $('su-go').addEventListener('click', function () {
    if (!st.targets.length) return;
    WA.data.saveSetup(st);
    WA.flow.build(WA.flow.options(st));
    location.hash = '#preview';
  });

  function show() {
    var saved = WA.data.setup();
    st.loc = saved.loc || 'home';
    st.len = saved.len || 'medium';
    st.gear = WA.data.gear();
    sugg = null; days = {}; touched = false;
    st.targets = B.TEMPLATES[0].targets.slice();
    render();
    WA.workouts.recent(3).then(function (list) {
      history = list;
      days = WA.workouts.daysSince(list);
      sugg = B.suggest(days);
      if (!touched) st.targets = sugg.targets.slice();
      if (!$('v-setup').hidden) { render(); drawMap(); }
    });
  }

  WA.screens.setup = { show: show, hide: function () { stopMap(); } };
})();
