// עזרים משותפים למסכים: בריחת HTML, אייקונים, תגיות שרירים, הודעה קצרה וחלונית הסבר הרמות.
window.WA = window.WA || {};

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var LV = { primary: ['p1', 'ראשי'], secondary: ['p2', 'משני'], stabilizer: ['p3', 'מייצב'] };
  var EXAMPLE = { primary: 'חזה', secondary: 'כתפיים קדמיות, יד אחורית', stabilizer: 'בטן וליבה' };

  var ui = {
    $: $,
    esc: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
    },
    icon: {
      star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4l-5.6 3 1.1-6.3L3 9.7l6.2-.9z"/></svg>',
      block: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg>'
    },
    LV: LV,
    tag: function (lv, text) { return '<span class="tag ' + LV[lv][0] + '">' + ui.esc(text) + '</span>'; },
    // תגיות השרירים של תרגיל, מהראשי למשני. all: גם מייצבים.
    exTags: function (ex, all) {
      return ['primary', 'secondary'].concat(all ? ['stabilizer'] : []).map(function (lv) {
        return ex.muscles[lv].map(function (r) { return ui.tag(lv, WA.regions[r]); }).join('');
      }).join('');
    },
    dots: function (n, max) { return '●'.repeat(n) + '○'.repeat((max || 3) - n); },
    LOC: { home: 'בית', gym: 'מכון', out: 'בחוץ' },
    // "בית ומכון · משקל גוף · קושי ●●○"
    exMeta: function (ex) {
      var loc = ex.location.length === 2 ? 'בית ומכון' : ui.LOC[ex.location[0]];
      return (ex.type ? WA.types[ex.type] + ' · ' : '') + loc + ' · ' + ex.equipment + ' · קושי ' + ui.dots(ex.difficulty) + (ex.adv ? ' · מתקדם' : '');
    },
    toast: function (text) {
      var t = $('toast');
      t.textContent = text;
      t.hidden = false;
      clearTimeout(ui._tt);
      ui._tt = setTimeout(function () { t.hidden = true; }, 2600);
    },
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    // תמונה ממוזערת לשורה: הדמות שלנו, או תמונה מוכנה לתרגילים מהמאגר החיצוני (ex.media).
    thumb: function (ex) {
      return '<span class="thumb' + (ex.media ? ' photo' : '') + '">' + (ex.media
        ? '<img src="media/t/' + ex.id + '.webp" alt="" loading="lazy" decoding="async">'
        : '<svg data-thumb="' + ex.id + '" aria-hidden="true"></svg>') + '</span>';
    },
    // הדמות הגדולה (דף תרגיל ואימון פעיל). ל-ex.media מוצגת תמונה מונפשת במקום ה-SVG.
    // אם היא לא נטענת (אין רשת ועוד לא צפו בה), מוצגת הדמות העומדת עם השרירים.
    figure: function (svg, ex, opts) {
      var stage = svg.parentNode, old = stage.querySelector('img');
      if (old) old.remove();
      stage.classList.toggle('photo', !!ex.media);
      svg.style.display = ex.media ? 'none' : '';
      if (!ex.media) return WA.figure(svg, ex, opts);
      var img = document.createElement('img'), stopped = false, back = null, nop = function () {};
      img.alt = 'אנימציה: ' + ex.name;
      img.onerror = function () {
        if (stopped) return;
        img.remove();
        stage.classList.remove('photo');
        svg.style.display = '';
        back = WA.figure(svg, ex, { autoplay: false });
      };
      img.src = ui.reduced ? 'media/t/' + ex.id + '.webp' : 'media/' + ex.id + '.webp';
      stage.appendChild(img);
      if (opts.onBox) opts.onBox(4 / 3);
      return { media: true, playing: true, play: nop, pause: nop, toggle: nop, speed: nop, view: nop,
        stop: function () { stopped = true; img.remove(); if (back) back.stop(); } };
    },
    // רשימה ארוכה: מציירת מנות של 40 שורות, והמנה הבאה נוספת כשמתקרבים לסוף.
    // min: כמה שורות לצייר מיד (כדי לא לאבד את מקום הגלילה בציור חוזר). מחזיר { stop, shown }.
    list: function (root, items, row, min) {
      var out = { shown: 0 }, stops = [], io = null, end = document.createElement('li');
      end.className = 'list-end';
      function more(n) {
        var tmp = document.createElement('ul');
        tmp.innerHTML = items.slice(out.shown, out.shown + n).map(row).join('');
        var svgs = [].slice.call(tmp.querySelectorAll('[data-thumb]'));
        while (tmp.firstChild) root.insertBefore(tmp.firstChild, end);
        out.shown = Math.min(items.length, out.shown + n);
        stops.push(ui.thumbs(root, svgs));
        if (io) { io.unobserve(end); if (out.shown < items.length) io.observe(end); }
      }
      root.innerHTML = '';
      root.appendChild(end);
      io = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) {
        if (en.some(function (e) { return e.isIntersecting; })) more(40);
      }, { rootMargin: '800px' }) : null;
      more(io ? Math.max(40, min || 0) : items.length);
      out.stop = function () { if (io) io.disconnect(); stops.forEach(function (s) { s(); }); };
      return out;
    },
    // כמה עושים בסט: חזרות, או זמן ומרחק לתרגילים שלא סופרים בהם חזרות (ex.unit).
    amount: function (plan, ex) {
      return { hold: '\u206620–40\u2069 שנ׳', dist: '\u206620–40\u2069 מ׳', time: '\u20661–3\u2069 דק׳' }[ex.unit] || plan.reps + ' חזרות';
    },
    // אנימציות ממוזערות בתוך root: נבנות ורצות רק כשהן על המסך (IntersectionObserver).
    // מחזיר פונקציה שעוצרת את כולן.
    thumbs: function (root, svgs) {
      var figs = [], io = null;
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
      (svgs || root.querySelectorAll('[data-thumb]')).forEach(function (svg) {
        if (io) io.observe(svg); else { var f = make(svg); if (!ui.reduced) f.play(); }
      });
      return function () {
        if (io) io.disconnect();
        figs.forEach(function (f) { f.stop(); });
        figs = [];
      };
    },
    RATE: { easy: 'קל', ok: 'בסדר', hard: 'קשה' },
    DAYS: ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'],
    // שורת אימון ברשימה (בית והיסטוריה): תאריך, שם, פרטים, ושורה שלישית של תרגילים או שרירים.
    wRow: function (w, third) {
      var d = new Date(w.start), done = WA.workouts.doneEx(w);
      var meta = [ui.LOC[w.loc], w.minutes + ' דק׳', done.length + ' תרגילים'];
      if (w.rating) meta.push(ui.RATE[w.rating]);
      var line;
      if (third === 'muscles') {
        line = WA.builder.label(WA.builder.TARGETS.filter(function (t) {
          return done.some(function (e) { return WA.trains(WA.byId(e.id)) && WA.builder.weights(WA.byId(e.id))[t.id] >= 1; });
        }).map(function (t) { return t.id; }), true);
      } else {
        var names = done.map(function (e) { return WA.byId(e.id).name; });
        line = names.slice(0, 3).join(', ') + (names.length > 3 ? ' ועוד ' + (names.length - 3) : '');
      }
      return '<a class="wrow" href="#w-' + w.id + '"><span class="wdate"><b>' + d.getDate() + '</b><span>' + ui.DAYS[d.getDay()] + '</span></span>' +
        '<span class="lib-t"><b>' + ui.esc(WA.builder.label(w.targets)) + '</b><span class="meta">' + meta.join(' · ') + '</span>' +
        '<span class="meta">' + ui.esc(line) + '</span></span></a>';
    },
    // "40 שנ'" / "1:30"
    secs: function (s) { return s === 60 ? 'דקה' : s < 120 ? s + ' שנ׳' : Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' דק׳'; },
    clock: function (s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); },
    // תגיות לשרירי היעד שהתרגילים מפעילים: ראשי (1) או משני (0.5).
    targetTags: function (ids, only) {
      var w = {};
      ids.forEach(function (id) {
        var ew = WA.builder.weights(WA.byId(id));
        Object.keys(ew).forEach(function (t) { if ((w[t] || 0) < ew[t]) w[t] = ew[t]; });
      });
      return WA.builder.TARGETS.filter(function (t) { return w[t.id] >= 0.5 && (!only || only.indexOf(t.id) >= 0); })
        .sort(function (a, b) { return w[b.id] - w[a.id]; })
        .map(function (t) { return ui.tag(w[t.id] >= 1 ? 'primary' : 'secondary', t.name); }).join('');
    },
    // מקרא קצר לרמות (הגדרות)
    legendHtml: function () {
      var short = { primary: 'עושה את רוב העבודה', secondary: 'עוזר, ועובד פחות', stabilizer: 'מחזיק את הגוף יציב' };
      return ['primary', 'secondary', 'stabilizer'].map(function (lv) {
        return '<div class="mrow">' + ui.tag(lv, LV[lv][1]) + '<span>' + short[lv] + '</span></div>';
      }).join('');
    }
  };

  // חלונית "מה זה ראשי, משני ומייצב?"
  var last = null;
  function openLevels() {
    last = document.activeElement;
    $('lv-list').innerHTML = WA.levels.map(function (l) {
      return '<div class="lv">' + ui.tag(l.id, l.name) + '<p>' + ui.esc(l.text) +
        '<small>בשכיבות סמיכה: ' + EXAMPLE[l.id] + '</small></p></div>';
    }).join('');
    $('levels').hidden = false;
    $('lv-close').focus();
  }
  function closeLevels() {
    $('levels').hidden = true;
    if (last && last.focus) last.focus();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-levels]')) openLevels();
  });
  $('lv-close').addEventListener('click', closeLevels);
  $('levels').addEventListener('click', function (e) { if (e.target.id === 'levels') closeLevels(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('levels').hidden) closeLevels(); });

  WA.ui = ui;
  WA.screens = {};
})();
