// מנוע בניית האימון (SPEC, "איך נבנה אימון"): מיקום, אורך, שרירי יעד ורמות קושי → רשימת תרגילים ומבנה.
// פונקציות טהורות בלבד (בלי DOM ובלי שמירה), כדי שאפשר לבדוק אותן ב-node.
window.WA = window.WA || {};

(function () {
  // 13 שרירי היעד שבוחרים בהגדרת אימון, בשלוש קטגוריות. cat = קבוצת רמת הקושי (WA.data.groups).
  var TARGETS = [
    { id: 'chest', name: 'חזה', cat: 'upper', regions: ['chest_upper', 'chest_lower'] },
    { id: 'shoulders', name: 'כתפיים', cat: 'upper', regions: ['delt_front', 'delt_side', 'delt_rear'] },
    { id: 'upperback', name: 'גב עליון', cat: 'upper', regions: ['lats', 'traps'] },
    { id: 'biceps', name: 'יד קדמית', cat: 'upper', regions: ['biceps'] },
    { id: 'triceps', name: 'יד אחורית', cat: 'upper', regions: ['triceps'] },
    // opt: שריר שבוחרים במפורש. לא נכלל בתבניות ("גוף מלא") ולא בהצעה.
    { id: 'forearms', name: 'אמות', cat: 'upper', regions: ['forearms'], opt: true },
    { id: 'glutes', name: 'ישבן', cat: 'lower', regions: ['glutes'] },
    { id: 'quads', name: 'ארבע ראשי', cat: 'lower', regions: ['quads'] },
    { id: 'hamstrings', name: 'המסטרינג', cat: 'lower', regions: ['hamstrings'] },
    { id: 'calves', name: 'שוקיים', cat: 'lower', regions: ['calves'] },
    { id: 'abs', name: 'בטן ישרה', cat: 'core', regions: ['abs'] },
    { id: 'obliques', name: 'אלכסוניים', cat: 'core', regions: ['obliques'] },
    { id: 'lower_back', name: 'גב תחתון', cat: 'core', regions: ['lower_back'] }
  ];
  var CATS = [
    { id: 'upper', name: 'פלג גוף עליון' },
    { id: 'lower', name: 'פלג גוף תחתון' },
    { id: 'core', name: 'ליבה' }
  ];
  var TEMPLATES = [
    { id: 'full', name: 'גוף מלא', targets: main(TARGETS) },
    { id: 'upper', name: 'פלג גוף עליון', targets: byCat('upper') },
    { id: 'lower', name: 'פלג גוף תחתון', targets: byCat('lower') },
    { id: 'core', name: 'ליבה', targets: byCat('core') }
  ];
  var W = { primary: 1, secondary: 0.5, stabilizer: 0.2 };   // משקלי הניקוד מה-SPEC (החלטת עיצוב)
  var LEN = {
    short: { name: 'קצר', minutes: '10–15' },
    medium: { name: 'בינוני', minutes: 'כ-30' },
    full: { name: 'מלא', minutes: '60–75' }
  };
  // המבנה לפי מיקום ואורך (טבלה ב-SPEC). n = מספר תרגילים, blocks = בלוקים (בית מלא).
  var SHAPE = {
    home: { short: { mode: 'timer', n: 5 }, medium: { mode: 'timer', n: 7 }, full: { mode: 'timer', n: 12, blocks: 3 } },
    gym: { short: { mode: 'timer', n: 5 }, medium: { mode: 'sets', n: 5, sets: 3, rest: 60 }, full: { mode: 'sets', n: 7, sets: 4, rest: 90 } }
  };
  var GAIN_CAP = 1.75;
  var ROUND_REST = 60, SET_WORK = 40, CHANGE = 60;

  function main(ts) { return ts.filter(function (t) { return !t.opt; }).map(function (t) { return t.id; }); }
  function byCat(c) { return main(TARGETS.filter(function (t) { return t.cat === c; })); }
  var T_BY_REGION = {}, T_BY_ID = {};
  TARGETS.forEach(function (t) { T_BY_ID[t.id] = t; t.regions.forEach(function (r) { T_BY_REGION[r] = t.id; }); });

  // כמה התרגיל מפעיל כל שריר יעד: המשקל הגבוה מבין האזורים שלו.
  function weights(ex) {
    var w = {};
    ['primary', 'secondary', 'stabilizer'].forEach(function (lv) {
      ex.muscles[lv].forEach(function (r) {
        var t = T_BY_REGION[r];
        if (t && (w[t] || 0) < W[lv]) w[t] = W[lv];
      });
    });
    return w;
  }
  function primaryTargets(ex) {
    var out = [];
    ex.muscles.primary.forEach(function (r) { var t = T_BY_REGION[r]; if (t && out.indexOf(t) < 0) out.push(t); });
    return out;
  }
  // קטגוריית התרגיל (לסדר ולרמת הקושי): הקטגוריה של השריר הראשי הראשון.
  var REGION_CAT = { neck: 'upper', rotator_cuff: 'upper', serratus: 'upper', adductors: 'lower', hip_flexors: 'lower', shins: 'lower' };
  function catOf(ex) { var t = primaryTargets(ex)[0]; return t ? T_BY_ID[t].cat : REGION_CAT[ex.muscles.primary[0]] || 'core'; }

  // מועמדים: מיקום, בלי חסומים, בלי תרגילים לבחירה ידנית, ובבית רק ציוד שיש לי.
  function available(o, manualToo) {
    return WA.exercises.filter(function (ex) {
      if (!manualToo && WA.isManual(ex)) return false;
      if (ex.location.indexOf(o.loc) < 0) return false;
      if (o.blocked && o.blocked.indexOf(ex.id) >= 0) return false;
      if (o.loc === 'home' && ex.gear) {
        var gear = o.gear || {};
        if (ex.gear.indexOf('bar') >= 0 && !gear.bar) return false;
        if (ex.gear.indexOf('band') >= 0 && !gear.band) return false;
      }
      return true;
    });
  }

  function levelOf(o, cat) { return (o.levels && o.levels[cat]) || 3; }
  // רמה 1 מעדיפה תרגילים קלים (קושי 1), רמה 5 קשים (קושי 3).
  function prefDifficulty(level) { return 0.5 + level * 0.5; }

  // תרגיל משולב, למשל סקוואט ולחיצה: שרירים ראשיים גם בפלג העליון וגם בתחתון.
  function isMix(ex) {
    var c = {};
    primaryTargets(ex).forEach(function (t) { c[T_BY_ID[t].cat] = 1; });
    return !!(ex.media && c.upper && c.lower);
  }

  // בוחר n תרגילים לשרירים targets, בבחירה הדרגתית. taken: תרגילים שכבר נבחרו (לא חוזרים).
  function pick(o, pool, targets, n, taken, rand) {
    var cover = {}, chosen = [];
    var emph = o.emphasis || [];
    for (var k = 0; k < n; k++) {
      var best = null, bestS = -1e9;
      pool.forEach(function (ex) {
        if (taken[ex.id]) return;
        var w = weights(ex), gain = 0, main = 0;
        targets.forEach(function (t) {
          if (!w[t]) return;
          if (w[t] >= 0.5) main += w[t];
          var factor = cover[t] >= 1 ? 0.25 : cover[t] >= 0.5 ? 0.6 : 1;
          gain += w[t] * factor * (emph.indexOf(t) >= 0 ? 1.4 : 1);
        });
        if (main <= 0) return;   // חייב להפעיל לפחות שריר יעד אחד ברמה ראשי או משני
        // תקרה: תרגיל שמשלב הרבה שרירים לא מנצח תמיד תרגיל בסיסי ומוכר
        var s = Math.min(gain, GAIN_CAP), pt = primaryTargets(ex);
        if (!pt.some(function (t) { return targets.indexOf(t) >= 0; })) s -= 1.5;   // שריר היעד רק משני בו
        if (o.fav && o.fav.indexOf(ex.id) >= 0) s += 0.6;
        else if (o.last && o.last.indexOf(ex.id) >= 0) s -= 0.8;   // רוטציה: לא אותו תרגיל כמו באימון הקודם
        s -= 0.3 * Math.abs(ex.difficulty - prefDifficulty(levelOf(o, catOf(ex))));
        // תרגיל מוכר לפני גרסה שלו או שילוב של כמה תנועות. rare (ציוד לא נפוץ, תרגיל שדורש זהירות) אחרון
        if (ex.media) s -= 0.15;
        if (ex.base) s -= 0.3;
        if (isMix(ex)) s -= 0.8;
        if (ex.rare) s -= 1.2;
        // גיוון: קנס לתרגיל שהשריר הראשי הראשון שלו כבר ראשי-ראשון בתרגיל שנבחר
        var first = pt[0];
        chosen.forEach(function (c) { if (primaryTargets(c)[0] === first) s -= 0.35; });
        s += rand() * 0.5;
        if (s > bestS) { bestS = s; best = ex; }
      });
      if (!best) break;
      taken[best.id] = 1;
      chosen.push(best);
      var bw = weights(best);
      Object.keys(bw).forEach(function (t) { cover[t] = (cover[t] || 0) + bw[t]; });
    }
    return chosen;
  }

  // סדר: מתחלף בין פלג גוף תחתון לעליון, והליבה בסוף.
  function order(list) {
    var lower = [], upper = [], core = [];
    list.forEach(function (ex) { ({ lower: lower, upper: upper, core: core })[catOf(ex)].push(ex); });
    var out = [], a = lower.length >= upper.length ? lower : upper, b = a === lower ? upper : lower;
    while (a.length || b.length) { if (a.length) out.push(a.shift()); if (b.length) out.push(b.shift()); }
    return out.concat(core);
  }

  // מחלק את שרירי היעד ל-k בלוקים (אימון מלא בבית): בלוק לכל קטגוריה שנבחרה.
  // כשיש פחות קטגוריות מבלוקים, מפצלים את הקבוצה הגדולה. שריר יחיד חוזר בכמה בלוקים.
  function chunk(targets, k) {
    var out = CATS.map(function (c) {
      return TARGETS.filter(function (t) { return t.cat === c.id && targets.indexOf(t.id) >= 0; }).map(function (t) { return t.id; });
    }).filter(function (g) { return g.length; });
    while (out.length < k) {
      out.sort(function (a, b) { return b.length - a.length; });
      var big = out[0];
      if (big.length < 2) { out.push(big.slice()); continue; }
      var half = Math.ceil(big.length / 2);
      out.splice(0, 1, big.slice(0, half), big.slice(half));
    }
    return out.slice(0, k);
  }

  function avgLevel(o, targets) {
    var cats = {};
    targets.forEach(function (t) { cats[T_BY_ID[t].cat] = 1; });
    var ks = Object.keys(cats), sum = 0;
    ks.forEach(function (c) { sum += levelOf(o, c); });
    return ks.length ? Math.round(sum / ks.length) : 3;
  }

  // o: { loc, len, targets, gear, levels, fav, blocked, last, emphasis, seed }
  function build(o) {
    var rand = mulberry(o.seed == null ? Date.now() : o.seed);
    var shape = SHAPE[o.loc][o.len], pool = available(o);
    if (o.len === 'short') pool = pool.filter(WA.isCompound);
    var lv = avgLevel(o, o.targets), taken = {}, items = [];
    var plan = { loc: o.loc, len: o.len, targets: o.targets.slice(), gear: o.gear || {}, mode: shape.mode, level: lv };
    if (shape.mode === 'timer') {
      plan.work = 25 + 5 * lv;               // רמה 1: 30 שנ', רמה 3: 40, רמה 5: 50
      plan.rest = 60 - plan.work;             // רמה 1: 30 שנ', רמה 3: 20, רמה 5: 10
      plan.roundRest = ROUND_REST;
      plan.rounds = o.len === 'full' ? 4 : o.len === 'medium' ? (lv >= 3 ? 4 : 3) : (lv >= 4 ? 3 : 2);
    } else {
      // ⁦…⁩ שומרים על סדר המספרים (8–12) בתוך טקסט מימין לשמאל
      plan.sets = shape.sets; plan.reps = '\u20668–12\u2069'; plan.setRest = shape.rest;
    }
    // באימון קצר רק מורכבים. אם אין מספיק (למשל רק שוקיים), משלימים מכל התרגילים.
    var full = available(o);
    function pickFill(ts, n) {
      var got = pick(o, pool, ts, n, taken, rand);
      if (got.length < n && pool !== full) got = got.concat(pick(o, full, ts, n - got.length, taken, rand));
      return got;
    }
    if (shape.blocks) {
      chunk(o.targets, shape.blocks).forEach(function (ts, bi) {
        order(pickFill(ts, shape.n / shape.blocks)).forEach(function (ex) { items.push({ id: ex.id, block: bi }); });
      });
      plan.blocks = shape.blocks;
    } else {
      order(pickFill(o.targets, shape.n)).forEach(function (ex) { items.push({ id: ex.id, block: 0 }); });
      plan.blocks = 1;
    }
    plan.items = items;
    plan.minutes = estimate(plan);
    return plan;
  }

  // משך משוער בדקות.
  function estimate(plan) {
    var s = 0, n = plan.items.length;
    if (plan.mode === 'timer') {
      var perBlock = {};
      plan.items.forEach(function (it) { perBlock[it.block] = (perBlock[it.block] || 0) + 1; });
      Object.keys(perBlock).forEach(function (b) {
        s += perBlock[b] * plan.rounds * (plan.work + plan.rest) + (plan.rounds - 1) * plan.roundRest;
      });
      s += (plan.blocks - 1) * plan.roundRest;
    } else {
      s = n * plan.sets * (SET_WORK + plan.setRest) + n * CHANGE;
    }
    return Math.round(s / 60);
  }

  // החלפה: תרגילים שמפעילים את אותו שריר ראשי, מתאימים למיקום ולציוד, ולא נמצאים כבר באימון.
  function swapCandidates(plan, exId, o) {
    var orig = WA.byId(exId), prim = primaryTargets(orig);
    var inPlan = {};
    plan.items.forEach(function (it) { inPlan[it.id] = 1; });
    var opts = Object.assign({}, o, { loc: plan.loc, gear: plan.gear });
    return available(opts, WA.isManual(orig)).filter(function (ex) {
      if (inPlan[ex.id] || (WA.isManual(ex) && ex.type !== orig.type)) return false;
      if (!prim.length) return ex.muscles.primary.some(function (r) { return orig.muscles.primary.indexOf(r) >= 0; });
      return primaryTargets(ex).some(function (t) { return prim.indexOf(t) >= 0; });
    }).map(function (ex) {
      var w = weights(ex), s = 0;
      prim.forEach(function (t, k) { s += (w[t] || 0) * (k === 0 ? 1.5 : 1); });   // השריר הראשי הראשון חשוב יותר
      plan.targets.forEach(function (t) { s += (w[t] || 0) * 0.3; });
      if (o.fav && o.fav.indexOf(ex.id) >= 0) s += 0.5;
      s -= 0.2 * Math.abs(ex.difficulty - orig.difficulty);
      if (ex.type !== orig.type) s -= 1;
      if (ex.rare) s -= 0.3;
      return { ex: ex, s: s };
    }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.ex; });
  }

  // המשקל המוצע לפעם הבאה, לפי המשקל והדירוג הקודמים. גודל הקפיצות הוא הערכה (SPEC, "התאמת קושי").
  function nextWeight(ex, kg, rating) {
    var dir = rating === 'easy' ? 1 : rating === 'hard' ? -1 : 0;
    if (!dir || !(kg > 0)) return kg;
    if (ex.assist) dir = -dir;               // מכונת עזר: המשקל עוזר, אז יותר משקל = קל יותר
    var step = kg < 10 ? 1
      : /קטלבל/.test(ex.equipment) ? 4
      : /משקולת|משקולות/.test(ex.equipment) ? 2
      : Math.max(2.5, Math.round(kg * 0.05 / 2.5) * 2.5);
    var out = Math.round((kg + dir * step) * 100) / 100;
    return out > 0 ? out : kg;
  }

  // הצעת שרירי יעד (SPEC): השרירים שלא עבדו 4 ימים ומעלה. בלי היסטוריה, או כשכמעט הכל עבד
  // או כמעט שום דבר, ההצעה היא גוף מלא. days: { targetId: ימים מאז שעבד } (חסר = לא עבד).
  var STALE = 4;
  function suggest(days) {
    var all = TEMPLATES[0].targets.slice();
    if (!Object.keys(days).length) return { targets: all, why: 'אין עדיין היסטוריה, אז ההצעה היא גוף מלא.' };
    var stale = TARGETS.filter(function (t) { return !t.opt && (days[t.id] == null || days[t.id] >= STALE); });
    if (stale.length < 3 || stale.length === all.length) {
      return { targets: all, why: stale.length < 3 ? 'כמעט הכל עבד לאחרונה, אז ההצעה היא גוף מלא.' : 'שום שריר לא עבד בימים האחרונים, אז ההצעה היא גוף מלא.' };
    }
    var ds = stale.map(function (t) { return days[t.id]; }).filter(function (d) { return d != null; });
    var lo = ds.length ? Math.min.apply(null, ds) : null, hi = ds.length ? Math.max.apply(null, ds) : null;
    var never = ds.length < stale.length;
    var span = lo == null ? 'לא עבדו בחודשים האחרונים'
      : never ? 'לא עבדו לפחות ' + lo + ' ימים'
      : 'לא עבדו ' + (lo === hi ? lo : '\u2066' + lo + '–' + hi + '\u2069') + ' ימים';
    return { targets: stale.map(function (t) { return t.id; }), why: 'הם ' + span + '. כבר סימנתי אותם, ואפשר לשנות.' };
  }

  // השם של בחירת שרירים: תבנית ("גוף מלא"), או רשימה קצרה שבה קטגוריה מלאה מופיעה בשמה
  // ("פלג גוף עליון ובטן ישרה"). כשהרשימה ארוכה: "משולב · 7 שרירים".
  var CAT_SHORT = { upper: 'פלג גוף עליון', lower: 'רגליים', core: 'ליבה' };
  function label(targets, long) {   // long: בלי קיצור ל"משולב"
    var extra = targets.filter(function (id) { return T_BY_ID[id] && T_BY_ID[id].opt; });
    if (extra.length && extra.length < targets.length) {   // "גוף מלא ואמות"
      return label(targets.filter(function (id) { return extra.indexOf(id) < 0; }), long) + ' ו' + extra.map(function (id) { return T_BY_ID[id].name; }).join(' ו');
    }
    if (extra.length) return extra.map(function (id) { return T_BY_ID[id].name; }).join(' ו');
    var key = targets.slice().sort().join(',');
    var tpl = TEMPLATES.filter(function (t) { return t.targets.slice().sort().join(',') === key; })[0];
    if (tpl) return tpl.name;
    var parts = [];
    CATS.forEach(function (c) {
      var all = byCat(c.id), sel = all.filter(function (id) { return targets.indexOf(id) >= 0; });
      if (sel.length === all.length) parts.push(CAT_SHORT[c.id]);
      else sel.forEach(function (id) { parts.push(T_BY_ID[id].name); });
    });
    if (parts.length > 3 && !long) return 'משולב · ' + targets.length + ' שרירים';
    return parts.length < 2 ? parts.join('') : parts.slice(0, -1).join(', ') + ' ו' + parts[parts.length - 1];
  }

  // מחולל מספרים אקראיים עם זרע, כדי שבבדיקה אפשר לשחזר אימון.
  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  WA.builder = {
    TARGETS: TARGETS, CATS: CATS, TEMPLATES: TEMPLATES, LEN: LEN,
    target: function (id) { return T_BY_ID[id]; },
    targetOfRegion: function (r) { return T_BY_REGION[r]; },
    weights: weights, primaryTargets: primaryTargets, catOf: catOf,
    build: build, estimate: estimate, swapCandidates: swapCandidates, suggest: suggest, nextWeight: nextWeight, label: label
  };
})();
