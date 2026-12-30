// תצוגה מקדימה של האימון שנבנה (החלפה, מועדף, חסימה, הוספה, צור מחדש, התחל),
// ומסך הבחירה מהספרייה שמשמש להחלפה ולהוספה, גם באמצע אימון.
(function () {
  var ui = WA.ui, $ = ui.$, B = WA.builder;
  var stopThumbs = function () {}, stopPick = function () {};

  function dose(plan, ex) {
    return plan.mode === 'timer' ? ui.secs(plan.work) + ' × ' + plan.rounds : plan.sets + ' × ' + (ex.unit ? ui.amount(plan, ex) : plan.reps);
  }

  function row(it, i, plan) {
    var ex = WA.byId(it.id), fav = WA.data.isFav(ex.id);
    return '<li><a class="lib-a" href="#ex-' + ex.id + '">' +
      ui.thumb(ex) +
      '<span class="lib-t"><b>' + ui.esc(ex.name) + '</b><span class="tags">' + ui.exTags(ex, true) + '</span>' +
      '<span class="meta">' + dose(plan, ex) + ' · ' + ui.esc(ex.equipment) + '</span></span></a>' +
      '<span class="pv-act">' +
        '<button type="button" class="sbtn" data-swap="' + i + '">החלף</button>' +
        '<span class="row-gap">' +
          '<button type="button" class="star" data-fav="' + ex.id + '" aria-pressed="' + fav + '" aria-label="מועדף: ' + ui.esc(ex.name) + '">' + ui.icon.star + '</button>' +
          '<button type="button" class="blockbtn" data-block="' + i + '" aria-label="חסום והחלף: ' + ui.esc(ex.name) + '">' + ui.icon.block + '</button>' +
        '</span></span></li>';
  }

  function render() {
    stopThumbs();
    var plan = WA.flow.plan;
    plan.minutes = B.estimate(plan);
    $('pv-sub').textContent = ui.LOC[plan.loc] + ' · ' + B.LEN[plan.len].name + ' · ' + B.label(plan.targets);
    $('pv-min').textContent = '~' + plan.minutes;
    var n = plan.items.length;
    $('pv-shape').textContent = plan.mode === 'timer'
      ? n + ' תרגילים · ' + (plan.blocks > 1 ? plan.blocks + ' בלוקים · ' : '') + plan.rounds + ' סבבים'
      : n + ' תרגילים · ' + plan.sets + ' סטים לכל תרגיל';
    $('pv-rule').textContent = plan.mode === 'timer'
      ? ui.secs(plan.work) + ' עבודה · ' + ui.secs(plan.rest) + ' מנוחה · דקה בין סבבים'
      : plan.reps + ' חזרות · ' + ui.secs(plan.setRest) + ' מנוחה בין סטים';
    $('pv-cover').innerHTML = ui.targetTags(plan.items.map(function (it) { return it.id; })
      .filter(function (id) { return WA.trains(WA.byId(id)); }));   // מתיחה לא נחשבת לכיסוי של השריר

    var html = '';
    if (!n) html = '<p class="empty">לא נמצאו תרגילים שמתאימים לבחירה הזו. נסה לבחור עוד שרירים או לסמן ציוד.</p>';
    for (var b = 0; b < plan.blocks; b++) {
      var items = [];
      plan.items.forEach(function (it, i) { if (it.block === b) items.push(row(it, i, plan)); });
      if (!items.length) continue;
      if (plan.blocks > 1) {
        var ids = plan.items.filter(function (it) { return it.block === b; }).map(function (it) { return it.id; });
        html += '<h2 class="h3 pv-block">בלוק ' + (b + 1) + ' <span class="muted sm">' + plan.rounds + ' סבבים</span></h2>';
        html += '<div class="tags">' + ui.targetTags(ids, plan.targets) + '</div>';
      }
      html += '<ul class="lib">' + items.join('') + '</ul>';
    }
    $('pv-list').innerHTML = html;
    $('pv-start').disabled = !n;
    stopThumbs = ui.thumbs($('pv-list'));
  }

  $('pv-list').addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-swap]'))) {
      WA.flow.pick = { mode: 'swap', index: +t.dataset.swap, from: 'preview' };
      location.hash = '#pick';
    } else if ((t = e.target.closest('[data-fav]'))) {
      var now = WA.data.toggleFav(t.dataset.fav);
      t.setAttribute('aria-pressed', now);
      ui.toast(now ? 'נוסף למועדפים' : 'הוסר מהמועדפים');
    } else if ((t = e.target.closest('[data-block]'))) {
      var plan = WA.flow.plan, i = +t.dataset.block, ex = WA.byId(plan.items[i].id);
      if (!confirm('לחסום את "' + ex.name + '"? הוא לא ייבחר יותר לאימונים, ואפשר לבטל בספרייה.')) return;
      WA.data.toggleBlocked(ex.id);
      var opts = Object.assign({}, WA.flow.opts, { blocked: WA.data.blocked(), fav: WA.data.fav() });
      var c = B.swapCandidates(plan, ex.id, opts)[0];
      if (c) plan.items[i].id = c.id; else plan.items.splice(i, 1);
      WA.flow.save();
      render();
      ui.toast(c ? 'נחסם, ובמקומו: ' + c.name : 'נחסם והוסר מהאימון');
    }
  });
  $('pv-add').addEventListener('click', function () {
    WA.flow.pick = { mode: 'add', from: 'preview' };
    location.hash = '#pick';
  });
  $('pv-again').addEventListener('click', function () {
    var o = WA.flow.opts;
    o.fav = WA.data.fav(); o.blocked = WA.data.blocked(); o.levels = WA.data.levels();
    WA.flow.build(o);
    render();
    ui.toast('נבנה אימון חדש');
  });
  $('pv-start').addEventListener('click', function () {
    WA.cue.unlock();      // באייפון אפשר להפעיל צליל רק אחרי לחיצה
    WA.session.start(WA.flow.plan);
    location.hash = '#active';
  });

  function show() {
    if (!WA.flow.load()) { location.replace('#setup'); return; }
    render();
  }

  // ---------- בחירה מהספרייה ----------
  var filter = WA.filter($('pk-filter'), { onChange: renderPick });

  function pickRow(ex) {
    return '<li><span class="lib-a">' +
      ui.thumb(ex) +
      '<span class="lib-t"><b>' + ui.esc(ex.name) + '</b><span class="tags">' + ui.exTags(ex) + '</span>' +
      '<span class="meta">' + ui.esc(ui.exMeta(ex)) + '</span></span></span>' +
      '<button type="button" class="btn sm-btn" data-pick="' + ex.id + '">בחר</button></li>';
  }

  function pickCtx() {
    var p = WA.flow.pick, plan = p.from === 'active' ? WA.session.plan() : WA.flow.plan;
    return { p: p, plan: plan, opts: Object.assign({}, WA.flow.opts || {}, { loc: plan.loc, gear: plan.gear, fav: WA.data.fav(), blocked: WA.data.blocked() }) };
  }

  function renderPick() {
    stopPick();
    var c = pickCtx(), plan = c.plan, top;
    var inPlan = plan.items.map(function (it) { return it.id; });
    if (c.p.mode === 'swap') {
      var cur = WA.byId(plan.items[c.p.index].id);
      $('pk-title').textContent = 'החלפת תרגיל';
      $('pk-sub').textContent = 'במקום: ' + cur.name;
      $('pk-top-h').textContent = 'הכי מתאימים להחלפה';
      top = B.swapCandidates(plan, cur.id, c.opts).slice(0, 5);
    } else {
      $('pk-title').textContent = 'הוספת תרגיל';
      $('pk-sub').textContent = 'התרגיל יתווסף לסוף האימון';
      $('pk-top-h').textContent = 'מתאימים לאימון הזה';
      top = WA.exercises.filter(function (ex) {
        var gearOk = plan.loc !== 'home' || !ex.gear || ex.gear.every(function (g) { return plan.gear[g]; });
        return !WA.isManual(ex) && gearOk && ex.location.indexOf(plan.loc) >= 0 && inPlan.indexOf(ex.id) < 0 && !WA.data.isBlocked(ex.id);
      }).map(function (ex) {
        var w = B.weights(ex), s = 0;
        plan.targets.forEach(function (t) { s += w[t] || 0; });
        return { ex: ex, s: s };
      }).sort(function (a, b) { return b.s - a.s; }).slice(0, 5).map(function (x) { return x.ex; });
    }
    var q = $('pk-q').value.trim();
    // כל עוד לא חיפשו ולא שינו את הסינון ההתחלתי, ההמלצות מופיעות למעלה בנפרד.
    var results = !!q || filter.changed();
    var topIds = results ? [] : top.map(function (ex) { return ex.id; });
    var rest = WA.exercises.filter(function (ex) {
      return inPlan.indexOf(ex.id) < 0 && topIds.indexOf(ex.id) < 0 && filter.match(ex, q);
    });
    $('pk-top-sec').hidden = results || !top.length;
    $('pk-top').innerHTML = top.map(pickRow).join('');
    $('pk-rest-h').textContent = results ? 'תוצאות (' + rest.length + ')' : 'עוד תרגילים לפי הסינון';
    var restList = rest.length ? ui.list($('pk-rest'), rest, pickRow) : null;
    if (!restList) $('pk-rest').innerHTML = '<li class="empty">לא נמצאו תרגילים. נסה לשנות את החיפוש או את הסינון.</li>';
    $('pk-note').textContent = plan.loc === 'home' && !(plan.gear.band && plan.gear.bar)
      ? 'מוצגים גם תרגילים עם ציוד שלא סימנת, אם תרצה לבחור אותם בכל זאת.' : '';
    var stopTop = ui.thumbs($('pk-top'));
    stopPick = function () { stopTop(); if (restList) restList.stop(); };
  }

  function back() {
    var p = WA.flow.pick;
    location.hash = p && p.from === 'active' ? '#active' : '#preview';
  }

  $('pk-q').addEventListener('input', renderPick);
  $('pk-back').addEventListener('click', back);
  $('v-pick').addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]');
    if (!b) return;
    var c = pickCtx(), id = b.dataset.pick;
    if (c.p.from === 'active') {
      WA.session.swap(id);
    } else if (c.p.mode === 'swap') {
      c.plan.items[c.p.index].id = id;
    } else {
      c.plan.items.push({ id: id, block: c.plan.blocks - 1 });
    }
    WA.flow.save();
    ui.toast((c.p.mode === 'swap' ? 'הוחלף ל: ' : 'נוסף: ') + WA.byId(id).name);
    back();
  });

  WA.screens.preview = { show: show, hide: function () { stopThumbs(); } };
  WA.screens.pick = {
    show: function () {
      var ok = WA.flow.pick && (WA.flow.pick.from === 'active' ? WA.session.plan() : WA.flow.load());
      if (!ok) { location.replace('#setup'); return; }
      $('pk-q').value = '';
      var c = pickCtx();
      filter.set([c.plan.loc].concat(c.p.mode === 'swap' ? WA.filter.muscleChips(WA.byId(c.plan.items[c.p.index].id)) : []));
      renderPick();
    },
    hide: function () { stopPick(); }
  };
})();
