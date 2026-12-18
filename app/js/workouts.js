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
      return WA.store.set(k, { list: list });
    });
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
    recent: recent, save: save, daysSince: daysSince, thisWeek: thisWeek,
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
