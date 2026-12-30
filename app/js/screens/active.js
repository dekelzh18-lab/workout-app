// אימון פעיל: רצף של צעדים (היכון, עבודה, סט, מנוחה) שנבנה מהאימון.
// הזמן נמדד לפי שעון (endAt) ולא לפי ספירת טיקים, כך שהטיימר נשאר מדויק גם כשהמסך כבה או האפליקציה ברקע.
// המצב נשמר במכשיר בכל שינוי, וכך אפשר להמשיך אימון אחרי רענון או סגירה.
(function () {
  var ui = WA.ui, $ = ui.$, B = WA.builder;
  var FAST = /[?&]fast\b/.test(location.search) ? 10 : 1;   // לבדיקות בלבד: ?fast מריץ את הטיימרים פי 10
  var READY = 10;
  var s = null, timer = 0, fig = null, figId = null, wake = null;

  // ---------- בניית הצעדים ----------
  function buildSteps(plan) {
    var out = [], n = plan.items.length;
    if (!n) return out;
    if (plan.mode === 'timer') {
      var blocks = [];
      for (var b = 0; b < plan.blocks; b++) {
        var idx = [];
        plan.items.forEach(function (it, i) { if (it.block === b) idx.push(i); });
        if (idx.length) blocks.push(idx);
      }
      out.push({ t: 'ready', i: blocks[0][0], r: 1, b: 0, dur: READY });
      blocks.forEach(function (idx, bi) {
        for (var r = 1; r <= plan.rounds; r++) {
          idx.forEach(function (i, k) {
            out.push({ t: 'work', i: i, r: r, b: bi, k: k, of: idx.length, dur: plan.work });
            if (k < idx.length - 1) out.push({ t: 'rest', i: idx[k + 1], r: r, b: bi, dur: plan.rest });
          });
          if (r < plan.rounds) out.push({ t: 'rest', kind: 'round', i: idx[0], r: r + 1, b: bi, dur: plan.roundRest });
        }
        if (bi < blocks.length - 1) out.push({ t: 'rest', kind: 'block', i: blocks[bi + 1][0], r: 1, b: bi + 1, dur: plan.roundRest });
      });
    } else {
      out.push({ t: 'ready', i: 0, n: 1, dur: READY });
      plan.items.forEach(function (it, i) {
        for (var n2 = 1; n2 <= plan.sets; n2++) {
          out.push({ t: 'set', i: i, n: n2 });
          var last = i === plan.items.length - 1 && n2 === plan.sets;
          if (!last) out.push({ t: 'rest', kind: n2 < plan.sets ? 'set' : 'ex', i: n2 < plan.sets ? i : i + 1, n: n2 < plan.sets ? n2 + 1 : 1, dur: plan.setRest });
        }
      });
    }
    return out;
  }

  function now() { return Date.now(); }
  function step() { return s.steps[s.pos]; }
  function entry(i) { var r = s.rec[i]; return r[r.length - 1]; }
  // המשקל שממלאים מראש: הקודם, מותאם לפי הדירוג הקודם. null כשאין משקל שמור.
  function suggested(id) {
    var kg = s.weights[id];
    return kg == null ? null : B.nextWeight(WA.byId(id), kg, s.feel && s.feel[id]);
  }
  function persist() { WA.workouts.active.set(s); }

  // ---------- התקדמות ----------
  function enter(pos, base) {
    s.pos = pos;
    var st = step();
    if (!st) return finish();
    s.left = st.dur || 0;
    s.endAt = st.dur ? base + st.dur * 1000 / FAST : 0;
    persist();
  }

  // משלים צעדים שהזמן שלהם עבר (גם כמה ברצף, אם האפליקציה הייתה ברקע).
  function tick() {
    if (!s || s.paused || s.result) return;
    var moved = false;
    while (s && !s.result && step() && step().dur && s.endAt <= now()) {
      var st = step(), base = s.endAt;
      if (st.t === 'work') entry(st.i).done++;
      enter(s.pos + 1, base);
      moved = true;
    }
    if (!s || s.result) return;
    if (moved) { WA.cue.transition(); render(); }
    else if (step().dur) {
      s.left = (s.endAt - now()) * FAST / 1000;
      $('a-clock').textContent = ui.clock(s.left);
    }
  }

  function next() { enter(s.pos + 1, now()); if (!s.result) render(); }

  function skip() {
    var st = step();
    if (st.t === 'work') {
      entry(st.i).skipped++;
      var nx = s.steps[s.pos + 1];
      enter(s.pos + (nx && nx.t === 'rest' && !nx.kind ? 2 : 1), now());   // מדלג גם על המנוחה הקצרה שאחריו
    } else if (st.t === 'set') {
      var e = entry(st.i), p = s.pos;
      while (p < s.steps.length && s.steps[p].i === st.i && s.steps[p].t !== 'ready') {
        if (s.steps[p].t === 'set') e.skipped++;
        p++;
      }
      while (p < s.steps.length && s.steps[p].t === 'rest') p++;   // ישר לתרגיל הבא
      enter(p, now());
    } else {
      enter(s.pos + 1, now());
    }
    if (!s.result) render();
  }

  function setPaused(p) {
    if (p === s.paused) return;
    if (p) { tick(); s.paused = true; s.pauseAt = now(); }
    else {
      s.paused = false;
      s.pausedMs += now() - s.pauseAt;
      if (step().dur) s.endAt = now() + s.left * 1000 / FAST;
    }
    persist();
    render();
  }

  // ---------- סיום ----------
  function finish() {
    var plan = s.plan, ex = [];
    plan.items.forEach(function (it, i) {
      s.rec[i].forEach(function (e) {
        if (!e.done && !e.skipped) return;
        var r = { id: e.id, done: e.done, planned: plan.mode === 'timer' ? plan.rounds : plan.sets, block: it.block };
        if (!e.done) r.skipped = true;
        if (e.kg != null && e.kg !== '' && e.done) r.kg = +e.kg;
        ex.push(r);
      });
    });
    var end = s.paused ? s.pauseAt : now();
    s.result = {
      id: 'w' + s.start, start: s.start, end: end,
      minutes: Math.max(1, Math.round((end - s.start - s.pausedMs) / 60000)),
      loc: plan.loc, len: plan.len, mode: plan.mode, targets: plan.targets,
      rounds: plan.rounds, sets: plan.sets, work: plan.work, rest: plan.rest, exercises: ex, rating: null
    };
    stopTimer();
    persist();
    if (!$('v-active').hidden) { WA.cue.transition(); location.hash = '#done'; }
  }

  // ---------- תצוגה ----------
  function setFigure(ex) {
    if (figId === ex.id) return;
    if (fig) fig.stop();
    figId = ex.id;
    fig = ui.figure($('a-svg'), ex, { autoplay: !ui.reduced && !!ex.poses });
    $('a-soon').hidden = !!(ex.poses || ex.media);
  }

  function nextName(from) {
    for (var p = from + 1; p < s.steps.length; p++) {
      var t = s.steps[p];
      if (t.t === 'work' || t.t === 'set') return { st: t, ex: WA.byId(s.plan.items[t.i].id) };
    }
    return null;
  }

  function render() {
    if (!s || s.result) return;
    var plan = s.plan, st = step(), ex = WA.byId(plan.items[st.i].id), timerMode = plan.mode === 'timer';
    var works = s.steps.filter(function (t) { return t.t === 'work' || t.t === 'set'; }).length;
    var doneW = s.steps.slice(0, s.pos).filter(function (t) { return t.t === 'work' || t.t === 'set'; }).length;
    $('a-bar').style.width = Math.round(doneW / works * 100) + '%';
    $('a-prog').setAttribute('aria-valuenow', doneW);
    $('a-prog').setAttribute('aria-valuemax', works);
    if (timerMode) {
      $('a-round').textContent = (plan.blocks > 1 ? 'בלוק ' + (st.b + 1) + ' · ' : '') + 'סבב ' + st.r + ' מתוך ' + plan.rounds;
      var idx = plan.items.map(function (it, i) { return i; }).filter(function (i) { return plan.items[i].block === plan.items[st.i].block; });
      $('a-exn').textContent = 'תרגיל ' + (idx.indexOf(st.i) + 1) + ' מתוך ' + idx.length;
    } else {
      $('a-round').textContent = 'תרגיל ' + (st.i + 1) + ' מתוך ' + plan.items.length;
      $('a-exn').textContent = plan.sets + ' סטים × ' + (ex.unit ? ui.amount(plan, ex) : plan.reps) + ' · מנוחה ' + ui.secs(plan.setRest);
    }

    setFigure(ex);
    if (fig && ex.poses && !ui.reduced) { if (s.paused) fig.pause(); else fig.play(); }

    var label = { ready: 'היכון', work: 'עבודה', set: 'סט ' + st.n + ' מתוך ' + plan.sets, rest: 'מנוחה' }[st.t];
    if (st.t === 'rest' && st.kind === 'round') label = 'מנוחה לפני סבב ' + st.r;
    if (st.t === 'rest' && st.kind === 'block') label = 'מנוחה לפני בלוק ' + (st.b + 1);
    if (st.t === 'rest' && st.kind === 'set') label = 'מנוחה לפני סט ' + st.n;
    if (st.t === 'rest' && st.kind === 'ex') label = 'מנוחה לפני התרגיל הבא';
    if (s.paused) label = 'עצור · ' + label;
    $('a-state').textContent = label;
    $('a-state').className = 'a-state ' + (s.paused ? 'paused' : st.t);
    var upcoming = (st.t === 'rest' && st.kind !== 'set') || st.t === 'ready';
    $('a-name').textContent = (upcoming ? 'הבא: ' : '') + ex.name;
    $('a-clock').hidden = !st.dur;
    $('a-reps').hidden = st.t !== 'set';
    $('a-reps').textContent = ui.amount(plan, ex);
    if (st.dur && !s.paused) s.left = (s.endAt - now()) * FAST / 1000;
    if (st.dur) $('a-clock').textContent = ui.clock(s.left);
    $('a-cue').textContent = ex.cues.join(' · ');

    // משקל (מכון, מצב סטים)
    $('a-kgrow').hidden = timerMode;
    if (!timerMode) {
      var e = entry(st.i), last = s.weights[ex.id];
      $('a-kg').value = e.kg != null ? e.kg : '';
      var sug = suggested(ex.id), felt = s.feel && s.feel[ex.id];
      $('a-kglast').textContent = last == null ? 'עוד אין משקל שמור'
        : 'פעם קודמת: ' + last + ' ק״ג' + (sug !== last ? ', היה ' + ui.RATE[felt] + '. מוצע: ' + sug : '');
    }

    var nx = nextName(s.pos);
    $('a-next').hidden = !nx || st.t !== 'work' && st.t !== 'set';
    if (nx) $('a-next-n').textContent = nx.st.i === st.i ? 'סט ' + nx.st.n + ' של אותו תרגיל' : nx.ex.name;

    var main = $('a-main');
    main.hidden = st.t === 'work';
    main.textContent = st.t === 'set' ? 'סיימתי סט ' + st.n : st.t === 'ready' ? 'התחל עכשיו' : 'דלג על המנוחה';
    main.className = st.t === 'set' ? 'cta' : 'btn ghost wide';
    $('a-adj').hidden = st.t !== 'rest';
    $('a-pause').innerHTML = s.paused
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l12 8-12 8z" fill="currentColor"/></svg>המשך'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>עצור';
    $('a-skip').disabled = st.t === 'ready';
  }

  $('a-main').addEventListener('click', function () {
    var st = step();
    if (st.t === 'set') entry(st.i).done++;
    if (s.paused) { s.paused = false; s.pausedMs += now() - s.pauseAt; }
    next();
    if (s && !s.result) WA.cue.beep(1);
  });
  $('a-pause').addEventListener('click', function () { setPaused(!s.paused); });
  $('a-skip').addEventListener('click', skip);
  $('a-swap').addEventListener('click', function () {
    s.resumeAfterPick = !s.paused;
    setPaused(true);
    WA.flow.pick = { mode: 'swap', index: step().i, from: 'active' };
    location.hash = '#pick';
  });
  $('a-end').addEventListener('click', function () {
    var any = s.rec.some(function (r) { return r.some(function (e) { return e.done; }); });
    if (any) {
      if (confirm('לסיים את האימון עכשיו? מה שעשית יישמר.')) finish();
    } else if (confirm('עוד לא סיימת אף תרגיל. לצאת בלי לשמור?')) {
      WA.session.clear();
      location.hash = '#home';
    }
  });
  document.querySelectorAll('[data-adj]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = +b.dataset.adj;
      s.left = Math.max(1, s.left + d);
      s.endAt = now() + s.left * 1000 / FAST;
      if (s.paused) s.endAt = 0;
      persist();
      $('a-clock').textContent = ui.clock(s.left);
    });
  });
  $('a-kg').addEventListener('input', function (e) {
    var v = e.target.value.replace(',', '.');
    entry(step().i).kg = v === '' || isNaN(+v) ? null : +v;
    persist();
  });

  // ---------- מסך דלוק ----------
  function lock() {
    if (!('wakeLock' in navigator) || wake || document.visibilityState !== 'visible') return;
    navigator.wakeLock.request('screen').then(function (w) {
      wake = w;
      w.addEventListener('release', function () { wake = null; });
    }).catch(function () {});
  }
  function unlock() { if (wake) { wake.release().catch(function () {}); wake = null; } }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && !$('v-active').hidden) { lock(); tick(); }
  });

  function stopTimer() { clearInterval(timer); timer = 0; }

  WA.session = {
    start: function (plan) {
      s = {
        plan: JSON.parse(JSON.stringify(plan)), steps: buildSteps(plan), pos: 0, left: 0, endAt: 0,
        paused: false, pausedMs: 0, start: now(), weights: {}, feel: {},
        rec: plan.items.map(function (it) { return [{ id: it.id, done: 0, skipped: 0, kg: null }]; })
      };
      enter(0, now());
      if (plan.mode === 'sets') {
        var mine = s;
        Promise.all([WA.workouts.weights(), WA.workouts.feel()]).then(function (v) {
          if (s !== mine) return;
          s.weights = Object.assign({}, v[0]);
          s.feel = Object.assign({}, v[1]);
          s.rec.forEach(function (r) { r.forEach(function (e) { if (e.kg == null) e.kg = suggested(e.id); }); });
          persist();
          if (!$('v-active').hidden) render();
        });
      }
    },
    get: function () { if (!s) s = WA.workouts.active.get(); return s; },
    plan: function () { return WA.session.get() && s.plan; },
    swap: function (id) {
      var i = WA.flow.pick.index;
      s.plan.items[i].id = id;
      s.rec[i].push({ id: id, done: 0, skipped: 0, kg: suggested(id) });
      persist();
    },
    result: function () { return WA.session.get() && s.result; },
    clear: function () { stopTimer(); s = null; WA.workouts.active.clear(); }
  };

  WA.screens.active = {
    show: function () {
      if (!WA.session.get()) { location.replace('#home'); return; }
      if (s.result) { location.replace('#done'); return; }
      if (s.resumeAfterPick) { s.resumeAfterPick = false; setPaused(false); }
      figId = null;
      tick();
      if (s.result) return;
      render();
      stopTimer();
      timer = setInterval(tick, 200);
      lock();
    },
    hide: function () {
      stopTimer();
      unlock();
      if (fig) { fig.stop(); fig = null; figId = null; }
    }
  };
})();
