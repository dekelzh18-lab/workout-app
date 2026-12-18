// ניווט: מציג מסך לפי ה-hash בכתובת (#home, #library, #ex-squat, #settings, #checks...).
// לפני שמצב ההתחברות ידוע מוצג רקע כחול. כשיש ענן ואין חשבון מחובר, מוצגת הכניסה הראשונה.
(function () {
  var ui = WA.ui, $ = ui.$;
  var ROUTES = {
    home: { el: 'v-home', tab: 'home' },
    history: { el: 'v-history', tab: 'history' },
    library: { el: 'v-library', tab: 'library' },
    settings: { el: 'v-settings', tab: 'settings' },
    checks: { el: 'v-checks', tab: 'settings' },
    exercise: { el: 'v-exercise', tab: 'library' }
  };
  var current = null, checksReady = false;

  function parse() {
    var h = location.hash.slice(1);
    if (h.indexOf('ex-') === 0) return { name: 'exercise', arg: h.slice(3) };
    return { name: ROUTES[h] ? h : 'home' };
  }

  function route() {
    var r = parse();
    if (current && WA.screens[current] && WA.screens[current].hide) WA.screens[current].hide();
    Object.keys(ROUTES).forEach(function (k) { $(ROUTES[k].el).hidden = k !== r.name; });
    document.querySelectorAll('.tabs [data-tab]').forEach(function (a) {
      a.setAttribute('aria-current', a.dataset.tab === ROUTES[r.name].tab ? 'page' : 'false');
    });
    current = r.name;
    if (r.name === 'checks' && !checksReady) { checksReady = true; WA.initChecks(); }
    if (WA.screens[r.name] && WA.screens[r.name].show) WA.screens[r.name].show(r.arg);
    window.scrollTo(0, 0);
  }

  function gate(u) {
    var welcome = WA.hasCloud() && !u;
    document.body.classList.remove('booting');
    document.body.classList.toggle('welcome-on', welcome);
    $('v-welcome').hidden = !welcome;
    $('app').hidden = welcome;
    if (welcome) {
      if (current && WA.screens[current] && WA.screens[current].hide) WA.screens[current].hide();
      current = null;
      WA.screens.welcome.show();
    } else {
      route();
    }
  }

  addEventListener('hashchange', function () { if (!$('app').hidden) route(); });
  WA.onUser(gate);
})();
