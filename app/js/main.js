// ניווט בין המסכים (לפי ה-hash בכתובת) והצגת התרגילים.
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOC = { home: 'בית', gym: 'מכון' };
  const VIEW = { side: 'מהצד', front: 'מלפנים', back: 'מאחור' };
  const LEVEL = { primary: 'ראשי', secondary: 'משני', stabilizer: 'מייצב' };
  let figs = [];
  let big = null;

  const stopAll = () => { figs.forEach((f) => f.stop()); figs = []; big = null; };
  const dots = (n) => '●'.repeat(n) + '○'.repeat(3 - n);
  const meta = (ex) => [ex.location.map((l) => LOC[l]).join(' / '), ex.equipment, 'קושי ' + dots(ex.difficulty),
    WA.isCompound(ex) ? 'מורכב' : 'מבודד'].join(' · ');

  function chips(ex) {
    return ['primary', 'secondary', 'stabilizer'].map((lv) =>
      ex.muscles[lv].map((r) => '<span class="chip c-' + lv + '">' + esc(WA.regions[r]) + '</span>').join('')
    ).join('');
  }

  function showList() {
    $('ex-list').innerHTML = WA.exercises.map((ex) =>
      '<li><a class="ex" href="#ex-' + ex.id + '">' +
      '<span class="thumb"><svg id="th-' + ex.id + '" aria-hidden="true"></svg></span>' +
      '<span class="ex-text"><b>' + esc(ex.name) + '</b><small>' + esc(meta(ex)) + '</small>' +
      '<span class="chips">' + chips(ex) + '</span></span></a></li>'
    ).join('');
    figs = WA.exercises.map((ex) => WA.figure($('th-' + ex.id), ex, { autoplay: !reduced, lite: true }));
  }

  function showDetail(ex) {
    $('d-name').textContent = ex.name;
    $('d-meta').textContent = meta(ex);
    $('d-instr').textContent = ex.instructions;
    $('d-cues').innerHTML = ex.cues.map((c) => '<li>' + esc(c) + '</li>').join('');
    $('d-mistake').textContent = ex.mistake;
    $('d-variants').textContent = 'קלה יותר: ' + ex.easier + ' · קשה יותר: ' + ex.harder;
    $('d-yt').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(ex.yt);
    $('d-muscles').innerHTML = ['primary', 'secondary', 'stabilizer'].map((lv) =>
      '<div class="mrow"><span class="lvl">' + LEVEL[lv] + '</span><span class="chips">' +
      ex.muscles[lv].map((r) => '<span class="chip c-' + lv + '">' + esc(WA.regions[r]) +
        ' <small>(' + esc(WA.groupOf(r).name) + ')</small></span>').join('') + '</span></div>'
    ).join('');

    big = WA.figure($('d-svg'), ex, { autoplay: !reduced, onBox: (ar) => $('stage').style.setProperty('--ar', Math.min(1.5, Math.max(0.9, ar))) });
    figs = [big];
    $('c-play').textContent = big.playing ? 'עצור' : 'הפעל';
    document.querySelectorAll('[data-speed]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.speed === '1'));

    const views = ex.rig.views;
    $('c-view').hidden = views.length < 2;
    $('c-view').innerHTML = views.map((v, i) =>
      '<button type="button" data-view="' + v + '" aria-pressed="' + (i === 0) + '">' + VIEW[v] + '</button>').join('');
    hiddenNote(ex, views[0]);
  }

  function hiddenNote(ex, view) {
    const hid = WA.hiddenIn(view, ex);
    $('d-hidden').hidden = !hid.length;
    $('d-hidden').textContent = hid.length ? 'לא רואים במבט ' + VIEW[view] + ': ' + hid.map((r) => WA.regions[r]).join(', ') + '.' : '';
  }

  function route() {
    stopAll();
    const h = location.hash.slice(1);
    const ex = h.indexOf('ex-') === 0 ? WA.byId(h.slice(3)) : null;
    const tab = h === 'checks' ? 'checks' : 'demos';
    $('demos').hidden = !(tab === 'demos' && !ex);
    $('detail').hidden = !ex;
    $('checks').hidden = tab !== 'checks';
    $('t-demos').setAttribute('aria-current', tab === 'demos' ? 'page' : 'false');
    $('t-checks').setAttribute('aria-current', tab === 'checks' ? 'page' : 'false');
    if (ex) showDetail(ex);
    else if (tab === 'demos') showList();
    window.scrollTo(0, 0);
  }

  // שליטה באנימציה הגדולה
  $('c-play').addEventListener('click', () => {
    if (!big) return;
    $('c-play').textContent = big.toggle() ? 'עצור' : 'הפעל';
  });
  document.querySelector('.controls').addEventListener('click', (e) => {
    const s = e.target.closest('[data-speed]');
    if (s && big) {
      big.speed(+s.dataset.speed);
      document.querySelectorAll('[data-speed]').forEach((b) => b.setAttribute('aria-pressed', b === s));
    }
    const v = e.target.closest('[data-view]');
    if (v && big) {
      big.view(v.dataset.view);
      document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b === v));
      hiddenNote(WA.byId(location.hash.slice(4)), v.dataset.view);
    }
  });

  // הסבר על שלוש הרמות
  $('help-list').innerHTML = WA.levels.map((l) => '<dt><i class="sw s' + (WA.levels.indexOf(l) + 1) + '"></i>' + l.name + '</dt><dd>' + l.text + '</dd>').join('');
  const help = (open) => { $('help').hidden = !open; if (open) $('help-close').focus(); };
  $('c-help').addEventListener('click', () => help(true));
  $('help-close').addEventListener('click', () => help(false));
  $('help').addEventListener('click', (e) => { if (e.target.id === 'help') help(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') help(false); });

  addEventListener('hashchange', route);
  WA.initChecks();
  route();
}
