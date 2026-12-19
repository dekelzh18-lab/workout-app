// היסטוריית האימונים: כל חודש במפתח w-YYYY-MM ({ list: [...] }), משקלים במכון (weights),
// ואימון שבאמצע (במכשיר בלבד, כדי שאפשר יהיה להמשיך אחרי רענון).
window.WA = window.WA || {};

(function () {
  var cache = {};          // מפתח חודש → רשימת אימונים
  var weights = null;
  var ACTIVE = 'wa-active';

  function monthKey(d) { return 'w-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function monthsBack(n) {
    var out = [], now = new Date();
    for (var i = 0; i < n; i++) out.push(monthKey(new Date(now.getFullYear(), now.getMonth() - i, 1)));
    return out;
  }

  var listeners = [];
  function changed() { listeners.forEach(function (cb) { cb(); }); }

  WA.onUser(function () { cache = {}; weights = null; });

  // טוען את החודשים האחרונים (ברירת מחדל 3). מחזיר רשימה אחת מהחדש לישן.
  function recent(months) {
    var keys = monthsBack(months || 3);
    return Promise.all(keys.map(function (k) {
      if (cache[k]) return cache[k];
      return WA.store.get(k).then(function (v) { cache[k] = (v && v.list) || []; return cache[k]; }).catch(function () { return []; });
    })).then(function (lists) {
      return [].concat.apply([], lists).sort(function (a, b) { return b.start - a.start; });
    });
  }

  function save(w) {
    var k = monthKey(new Date(w.start));
    return WA.store.get(k).catch(function () { return null; }).then(function (v) {
      var list = (v && v.list) || [];
      list = list.filter(function (x) { return x.id !== w.id; }).concat([w]);
      cache[k] = list;
      var r = WA.store.set(k, { list: list });
      changed();
      return r;
    });
  }

  function remove(w) {
    var k = monthKey(new Date(w.start));
    return WA.store.get(k).then(function (v) {
      var list = ((v && v.list) || []).filter(function (x) { return x.id !== w.id; });
      cache[k] = list;
      var r = WA.store.set(k, { list: list });
      changed();
      return r;
    });
  }

  // מוצא אימון לפי id ("w" + זמן ההתחלה), בחודש שלו.
  function find(id) {
    var t = +String(id).slice(1), k = monthKey(new Date(t));
    var hit = function (list) { return list.filter(function (w) { return w.id === id; })[0] || null; };
    if (cache[k]) return Promise.resolve(hit(cache[k]));
    return WA.store.get(k).then(function (v) { cache[k] = (v && v.list) || []; return hit(cache[k]); });
  }

  // התרגילים שבוצעו (לפחות סבב או סט אחד), עם התרגיל עצמו.
  function doneEx(w) {
    return w.exercises.filter(function (e) { return e.done && WA.byId(e.id); });
  }

  // כמה אימונים עבדו כל אזור (ראשי או משני) מאז from.
  function regionCounts(list, from) {
    var out = {};
    list.forEach(function (w) {
      if (w.start < from) return;
      var hit = {};
      doneEx(w).forEach(function (e) {
        var m = WA.byId(e.id).muscles;
        m.primary.concat(m.secondary).forEach(function (r) { hit[r] = 1; });
      });
      Object.keys(hit).forEach(function (r) { out[r] = (out[r] || 0) + 1; });
    });
    return out;
  }

  // ימים מאז שכל אזור עבד (ראשי או משני).
  function regionDays(list) {
    var out = {}, today = new Date(); today.setHours(0, 0, 0, 0);
    list.forEach(function (w) {
      var d = new Date(w.start); d.setHours(0, 0, 0, 0);
      var days = Math.round((today - d) / 864e5);
      doneEx(w).forEach(function (e) {
        var m = WA.byId(e.id).muscles;
        m.primary.concat(m.secondary).forEach(function (r) { if (out[r] == null || days < out[r]) out[r] = days; });
      });
    });
    return out;
  }

  // סטטיסטיקה בטווח [from, to): אימונים, דקות, בית, מכון.
  function stats(list, from, to) {
    var s = { n: 0, min: 0, home: 0, gym: 0 };
    list.forEach(function (w) {
      if (w.start < from || w.start >= to) return;
      s.n++; s.min += w.minutes || 0; s[w.loc]++;
    });
    return s;
  }
  // החודש עד עכשיו, והחודש הקודם עד אותו יום (בחודש קצר יותר: עד סופו).
  function monthCompare(list, now) {
    now = now || new Date();
    var start = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    var pStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    var pLen = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    var pEnd = new Date(pStart.getFullYear(), pStart.getMonth(), Math.min(now.getDate(), pLen) + 1).getTime();
    return { cur: stats(list, start, Infinity), prev: stats(list, pStart.getTime(), pEnd), prevMonth: pStart.getMonth() };
  }

  // כמה ימים עברו מאז שכל שריר יעד עבד ברמת ראשי או משני (null = לא עבד בחודשים שנטענו).
  function daysSince(list) {
    var B = WA.builder, out = {}, today = new Date(); today.setHours(0, 0, 0, 0);
    list.forEach(function (w) {
      var d = new Date(w.start); d.setHours(0, 0, 0, 0);
      var days = Math.round((today - d) / 864e5);
      w.exercises.forEach(function (e) {
        if (e.skipped || !WA.byId(e.id)) return;
        var wt = B.weights(WA.byId(e.id));
        Object.keys(wt).forEach(function (t) {
          if (wt[t] >= 0.5 && (out[t] == null || days < out[t])) out[t] = days;
        });
      });
    });
    return out;
  }

  // אימונים מתחילת השבוע (יום ראשון).
  function thisWeek(list) {
    var now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()).getTime();
    return list.filter(function (w) { return w.start >= start; });
  }

  WA.workouts = {
    recent: recent, save: save, remove: remove, find: find, daysSince: daysSince, thisWeek: thisWeek,
    doneEx: doneEx, regionCounts: regionCounts, regionDays: regionDays, stats: stats, monthCompare: monthCompare,
    onChange: function (cb) { listeners.push(cb); },
    // משקל אחרון לכל תרגיל במכון (ק"ג).
    weights: function () {
      if (weights) return Promise.resolve(weights);
      return WA.store.get('weights').then(function (v) { weights = v || {}; return weights; }).catch(function () { weights = {}; return weights; });
    },
    setWeight: function (id, kg) {
      return WA.workouts.weights().then(function (w) {
        if (kg == null || kg === '') delete w[id]; else w[id] = kg;
        return WA.store.set('weights', w);
      }).catch(function () {});
    },
    // אימון שבאמצע: נשמר במכשיר בכל שינוי.
    active: {
      get: function () { try { return JSON.parse(localStorage.getItem(ACTIVE)); } catch (e) { return null; } },
      set: function (s) { try { localStorage.setItem(ACTIVE, JSON.stringify(s)); } catch (e) {} },
      clear: function () { try { localStorage.removeItem(ACTIVE); } catch (e) {} }
    }
  };
})();
