// בית: ביצוע שבועי, "התחל אימון", אימונים אחרונים וסיכום החודש.
// הנתונים מגיעים מ-WA.workouts (ב4). גם "התחל אימון" והמשך אימון שבאמצע (ב3).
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
    ui.$('h-month').textContent = MONTHS[now.getMonth()] + ' עד עכשיו';
    week([]);
    WA.workouts.recent(2).then(function (list) {
      if (ui.$('v-home').hidden) return;
      week(WA.workouts.thisWeek(list));
      ui.$('h-recent').innerHTML = list.length
        ? list.slice(0, 3).map(function (w) { return ui.wRow(w); }).join('')
        : '<p class="empty">עוד אין אימונים. אחרי האימון הראשון הוא יופיע כאן.</p>';
      var m = WA.workouts.monthCompare(list).cur;
      ui.$('h-m-n').textContent = m.n;
      ui.$('h-m-min').textContent = m.min;
      ui.$('h-m-loc').textContent = m.home + ' / ' + m.gym;
    });

    // אימון שבאמצע (נשמר במכשיר)
    var s = WA.session.get();
    ui.$('h-resume').hidden = !s;
    if (s) {
      var done = s.result ? 'הסתיים, עוד לא נשמר' : 'התחיל ב-' + new Date(s.start).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
      ui.$('h-resume-t').textContent = WA.builder.label(s.plan.targets) + ' · ' + done;
    }
  }

  // השבוע: מספר אימונים ודקות, הימים שבהם התאמנתי, והשרירים שעבדו (ראשי).
  function week(list) {
    var now = new Date(), days = {}, min = 0;
    list.forEach(function (w) { days[new Date(w.start).getDay()] = 1; min += w.minutes || 0; });
    ui.$('h-days').innerHTML = DAYS.map(function (d, i) {
      var cls = [i === now.getDay() ? 'today' : '', days[i] ? 'done' : ''].join(' ');
      return '<div class="' + cls + '"><i>' + (days[i] ? '✓' : '') + '</i>' + d + '</div>';
    }).join('');
    ui.$('h-count').textContent = list.length;
    ui.$('h-count-txt').textContent = (list.length === 1 ? 'אימון' : 'אימונים') + ' · ' + min + ' דקות';
    var worked = WA.builder.TARGETS.filter(function (t) {
      return list.some(function (w) {
        return WA.workouts.trained(w).some(function (e) { return WA.builder.weights(WA.byId(e.id))[t.id] >= 1; });
      });
    }).map(function (t) { return t.name; });
    ui.$('h-muscles').textContent = worked.length ? 'עבדו השבוע: ' + worked.join(', ') : 'עוד לא התאמנת השבוע.';
  }

  WA.workouts.onChange(function () { if (!ui.$('v-home').hidden) show(); });
  WA.screens.home = { show: show };
})();
