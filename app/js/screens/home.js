// בית: ביצוע שבועי, "התחל אימון", אימונים אחרונים וסיכום החודש.
// הנתונים האמיתיים (שבוע, אחרונים, חודש) מגיעים בשלב ב4. מ-ב3: "התחל אימון" והמשך אימון שבאמצע.
(function () {
  var ui = WA.ui;
  var DAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  var MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

  ui.$('h-start').addEventListener('click', function () {
    if (WA.session.get() && !confirm('יש אימון באמצע. להתחיל אימון חדש במקומו?')) return;
    WA.session.clear();
    location.hash = '#setup';
  });
  ui.$('h-resume-x').addEventListener('click', function () {
    if (!confirm('לבטל את האימון שבאמצע? הוא לא יישמר.')) return;
    WA.session.clear();
    show();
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

    // אימון שבאמצע (נשמר במכשיר)
    var s = WA.session.get();
    ui.$('h-resume').hidden = !s;
    if (s) {
      var done = s.result ? 'הסתיים, עוד לא נשמר' : 'התחיל ב-' + new Date(s.start).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
      ui.$('h-resume-t').textContent = WA.builder.label(s.plan.targets) + ' · ' + done;
    }
  }

  WA.screens.home = { show: show };
  WA.screens.history = { show: function () {} };
})();
