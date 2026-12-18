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
    dots: function (n, max) { return '●'.repeat(n) + '○'.repeat((max || 3) - n); },
    LOC: { home: 'בית', gym: 'מכון' },
    // "בית ומכון · משקל גוף · קושי ●●○"
    exMeta: function (ex) {
      var loc = ex.location.length === 2 ? 'בית ומכון' : ui.LOC[ex.location[0]];
      return loc + ' · ' + ex.equipment + ' · קושי ' + ui.dots(ex.difficulty);
    },
    toast: function (text) {
      var t = $('toast');
      t.textContent = text;
      t.hidden = false;
      clearTimeout(ui._tt);
      ui._tt = setTimeout(function () { t.hidden = true; }, 2600);
    },
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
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
