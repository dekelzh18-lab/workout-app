// דף תרגיל: אנימציה גדולה עם שליטה (מבט, איטי, עצירה), שרירים לפי רמה, ביצוע, גרסאות וסרטון.
(function () {
  var ui = WA.ui, $ = ui.$;
  var VIEW = { side: 'מהצד', front: 'מלפנים', back: 'מאחור', top: 'מלמעלה' };
  var big = null, cur = null;

  $('e-fav').innerHTML = ui.icon.star;
  $('e-block').innerHTML = ui.icon.block;

  function syncButtons() {
    if (!cur) return;
    $('e-fav').setAttribute('aria-pressed', WA.data.isFav(cur.id));
    $('e-block').setAttribute('aria-pressed', WA.data.isBlocked(cur.id));
  }
  WA.data.onChange(syncButtons);
  $('e-fav').addEventListener('click', function () {
    ui.toast(WA.data.toggleFav(cur.id) ? 'נוסף למועדפים' : 'הוסר מהמועדפים');
  });
  $('e-block').addEventListener('click', function () {
    ui.toast(WA.data.toggleBlocked(cur.id) ? 'נחסם: לא ייבחר לאימונים' : 'החסימה הוסרה');
  });

  function setPlayBtn() {
    var p = big && big.playing;
    $('e-play').textContent = p ? '❚❚' : '▶';
    $('e-play').setAttribute('aria-label', p ? 'עצור' : 'הפעל');
  }
  $('e-play').addEventListener('click', function () { if (big) { big.toggle(); setPlayBtn(); } });
  $('e-slow').addEventListener('click', function () {
    var slow = $('e-slow').getAttribute('aria-pressed') !== 'true';
    $('e-slow').setAttribute('aria-pressed', slow);
    if (big) big.speed(slow ? 0.4 : 1);
  });
  $('e-views').addEventListener('click', function (e) {
    var b = e.target.closest('[data-view]');
    if (!b || !big) return;
    big.view(b.dataset.view);
    $('e-views').querySelectorAll('[data-view]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    hiddenNote(b.dataset.view);
  });

  function hiddenNote(view) {
    var hid = WA.hiddenIn(view, cur);
    $('e-hidden').hidden = !hid.length;
    $('e-hidden').textContent = hid.length ? 'לא רואים במבט ' + VIEW[view] + ': ' + hid.map(function (r) { return WA.regions[r]; }).join(', ') + '.' : '';
  }

  // גרסה קלה או קשה: אם יש תרגיל כזה בספרייה, הכרטיס מקשר אליו.
  function variant(label, name) {
    var ex = WA.exercises.find(function (x) { return x.name === name; });
    var inner = '<span>' + label + '</span><b>' + ui.esc(name) + '</b>';
    return ex ? '<a class="var" href="#ex-' + ex.id + '">' + inner + '</a>' : '<div class="var">' + inner + '</div>';
  }

  function show(id) {
    hide();
    cur = WA.byId(id);
    if (!cur) { location.hash = '#library'; return; }
    $('e-name').textContent = cur.name;
    $('e-meta').textContent = ui.exMeta(cur) + ' · ' + (WA.isCompound(cur) ? 'תרגיל מורכב' : 'תרגיל מבודד');
    $('e-muscles').innerHTML = ['primary', 'secondary', 'stabilizer'].filter(function (lv) { return cur.muscles[lv].length; }).map(function (lv) {
      return '<div class="mrow">' + ui.tag(lv, ui.LV[lv][1]) + '<span>' + cur.muscles[lv].map(function (r) { return ui.esc(WA.regions[r]); }).join(', ') + '</span></div>';
    }).join('');
    $('e-instr').textContent = cur.instructions;
    $('e-cues').innerHTML = cur.cues.map(function (c) { return '<li>' + ui.esc(c) + '</li>'; }).join('');
    $('e-mistake').textContent = cur.mistake;
    $('e-variants').innerHTML = variant('קל יותר', cur.easier) + variant('קשה יותר', cur.harder);
    $('e-yt').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(cur.yt);

    var anim = WA.animOf(cur), views = anim.rig.views;
    $('e-soon').hidden = !anim.still;
    $('e-motion').hidden = !!anim.still;
    $('e-views').innerHTML = views.length > 1 ? views.map(function (v, i) {
      return '<button type="button" class="vbtn" data-view="' + v + '" aria-pressed="' + (i === 0) + '">' + VIEW[v] + '</button>';
    }).join('') : '';
    $('e-slow').setAttribute('aria-pressed', 'false');
    big = WA.figure($('e-svg'), cur, {
      autoplay: !ui.reduced && !anim.still,
      onBox: function (ar) { $('e-stage').style.setProperty('--ar', Math.min(1.6, Math.max(0.9, ar))); }
    });
    $('e-svg').setAttribute('aria-label', (anim.still ? 'דמות עם השרירים של: ' : 'אנימציה: ') + cur.name + '. השרירים שעובדים צבועים לפי רמה.');
    setPlayBtn();
    hiddenNote(views[0]);
    syncButtons();
  }
  function hide() { if (big) { big.stop(); big = null; } }

  WA.screens.exercise = { show: show, hide: hide };
})();
