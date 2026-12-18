// נתוני המשתמש מעל WA.store: מועדפים, חסומים, בחירות אחרונות (prefs) ורמת קושי לכל קבוצה (levels).
// כל שינוי נשמר מיד (עותק מקומי) ומסתנכרן לענן. שינוי ממכשיר אחר מגיע דרך watch.
window.WA = window.WA || {};

(function () {
  var START = 3, MAX = 5;   // רמת ההתחלה מתאימה למתאמן בינוני (SPEC, "התאמת קושי")
  var GROUPS = [
    { id: 'upper', name: 'פלג גוף עליון' },
    { id: 'lower', name: 'פלג גוף תחתון' },
    { id: 'core', name: 'ליבה' }
  ];
  // recent: 3 בחירות השרירים האחרונות. gear: ציוד בבית. setup: המיקום והאורך האחרונים.
  function emptyPrefs() { return { fav: [], blocked: [], recent: [], gear: { band: false, bar: false }, setup: {} }; }
  function startLevels() { return { upper: START, lower: START, core: START }; }

  var prefs = emptyPrefs(), levels = startLevels();
  var cbs = [], unwatch = [];

  function notify() { cbs.forEach(function (cb) { cb(); }); }
  function save(key, val) { WA.store.set(key, val).catch(function () {}); }
  function clean(p) {
    p = p || {};
    return { fav: p.fav || [], blocked: p.blocked || [], recent: p.recent || [], gear: p.gear || { band: false, bar: false }, setup: p.setup || {} };
  }

  function stopWatch() { unwatch.forEach(function (u) { try { u(); } catch (e) {} }); unwatch = []; }

  WA.onUser(function (u) {
    stopWatch();
    prefs = emptyPrefs(); levels = startLevels();
    notify();
    if (!u) return;
    WA.store.watch('prefs', function (v) { prefs = clean(v); notify(); }).then(function (x) { unwatch.push(x); }).catch(function () {});
    WA.store.watch('levels', function (v) { levels = Object.assign(startLevels(), v || {}); notify(); }).then(function (x) { unwatch.push(x); }).catch(function () {});
  });

  function toggle(list, other, id) {
    var on = prefs[list].indexOf(id) < 0;
    prefs[list] = prefs[list].filter(function (x) { return x !== id; });
    if (on) {
      prefs[list].push(id);
      prefs[other] = prefs[other].filter(function (x) { return x !== id; });   // מועדף וחסום לא יכולים להיות יחד
    }
    save('prefs', prefs);
    notify();
    return on;
  }

  WA.data = {
    groups: GROUPS, max: MAX, start: START,
    onChange: function (cb) { cbs.push(cb); },
    isFav: function (id) { return prefs.fav.indexOf(id) >= 0; },
    isBlocked: function (id) { return prefs.blocked.indexOf(id) >= 0; },
    counts: function () { return { fav: prefs.fav.length, blocked: prefs.blocked.length }; },
    toggleFav: function (id) { return toggle('fav', 'blocked', id); },
    toggleBlocked: function (id) { return toggle('blocked', 'fav', id); },
    level: function (g) { return levels[g]; },
    levels: function () { return Object.assign({}, levels); },
    // דירוג אחרי אימון: קל מעלה דרגה, קשה מוריד, לקבוצות שעבדו (בטווח 1–5).
    adjustLevels: function (cats, delta) {
      if (!delta) return;
      cats.forEach(function (c) { levels[c] = Math.max(1, Math.min(MAX, (levels[c] || START) + delta)); });
      save('levels', levels);
      notify();
    },
    fav: function () { return prefs.fav.slice(); },
    blocked: function () { return prefs.blocked.slice(); },
    gear: function () { return Object.assign({}, prefs.gear); },
    recent: function () { return prefs.recent.slice(); },
    setup: function () { return Object.assign({}, prefs.setup); },
    // שומר את הבחירות של הגדרת האימון: ציוד, מיקום ואורך, ו-3 בחירות השרירים האחרונות.
    saveSetup: function (s) {
      prefs.gear = s.gear;
      prefs.setup = { loc: s.loc, len: s.len };
      var key = s.targets.slice().sort().join(',');
      prefs.recent = [s.targets.slice()].concat(prefs.recent.filter(function (r) { return r.slice().sort().join(',') !== key; })).slice(0, 3);
      save('prefs', prefs);
    },
    resetLevels: function () { levels = startLevels(); save('levels', levels); notify(); }
  };
})();
