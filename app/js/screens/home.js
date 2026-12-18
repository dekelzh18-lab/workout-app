// בית: ביצוע שבועי, "התחל אימון", אימונים אחרונים וסיכום החודש.
// בשלב ב1 אין עדיין אימונים שמורים, ולכן המסך מציג את המבנה עם אפסים. האימונים יגיעו בשלבים ב3–ב4.
(function () {
  var ui = WA.ui;
  var DAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  var MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

  ui.$('h-start').addEventListener('click', function () {
    ui.toast('בניית אימון מגיעה בשלב הבא. בינתיים אפשר לעיין בספרייה.');
  });

  function show() {
    var now = new Date();
    var u = WA.user();
    var first = u && u.displayName ? u.displayName.split(' ')[0] : '';
    ui.$('h-hello').textContent = first ? 'שלום, ' + first + '!' : 'שלום!';
    ui.$('h-date').textContent = now.toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });

    // השבוע מתחיל ביום ראשון (SPEC)
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    var end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
    // ⁦…⁩ שומרים על סדר המספרים ("13–19") בתוך טקסט מימין לשמאל
    ui.$('h-range').textContent = start.getMonth() === end.getMonth()
      ? '\u2066' + start.getDate() + '–' + end.getDate() + '\u2069 ב' + MONTHS[end.getMonth()]
      : start.getDate() + ' ב' + MONTHS[start.getMonth()] + ' – ' + end.getDate() + ' ב' + MONTHS[end.getMonth()];
    ui.$('h-days').innerHTML = DAYS.map(function (d, i) {
      return '<div class="' + (i === now.getDay() ? 'today' : '') + '"><i></i>' + d + '</div>';
    }).join('');
    ui.$('h-count-txt').textContent = 'אימונים · 0 דקות';
    ui.$('h-muscles').textContent = 'עוד לא התאמנת השבוע.';
    ui.$('h-month').textContent = MONTHS[now.getMonth()] + ' עד עכשיו';
  }

  WA.screens.home = { show: show };
  WA.screens.history = { show: function () {} };
})();
