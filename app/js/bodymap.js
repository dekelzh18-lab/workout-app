// מפת גוף: דמות עומדת מלפנים ומאחור, צבועה לפי ציון לכל אזור (0–3).
// הציון הופך ל"תרגיל מדומה" (3 = ראשי, 2 = משני, 1 = מייצב), כך שהצבעים זהים לשאר האפליקציה.
window.WA = window.WA || {};

(function () {
  var LV = { 3: 'primary', 2: 'secondary', 1: 'stabilizer' };
  // המקרא לכל מצב: [ציון, טקסט] מהגבוה לנמוך.
  var LEGENDS = {
    freq: [[3, '3 ומעלה'], [2, 'פעמיים'], [1, 'פעם אחת'], [0, 'לא עבד']],
    // ⁦…⁩ שומרים על סדר המספרים בטקסט מימין לשמאל
    stale: [[3, '10 ימים ומעלה'], [2, '\u20666–9\u2069 ימים'], [1, '\u20663–5\u2069 ימים'], [0, '\u20660–2\u2069 ימים']],
    done: [[3, 'ראשי'], [2, 'משני'], [1, 'מייצב']]
  };

  function fake(scores) {
    var m = { primary: [], secondary: [], stabilizer: [] };
    Object.keys(scores).forEach(function (r) { if (LV[scores[r]]) m[LV[scores[r]]].push(r); });
    return { id: 'map', muscles: m, rig: Object.assign({}, WA.standing.rig, { props: [] }), poses: WA.standing.poses };
  }

  function legend(mode) {
    return LEGENDS[mode].map(function (l) {
      return l[0] ? WA.ui.tag(LV[l[0]], l[1]) : '<span class="tag p0">' + l[1] + '</span>';
    }).join('');
  }

  // root: אלמנט שמקבל את שתי הדמויות והמקרא. scores: { region: 0–3 }. מחזיר פונקציית עצירה.
  WA.bodymap = function (root, scores, mode) {
    var ex = fake(scores);
    root.innerHTML = '<div class="bmap">' +
      '<figure><svg role="img" aria-label="מפת גוף מלפנים"></svg><figcaption>מלפנים</figcaption></figure>' +
      '<figure><svg role="img" aria-label="מפת גוף מאחור"></svg><figcaption>מאחור</figcaption></figure></div>' +
      '<div class="tags bmap-legend">' + legend(mode) + '</div>';
    var svgs = root.querySelectorAll('svg');
    var figs = [WA.figure(svgs[0], ex, { view: 'front', autoplay: false, lite: true }),
      WA.figure(svgs[1], ex, { view: 'back', autoplay: false, lite: true })];
    return function () { figs.forEach(function (f) { f.stop(); }); };
  };
})();
