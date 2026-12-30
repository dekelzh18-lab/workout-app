// רכיב הסינון המשותף לספרייה ולמסך הבחירה: שורת צ'יפים (מועדפים, מיקום, שרירים),
// וכפתור "סינון נוסף" שפותח שורות לציוד, לקושי ולסוג. בתוך קבוצה: או. בין קבוצות: וגם.
window.WA = window.WA || {};

(function () {
  var ui = WA.ui;
  var MUSCLES = [
    { id: 'chest', name: 'חזה', regions: ['chest_upper', 'chest_lower', 'serratus'] },
    { id: 'back', name: 'גב', regions: ['lats', 'traps', 'lower_back'] },
    { id: 'shoulders', name: 'כתפיים', regions: ['delt_front', 'delt_side', 'delt_rear', 'rotator_cuff'] },
    { id: 'arms', name: 'ידיים', regions: ['biceps', 'triceps', 'forearms'] },
    { id: 'forearms', name: 'אמות', regions: ['forearms'] },
    { id: 'legs', name: 'רגליים', regions: ['glutes', 'quads', 'hamstrings', 'calves', 'adductors', 'hip_flexors', 'shins'] },
    { id: 'core', name: 'ליבה', regions: ['abs', 'obliques', 'lower_back'] },
    { id: 'neck', name: 'צוואר', regions: ['neck'] }
  ];
  var EQUIP = [
    { id: 'q-body', name: 'משקל גוף' }, { id: 'q-band', name: 'גומיות' }, { id: 'q-bar', name: 'מוט מתח' },
    { id: 'q-free', name: 'משקולות ומוט' }, { id: 'q-cable', name: 'כבלים' }, { id: 'q-machine', name: 'מכונות' },
    { id: 'q-kb', name: 'קטלבל' }, { id: 'q-ball', name: 'כדורים' }, { id: 'q-susp', name: 'TRX וטבעות' },
    { id: 'q-cardio', name: 'מכשירי אירובי' }, { id: 'q-other', name: 'ציוד אחר' }
  ];
  var DIFF = [1, 2, 3].map(function (n) { return { id: 'd-' + n, name: ui.dots(n), label: 'קושי ' + n + ' מתוך 3' }; });

  var TYPE = [{ id: 't-strength', name: 'כוח' }].concat(Object.keys(WA.types).map(function (k) { return { id: 't-' + k, name: WA.types[k] }; }),
    [{ id: 't-adv', name: 'מתקדמים' }]);

  // קבוצות הציוד של תרגיל. מתח בעזרת גומייה שייך לשתיים.
  function equipOf(ex) {
    if (ex.eq) return ex.eq;
    var g = ex.gear || [], out = [];
    if (g.indexOf('band') >= 0) out.push('q-band');
    if (g.indexOf('bar') >= 0) out.push('q-bar');
    if (out.length) return out;
    if (/כבל/.test(ex.equipment)) return ['q-cable'];
    if (/מכונה|מתקן/.test(ex.equipment)) return ['q-machine'];
    if (/משקולת|משקולות|מוט/.test(ex.equipment)) return ['q-free'];
    return ['q-body'];   // גם מזרן, רהיטים, מקבילים וספסל רומי
  }

  function musclesOf(ex, lvls) { return [].concat.apply([], lvls.map(function (l) { return ex.muscles[l]; })); }

  // o: { blocked: האם להציג "חסומים", onChange }. מחזיר { match, set, changed }.
  WA.filter = function (root, o) {
    var on = {}, preset = '', open = false;
    var first = [{ id: 'fav', name: 'מועדפים', star: true }, { id: 'home', name: 'בית' }, { id: 'gym', name: 'מכון' }]
      .concat(MUSCLES, o.blocked ? [{ id: 'blocked', name: 'חסומים' }] : []);

    function chips(list) {
      return list.map(function (c) {
        return '<button type="button" class="fchip" data-chip="' + c.id + '" aria-pressed="false"' +
          (c.label ? ' aria-label="' + c.label + '"' : '') + '>' + (c.star ? ui.icon.star : '') + c.name + '</button>';
      }).join('');
    }
    root.innerHTML =
      '<div class="chiprow" role="group" aria-label="סינון">' +
        '<button type="button" class="fchip" data-more aria-expanded="false"></button>' + chips(first) + '</div>' +
      '<div class="fmore" hidden>' +
        '<div><span class="muted sm">ציוד</span><div class="chiprow" role="group" aria-label="סינון לפי ציוד">' + chips(EQUIP) + '</div></div>' +
        '<div><span class="muted sm">קושי</span><div class="chiprow" role="group" aria-label="סינון לפי קושי">' + chips(DIFF) + '</div></div>' +
        '<div><span class="muted sm">סוג</span><div class="chiprow" role="group" aria-label="סינון לפי סוג">' + chips(TYPE) + '</div></div>' +
      '</div>';
    var more = root.querySelector('[data-more]'), panel = root.querySelector('.fmore');

    function active(list) { return list.filter(function (c) { return on[c.id]; }); }
    function key() { return Object.keys(on).filter(function (k) { return on[k]; }).sort().join(','); }
    function paint() {
      root.querySelectorAll('[data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', !!on[b.dataset.chip]); });
      var n = active(EQUIP).length + active(DIFF).length + active(TYPE).length;
      more.textContent = 'סינון נוסף' + (n ? ' (' + n + ')' : '') + (open ? ' ▴' : ' ▾');
      more.classList.toggle('has', n > 0);
      more.setAttribute('aria-expanded', open);
      panel.hidden = !open;
    }

    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-more]')) { open = !open; paint(); return; }
      var b = e.target.closest('[data-chip]');
      if (!b) return;
      var id = b.dataset.chip;
      on[id] = !on[id];
      if (on[id] && id === 'fav') on.blocked = false;      // מועדפים וחסומים לא יחד
      if (on[id] && id === 'blocked') on.fav = false;
      paint();
      o.onChange();
    });
    paint();

    return {
      // מסמן סינון התחלתי. changed() אומר אם המשתמש שינה אותו מאז.
      set: function (ids) {
        on = {}; open = false;
        ids.forEach(function (id) { on[id] = true; });
        preset = key();
        paint();
        // הצ'יפ המסומן האחרון עלול להיות מחוץ למסך, אז גוללים אליו כדי שיראו מה מסונן
        var last = root.querySelectorAll('.chiprow')[0].querySelectorAll('[aria-pressed=true]');
        if (last.length) last[last.length - 1].scrollIntoView({ block: 'nearest', inline: 'center' });
      },
      changed: function () { return key() !== preset; },
      match: function (ex, q) {
        if (on.fav && !WA.data.isFav(ex.id)) return false;
        if (on.blocked && !WA.data.isBlocked(ex.id)) return false;
        if ((on.home || on.gym) && !ex.location.some(function (l) { return on[l]; })) return false;
        var regs = musclesOf(ex, ['primary', 'secondary']);
        var ms = active(MUSCLES), eq = active(EQUIP), df = active(DIFF), ty = active(TYPE);
        if (ms.length && !ms.some(function (c) { return c.regions.some(function (r) { return regs.indexOf(r) >= 0; }); })) return false;
        if (eq.length) {
          var mine = equipOf(ex);
          if (!eq.some(function (c) { return mine.indexOf(c.id) >= 0; })) return false;
        }
        if (df.length && !on['d-' + ex.difficulty]) return false;
        if (ty.length && !on['t-' + (ex.type || 'strength')] && !(on['t-adv'] && ex.adv)) return false;
        if (q) {
          q = q.toLowerCase();
          var hay = [ex.name, ex.equipment, ex.yt, ex.type ? WA.types[ex.type] : '', ex.adv ? 'מתקדם' : ''].concat(regs.map(function (r) { return WA.regions[r] + ' ' + WA.groupOf(r).name; })).join(' ').toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      }
    };
  };
  WA.filter.equipOf = equipOf;
  // הצ'יפים של השרירים הראשיים בתרגיל (צ'יפ אחד לכל אזור).
  WA.filter.muscleChips = function (ex) {
    var out = [];
    ex.muscles.primary.forEach(function (r) {
      var c = MUSCLES.filter(function (m) { return m.regions.indexOf(r) >= 0; })[0];
      if (c && out.indexOf(c.id) < 0) out.push(c.id);
    });
    return out;
  };
})();
