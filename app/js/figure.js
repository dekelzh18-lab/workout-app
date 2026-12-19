// מנוע האנימציה: דמות אנטומית שעוברת בין תנוחות מפתח.
// השלד מגיע מ-rig.js, צורות השרירים מ-anatomy.js. כאן רק מציירים.
// ביצועים: אלמנטי ה-SVG נוצרים פעם אחת לכל מבט, ובכל פריים מתעדכן רק ה-d שלהם.
window.WA = window.WA || {};

(function () {
  var R = WA.rig, L = R.L;
  var NS = 'http://www.w3.org/2000/svg';
  var FAR_SHIFT = [3, 0];   // היד והרגל הרחוקות במבט מהצד, מוזזות מעט כדי לתת עומק
  // עובי השרירים: מכפיל לרוחב של כל מקטע, כדי שהדמות תיראה מחוטבת ולא רזה.
  var BULK = {
    side: { torso: 1.15, neck: 1.25, upper: 1.2, fore: 1.15, hand: 1.1, thigh: 1.4, shin: 1.3, foot: 1.1 },
    fb: { torso: 1.15, neck: 1.2, upper: 1.08, fore: 1.05, hand: 1.1, thigh: 1.35, shin: 1.3, foot: 1.1 }
  };
  var SEG_LEN = { torso: 55, neck: 18, upper: 32, fore: 30, hand: 7, thigh: 45, shin: 45, foot: 14 };

  // הצד הקדמי: בגו ובצוואר סיבוב של 90° עם כיוון השעון, בגפיים נגד כיוון השעון.
  var SIDE_SEGS = {
    torso: ['hip', 'shoulder', -1], neck: ['shoulder', 'head', -1],
    upper: ['shoulder', 'elbow', 1], fore: ['elbow', 'wrist', 1], hand: ['wrist', 'hand', 1],
    thigh: ['hip', 'knee', 1], shin: ['knee', 'ankle', 1], foot: ['ankle', 'toe', 1]
  };
  var LIMB_SEGS = { upper: ['shoulder', 'elbow'], fore: ['elbow', 'wrist'], hand: ['wrist', 'hand'],
    thigh: ['hip', 'knee'], shin: ['knee', 'ankle'], foot: ['ankle', 'toe'] };

  function frame(A, B, n, w) { w = w || 1; return { a: A, du: [B[0] - A[0], B[1] - A[1]], n: [n[0] * w, n[1] * w] }; }
  function dirOf(A, B) {
    var dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy);
    return l < 0.01 ? [0, -1] : [dx / l, dy / l];
  }
  function sideFrame(A, B, sign, w) {
    var d = dirOf(A, B);
    return frame(A, B, sign > 0 ? [-d[1], d[0]] : [d[1], -d[0]], w);
  }
  function withHand(j, rig) {
    var d = dirOf(j.elbow, j.wrist);
    // כף יד פתוחה שוכבת על הרצפה, האצבעות מכוונות קדימה (לכיוון הראש).
    if (rig && rig.hand === 'flat') d = [j.head[0] >= j.hip[0] ? 1 : -1, 0];
    j.hand = [j.wrist[0] + d[0] * L.hand, j.wrist[1] + d[1] * L.hand];
    return j;
  }

  // כל המסגרות (מקטע + צד) של תנוחה במבט מסוים.
  function frames(ex, p, view) {
    var rig = ex.rig, j = withHand(R.solve(rig, p), rig), F = {};
    if (view === 'side') {
      ['near', 'far'].forEach(function (limb) {
        var sh = limb === 'far' ? FAR_SHIFT : [0, 0];
        var src = limb === 'far' && j.far ? Object.assign({}, j, j.far) : j;
        if (src !== j) withHand(src, rig);
        var J = function (k) { return [src[k][0] + sh[0], src[k][1] + sh[1]]; };
        Object.keys(SIDE_SEGS).forEach(function (s) {
          var d = SIDE_SEGS[s];
          F[s + ':' + limb] = sideFrame(J(d[0]), J(d[1]), d[2], BULK.side[s]);
        });
      });
      F['torso:center'] = F['torso:near']; F['neck:center'] = F['neck:near'];
    } else {
      var hy = j.hip[1], sy = j.shoulder[1];
      F['torso:center'] = frame([0, hy], [0, sy], [1, 0], BULK.fb.torso);
      F['neck:center'] = frame([0, sy], [0, j.head[1]], [1, 0], BULK.fb.neck);
      [-1, 1].forEach(function (s) {
        var src = s < 0 && j.far ? Object.assign({}, j, j.far) : j;
        var P = function (k) { return [s * R.lat(rig, p, k === 'hand' ? 'wrist' : k, s < 0), src[k][1]]; };
        var hand = P('wrist'), dw = dirOf(P('elbow'), hand);
        Object.keys(LIMB_SEGS).forEach(function (seg) {
          var a = P(LIMB_SEGS[seg][0]);
          var b = LIMB_SEGS[seg][1] === 'hand' ? [hand[0] + dw[0] * L.hand, hand[1] + dw[1] * L.hand] : P(LIMB_SEGS[seg][1]);
          var d = dirOf(a, b), n = [-d[1], d[0]];
          if (n[0] * s < 0 || (Math.abs(n[0]) < 0.15 && n[1] < 0)) n = [-n[0], -n[1]];
          F[seg + ':' + s] = frame(a, b, n, BULK.fb[seg]);
        });
      });
    }
    // הטיה של כל הדמות (פלאנק צידי, מבט מלמעלה): סיבוב סביב pivot ואז הזזה ב-shift.
    // בשכיבה על הבטן התנוחות נכתבות כמו בעמידה (למעלה = לכיוון הראש), והדמות מסובבת ב-tilt: -90.
    var tilt = p.tilt != null ? p.tilt : rig.tilt || 0;
    if (tilt) {
      var c = Math.cos(tilt * Math.PI / 180), sn = Math.sin(tilt * Math.PI / 180);
      var pv = rig.pivot || [0, 0], sh2 = rig.shift || [0, 0];
      var rot = function (v) { return [v[0] * c - v[1] * sn, v[0] * sn + v[1] * c]; };
      var pt = function (q) { var r = rot([q[0] - pv[0], q[1] - pv[1]]); return [r[0] + pv[0] + sh2[0], r[1] + pv[1] + sh2[1]]; };
      Object.keys(F).forEach(function (k) { var f = F[k]; F[k] = { a: pt(f.a), du: rot(f.du), n: rot(f.n) }; });
      if (view === 'side') Object.keys(j).forEach(function (k) { if (Array.isArray(j[k])) j[k] = pt(j[k]); });
    }
    return { F: F, j: j };
  }

  function map(f, u, v, m) {
    v *= m || 1;
    return [f.a[0] + f.du[0] * u + f.n[0] * v, -(f.a[1] + f.du[1] * u + f.n[1] * v)];
  }
  // מסלול חלק וסגור דרך הנקודות (Catmull-Rom → Bezier).
  function smooth(P) {
    var n = P.length, f = function (x) { return x.toFixed(2); };
    var d = 'M' + f(P[0][0]) + ' ' + f(P[0][1]);
    for (var i = 0; i < n; i++) {
      var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return d + 'Z';
  }
  // מסלול פתוח (לקווי פרט): קו ישר לשתי נקודות, עקומה ריבועית לשלוש, Catmull-Rom ליותר.
  function smoothOpen(P) {
    var f = function (x) { return x.toFixed(2); };
    var d = 'M' + f(P[0][0]) + ' ' + f(P[0][1]);
    if (P.length === 2) return d + 'L' + f(P[1][0]) + ' ' + f(P[1][1]);
    if (P.length === 3) return d + 'Q' + f(2 * P[1][0] - (P[0][0] + P[2][0]) / 2) + ' ' + f(2 * P[1][1] - (P[0][1] + P[2][1]) / 2) + ' ' + f(P[2][0]) + ' ' + f(P[2][1]);
    for (var i = 0; i < P.length - 1; i++) {
      var p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)];
      d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return d;
  }
  // קווי סיבים: 3 קווים מעוקלים לאורך הציר הארוך של השריר (בקואורדינטות מקומיות).
  function fiberLines(pts, seg) {
    var len = SEG_LEN[seg] || 30, cu = 0, cv = 0;
    var u0 = 9, u1 = -9, v0 = 99, v1 = -99;
    pts.forEach(function (p) { cu += p[0]; cv += p[1]; u0 = Math.min(u0, p[0]); u1 = Math.max(u1, p[0]); v0 = Math.min(v0, p[1]); v1 = Math.max(v1, p[1]); });
    cu /= pts.length; cv /= pts.length;
    var alongU = (u1 - u0) * len >= (v1 - v0);
    var out = [];
    [-0.5, 0, 0.5].forEach(function (k) {
      if (alongU) {
        var h = (v1 - v0) / 2, du = (u1 - u0) * 0.32;
        out.push([[cu - du, cv + k * h * 0.45], [cu, cv + k * h * 0.85], [cu + du, cv + k * h * 0.45]]);
      } else {
        var hu = (u1 - u0) / 2, dv = (v1 - v0) * 0.32;
        out.push([[cu + k * hu * 0.45, cv - dv], [cu + k * hu * 0.85, cv], [cu + k * hu * 0.45, cv + dv]]);
      }
    });
    return out;
  }
  function fiberPath(lines, f, m) {
    return lines.map(function (l) {
      var P = l.map(function (q) { return map(f, q[0], q[1], m); });
      return 'M' + P[0][0].toFixed(2) + ' ' + P[0][1].toFixed(2) + 'Q' + P[1][0].toFixed(2) + ' ' + P[1][1].toFixed(2) + ' ' + P[2][0].toFixed(2) + ' ' + P[2][1].toFixed(2);
    }).join('');
  }

  // רשימת כל הצורות שמציירים במבט, לפי הסדר: { key (מסגרת), pts, kind, region, m (שיקוף), far }.
  // אחרי כל צללית נכנסת שכבת הצללה (kind: shade) באותה צורה, כדי לתת לאיבר נפח:
  //   לצללית של איבר: אחרי השריר האחרון שלו, כך שגם השרירים מוצללים.
  //   לפנים ולנעל: מיד אחריהן, לפני העיניים, השיער והשרוכים.
  var DETAIL = { ln: 1, feat: 1, hair: 1, skin: 1, sole: 1 };
  // מבט מלמעלה (שכיבה על הבטן) = מבט מאחור, מסובב ב-90°.
  function AV(view) { return view === 'top' ? 'back' : view; }
  function instances(view, ex) {
    var out = [], hand = ex.rig.hand || 'fist';
    WA.anatomy[AV(view)].forEach(function (part, pi) {
      var keys = part.limb === 'both' ? ['-1', '1'] : [part.limb];
      keys.forEach(function (k) {
        var arr = [];
        // קבוצה = חלק גוף שמקבל קו מתאר אחד משותף (בלי תפרים בין המקטעים שלו). הגו והראש הם קבוצה אחת.
        var grp = part.limb === 'center' || part.join ? 'center' : pi + ':' + k;
        part.items.forEach(function (it) {
          if (it.hand && it.hand !== hand) return;
          var mirrors = it.pair ? [1, -1] : [1];
          mirrors.forEach(function (m) {
            arr.push({ key: it.seg + ':' + k, seg: it.seg, pts: it.pts, kind: it.kind, region: it.region, open: it.open, m: m, far: k === 'far', grp: grp });
          });
        });
        var adds = [];
        arr.forEach(function (it, i) {
          if (it.kind !== 'base' && it.kind !== 'face' && it.kind !== 'shoe') return;
          var at = i;
          if (it.kind === 'base') arr.forEach(function (o, j) { if (o.seg === it.seg && (o.kind === 'base' || o.kind === 'mu')) at = j; });
          var w = 0;
          it.pts.forEach(function (p) { w = Math.max(w, Math.abs(p[1])); });
          adds.push({ at: at, inst: { key: it.key, seg: it.seg, pts: it.pts, kind: 'shade', m: it.m, far: it.far, w: w, grp: it.grp } });
        });
        adds.sort(function (a, b) { return b.at - a.at; }).forEach(function (a) { arr.splice(a.at + 1, 0, a.inst); });
        out = out.concat(arr);
      });
    });
    return out;
  }
  // כיוון האור על המסך (מלמעלה-משמאל). שכבת ההצללה מתחילה בצד המואר ונגמרת בצד הכהה.
  var LIGHT = [-0.55, -0.83];
  var SHADE_STOPS = [[0, '#fff', 0.3], [0.2, '#fff', 0], [0.55, '#000', 0], [0.86, '#000', 0.3], [1, '#000', 0.16]];
  var figN = 0;

  // אביזרים קבועים (רצפה, מזרן, ספסל, מכונה) ונקודות לחישוב גבולות הציור.
  function ln(A, B, cls, w) {
    return '<line class="' + cls + '" x1="' + A[0].toFixed(2) + '" y1="' + (-A[1]).toFixed(2) +
      '" x2="' + B[0].toFixed(2) + '" y2="' + (-B[1]).toFixed(2) + '" stroke-width="' + w + '"/>';
  }
  // props: מחרוזת ('mat', 'floor', 'row') או רשימה שיכולה לכלול גם קופסאות { box: [x, y, רוחב, גובה] }
  // (כיסא, שולחן, קיר, מדרגה). הקופסאות מצוירות רק במבט מהצד.
  function props(ex, view, j, p) {
    var list = [].concat(ex.rig.props || []), s = '', pts = [];
    var kind = list.filter(function (k) { return typeof k === 'string'; })[0];
    if (view === 'top') return { svg: '', pts: [] };   // מבט מלמעלה: בלי רצפה וצל
    // צל רך על הרצפה מתחת לדמות (רק בציור, לא בחישוב הגבולות).
    if (j && !(ex.rig.tilt && view !== 'side')) {
      var xs = view === 'side' ? [j.toe[0], j.ankle[0], j.hip[0], j.shoulder[0], j.wrist[0]] : [-26, 26];
      var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs);
      s += '<ellipse class="fshadow" cx="' + ((x0 + x1) / 2).toFixed(1) + '" cy="0" rx="' + ((x1 - x0) / 2 + 10).toFixed(1) + '" ry="2.6"/>';
    }
    if (kind === 'mat' && view === 'side') {
      var mx = ex.rig.mat || [-14, 176];   // הקצוות של המזרן (ברירת מחדל: שכיבות סמיכה)
      s += '<rect class="mat" x="' + mx[0] + '" y="0" width="' + (mx[1] - mx[0]) + '" height="3" rx="1.5"/>';
      pts.push([mx[0], -3], [mx[1], 0]);
    }
    if (kind === 'row' && view === 'side') {
      s += '<rect class="prop" x="-28" y="-36" width="56" height="8" rx="2"/>' +
        '<rect class="prop" x="-4" y="-28" width="8" height="28"/>' +
        '<rect class="prop" x="88" y="-50" width="5" height="40" rx="2"/>' +
        '<rect class="prop" x="150" y="-130" width="10" height="130" rx="2"/>' +
        '<circle class="prop" cx="150" cy="-80" r="5"/>';
      if (j) s += ln(j.wrist, [146, 80], 'cable', 1.2);
      pts.push([-28, 0], [160, 130]);
    }
    if (kind === 'row' && view !== 'side') {
      s += '<rect class="prop" x="-30" y="-36" width="60" height="8" rx="2"/><rect class="prop" x="-4" y="-28" width="8" height="28"/>';
      pts.push([-30, 0], [30, 36]);
    }
    // מוט מתח: מהצד רואים את החתך שלו (עיגול), מלפנים ומאחור את כל המוט ואת משקוף הדלת.
    list.forEach(function (k) {
      if (!k.bar) return;
      var b = k.bar;
      if (view !== 'side') s += '<rect class="prop" x="-58" y="' + (-b[1] - 14) + '" width="6" height="' + (b[1] + 14) + '"/>' +
        '<rect class="prop" x="52" y="' + (-b[1] - 14) + '" width="6" height="' + (b[1] + 14) + '"/>' +
        ln([-56, b[1]], [56, b[1]], 'barl', 4.5);
      pts.push([view === 'side' ? b[0] - 4 : -58, b[1] + (view === 'side' ? 4 : 14)]);
    });
    if (j) s += bands(ex, view, j, p, true);
    // כבלים: הקו מאחורי הגוף, והגלגלת בנקודת העוגן.
    (ex.rig.cables || []).forEach(function (c) {
      if (view === 'top') return;
      // only: כבל ליד אחת (1 הקרובה, 1- הרחוקה). מלפנים, fb הוא אז נקודה אחת בלי שיקוף.
      var fb = c.fb || c.from;
      var from = view === 'side' ? [c.from] : c.only ? [fb] : [[-fb[0], fb[1]], [fb[0], fb[1]]];
      from.forEach(function (f, i) {
        if (j) {
          var to = view === 'side' ? [jointAt(ex, view, j, p, c.to || 'grip', c.only || 1)] : [jointAt(ex, view, j, p, c.to || 'grip', c.only || (i ? 1 : -1))];
          if (view === 'side' && c.both) to.push(jointAt(ex, view, j, p, c.to || 'grip', -1));
          to.forEach(function (t) { s += ln(f, t, 'cable', 1.2); });
        }
        s += '<circle class="pulley" cx="' + f[0] + '" cy="' + (-f[1]) + '" r="4"/>';
        pts.push([f[0] - 5, f[1] + 5]);
      });
    });
    s += statics(list, false, pts, view);
    if (j) s += gear(ex, view, j, p, 'back').svg;
    s += '<line class="floor" x1="-400" y1="' + (kind === 'mat' && view === 'side' ? 3 : 0) + '" x2="400" y2="' + (kind === 'mat' && view === 'side' ? 3 : 0) + '"/>';
    return { svg: s, pts: pts };
  }
  // קופסאות ({ box: [x, y, רוחב, גובה] }) ומצולעים ({ poly: [[x, y], ...] }), במבט מהצד.
  // views: באילו מבטים לצייר (ברירת מחדל ['side']; מלפנים x הוא המרחק לצד).
  // fg: מצויר מעל הדמות (כרית ירכיים בפולי עליון). cls: מחלקה אחרת במקום prop.
  function statics(list, fg, pts, view) {
    var s = '';
    list.forEach(function (k) {
      if (typeof k !== 'object' || !!k.fg !== fg || (k.views || ['side']).indexOf(view) < 0) return;
      var cls = k.cls || 'prop';
      if (k.box) {
        var b = k.box;
        s += '<rect class="' + cls + '" x="' + b[0] + '" y="' + (-(b[1] + b[3])) + '" width="' + b[2] + '" height="' + b[3] + '" rx="' + (k.r == null ? 1.5 : k.r) + '"/>';
        if (pts) pts.push([b[0], b[1]], [b[0] + b[2], b[1] + b[3]]);
      }
      if (k.poly) {
        s += poly(k.poly, cls);
        if (pts) k.poly.forEach(function (q) { pts.push([q[0], q[1]]); });
      }
    });
    return s;
  }
  function poly(P, cls) {
    return '<polygon class="' + cls + '" points="' + P.map(function (q) { return q[0].toFixed(2) + ',' + (-q[1]).toFixed(2); }).join(' ') + '"/>';
  }
  function circ(c, r, cls) {
    return '<circle class="' + cls + '" cx="' + c[0].toFixed(2) + '" cy="' + (-c[1]).toFixed(2) + '" r="' + r + '"/>';
  }
  // מלבן סביב מרכז c: חצי אורך a לאורך הכיוון u, וחצי רוחב b בניצב לו.
  function quad(c, u, a, b) {
    var n = [-u[1], u[0]];
    return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(function (k) {
      return [c[0] + u[0] * a * k[0] + n[0] * b * k[1], c[1] + u[1] * a * k[0] + n[1] * b * k[1]];
    });
  }

  // אביזרים שזזים עם מפרק: rig.gear = [{ on, shape, r, off, z, grip, half, w, h, angle, cls }].
  //   on: שם מפרק, או 'grip' (נקודת האחיזה, קצת אחרי שורש כף היד).
  //   shape: plate (מוט עם צלחות), db (משקולת יד), bar (מוט בלי צלחות), pad (כרית עגולה), rect (מלבן בזווית angle).
  //   מהצד: מוט נראה כצלחת עגולה, משקולת כעיגול (או בפרופיל כש-grip: 'neutral'). מלפנים ומאחור: מוט אופקי בין הידיים.
  //   z: 'front' או 'back' (מעל הדמות או מאחוריה). ברירת מחדל: הצד הקרוב מעל, הרחוק מאחור, ובמבט מאחור הכול מאחור.
  function gear(ex, view, j, p, layer) {
    var out = { svg: '', pts: [] };
    if (view === 'top') return out;
    (ex.rig.gear || []).forEach(function (g) {
      var on = g.on || 'grip', off = g.off || [0, 0];
      // off: הזזה קבועה (מלפנים ומאחור x משתקף לכל צד). rel: [לאורך, לרוחב] ביחס לכיוון המקטע from→on (כרית על השוק).
      var at = function (s) {
        var q = jointAt(ex, view, j, p, on, s), mx = view === 'side' ? 1 : s;
        q = [q[0] + off[0] * mx, q[1] + off[1]];
        if (g.rel && g.from) {
          var d = dirOf(jointAt(ex, view, j, p, g.from, s), jointAt(ex, view, j, p, on, s));
          q = [q[0] + d[0] * g.rel[0] - d[1] * g.rel[1], q[1] + d[1] * g.rel[0] + d[0] * g.rel[1]];
        }
        return q;
      };
      var zOf = function (s) { return g.z || (view === 'back' || s < 0 ? 'back' : 'front'); };
      var put = function (s, svg, ext) {
        if (g.only && s !== g.only) return;   // only: רק ביד אחת (1 הקרובה, 1- הרחוקה)
        if (!layer || zOf(s) === layer) out.svg += svg;
        ext.forEach(function (q) { out.pts.push(q); });
      };
      var box = function (c, r) { return [[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]]; };
      var fore = function (s) { return dirOf(jointAt(ex, view, j, p, 'elbow', s), jointAt(ex, view, j, p, 'wrist', s)); };
      if (view === 'side') {
        if (g.shape === 'plate') { var c = at(1), r = g.r || 22.5; put(1, circ(c, r, 'plate') + circ(c, r * 0.62, 'plate2') + circ(c, 2.6, 'hub'), box(c, r)); }
        if (g.shape === 'bar') { var cb = at(1); put(1, circ(cb, g.r || 2.6, 'bar'), box(cb, 3)); }
        if (g.shape === 'knob') { var ck = at(g.only || 1); put(g.only || 1, circ(ck, g.r || 2.6, 'bar'), box(ck, 3)); }
        if (g.shape === 'pad') { var cp = at(1); put(1, circ(cp, g.r || 6, 'pad'), box(cp, g.r || 6)); }
        if (g.shape === 'rect') {
          var a = (g.angle || 0) * Math.PI / 180, P = quad(at(1), [Math.cos(a), Math.sin(a)], (g.w || 40) / 2, (g.h || 5) / 2);
          put(1, poly(P, g.cls || 'prop'), P);
        }
      }
      if (view !== 'side' && (g.shape === 'knob' || g.shape === 'rect')) {
        [-1, 1].forEach(function (s) {
          if (g.shape === 'knob') put(s, circ(at(s), g.r || 2.6, 'bar'), box(at(s), 3));
          else {
            var a2 = (g.angle || 0) * Math.PI / 180, P4 = quad(at(s), [Math.cos(a2), Math.sin(a2)], (g.w || 40) / 2, (g.h || 5) / 2);
            put(s, poly(P4, g.cls || 'prop'), P4);
          }
        });
      }
      if (view === 'side') {
        if (g.shape === 'db') [1, -1].forEach(function (s) { put(s, dbell(at(s), fore(s), g, true), box(at(s), 10)); });
      } else {
        if (g.shape === 'plate' || g.shape === 'bar') {
          var A = at(-1), B = at(1), mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = dirOf(A, B), h = g.half || (g.shape === 'plate' ? 66 : 50);
          var s1 = ln([mid[0] - u[0] * h, mid[1] - u[1] * h], [mid[0] + u[0] * h, mid[1] + u[1] * h], 'barl', 3);
          var ext = [[mid[0] - h, mid[1]], [mid[0] + h, mid[1]]];
          if (g.shape === 'plate') [-1, 1].forEach(function (k) {
            var P2 = quad([mid[0] + u[0] * (h - 10) * k, mid[1] + u[1] * (h - 10) * k], u, 3.5, g.r || 22.5);
            s1 += poly(P2, 'plate'); ext = ext.concat(P2);
          });
          put(1, s1, ext);
        }
        if (g.shape === 'db') [-1, 1].forEach(function (s) { put(s, dbell(at(s), fore(s), g, false), box(at(s), 10)); });
        if (g.shape === 'pad') {
          var L2 = at(-1), R2 = at(1), r2 = g.r || 6, P3 = [[L2[0] - 6, L2[1] - r2], [R2[0] + 6, R2[1] - r2], [R2[0] + 6, R2[1] + r2], [L2[0] - 6, L2[1] + r2]];
          put(1, poly(P3, 'pad'), P3);
        }
      }
    });
    return out;
  }
  // משקולת יד: עיגול כשהציר שלה מכוון אל הצופה, או פרופיל (ידית ושתי צלחות) בניצב לאמה.
  // מהצד, אחיזה רגילה = עיגול, ואחיזה ניטרלית (פטישים) = פרופיל. מלפנים, ההפך.
  function dbell(c, fore, g, side) {
    var round = g.axis == null && (side ? g.grip !== 'neutral' : g.grip === 'neutral');
    if (round) return circ(c, g.r || 8, 'dbell') + circ(c, 2, 'hub');
    // axis: זווית קבועה לציר המשקולת (משקולת אנכית בסקוואט גביע).
    var u = g.axis != null ? [Math.cos(g.axis * Math.PI / 180), Math.sin(g.axis * Math.PI / 180)] : [-fore[1], fore[0]];
    return poly(quad(c, u, 7, 1.6), 'dbh') + poly(quad([c[0] + u[0] * 8, c[1] + u[1] * 8], u, 2.6, 7.5), 'dbell') +
      poly(quad([c[0] - u[0] * 8, c[1] - u[1] * 8], u, 2.6, 7.5), 'dbell');
  }

  // ידית בקצה הכבל: מצוירת מעל הידיים.
  function handle(ex, view, j, p) {
    var s = bands(ex, view, j, p, false);
    s += statics([].concat(ex.rig.props || []), true, null, view);
    s += gear(ex, view, j, p, 'front').svg;
    // מהצד, חתך המוט מצויר מעל כפות הידיים, כך שרואים שהן אוחזות בו.
    if (view === 'side') [].concat(ex.rig.props || []).forEach(function (k) {
      if (k.bar) s += '<circle class="bar" cx="' + k.bar[0] + '" cy="' + (-k.bar[1]) + '" r="2.6"/>';
    });
    if (ex.rig.props !== 'row') return s;
    // במבט מאחור הידית מול הגוף ולכן מוסתרת.
    if (view !== 'side') return s;
    return s + ln([j.wrist[0], j.wrist[1] - 6], [j.wrist[0], j.wrist[1] + 6], 'handle', 3);
  }

  // מיקום מפרק לציור אביזרים: מהצד (הצד הרחוק מוזז קצת), או מלפנים/מאחור (s = 1 או 1-).
  function jointAt(ex, view, j, p, name, s) {
    var src = s < 0 && j.far ? Object.assign({}, j, j.far) : j;
    if (name === 'grip') {
      var w = jointAt(ex, view, j, p, 'wrist', s), d = dirOf(jointAt(ex, view, j, p, 'elbow', s), w);
      return [w[0] + d[0] * L.hand * 0.55, w[1] + d[1] * L.hand * 0.55];
    }
    if (name === 'foot') {
      var a = jointAt(ex, view, j, p, 'ankle', s), t = jointAt(ex, view, j, p, 'toe', s);
      return [(a[0] + t[0]) / 2, (a[1] + t[1]) / 2];
    }
    if (view === 'side') return s < 0 ? [src[name][0] + FAR_SHIFT[0], src[name][1] + FAR_SHIFT[1]] : src[name];
    return [s * R.lat(ex.rig, p, name, s < 0), src[name][1]];
  }
  // גומיות: rig.bands = [{ a, b, fb, behind }]. a/b: נקודה [x, y] או שם מפרק ('wrist', 'foot', 'knee'),
  // או 'hands' (גומייה בין שתי הידיים). fb: נקודת העוגן במבט מלפנים ומאחור ([x, y], משוכפלת לשני הצדדים).
  // behind: הגומייה מצוירת מאחורי הגוף (עוגן שנמצא מאחורי המתאמן).
  function bands(ex, view, j, p, behind) {
    var out = '';
    (ex.rig.bands || []).forEach(function (b) {
      if (!!b.behind !== behind || !j) return;
      if (b.a === 'hands') {
        out += view === 'side' ? '' : ln(jointAt(ex, view, j, p, 'wrist', -1), jointAt(ex, view, j, p, 'wrist', 1), 'band', 2.2);
        return;
      }
      (view === 'side' ? [1, -1] : [-1, 1]).forEach(function (s) {
        var pt = function (q) {
          if (typeof q === 'string') return jointAt(ex, view, j, p, q, s);
          if (view === 'side') return q;
          var f = b.fb || [0, q[1]];
          return [s * f[0], f[1]];
        };
        out += ln(pt(b.a), pt(b.b), 'band' + (view === 'side' && s < 0 ? ' far' : ''), 2.2);
      });
    });
    return out;
  }

  function levels(ex) {
    var lv = {};
    ['primary', 'secondary', 'stabilizer'].forEach(function (k, i) { ex.muscles[k].forEach(function (r) { lv[r] = 'p' + (i + 1); }); });
    return lv;
  }

  // גבולות הציור: כל נקודות הצלליות בכמה רגעים לאורך המחזור, ועוד האביזרים.
  function bounds(ex, view, list) {
    var xs = [], ys = [0];
    ex.poses.forEach(function (p, i) {
      var q = ex.poses[(i + 1) % ex.poses.length];
      [0, 0.5].forEach(function (t) {
        var m = R.mix(p, q, t), fr = frames(ex, m, view), F = fr.F;
        gear(ex, view, fr.j, m, null).pts.forEach(function (g) { xs.push(g[0]); ys.push(g[1]); });
        list.forEach(function (it) {
          if (it.kind !== 'base' && it.kind !== 'face' && it.kind !== 'shoe' && it.kind !== 'sole' && it.kind !== 'hair') return;
          it.pts.forEach(function (pt) { var P = map(F[it.key], pt[0], pt[1], it.m); xs.push(P[0]); ys.push(-P[1]); });
        });
      });
    });
    props(ex, view, null).pts.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); });
    var x0 = Math.min.apply(0, xs) - 8, x1 = Math.max.apply(0, xs) + 8;
    var y0 = Math.min.apply(0, ys) - 5, y1 = Math.max.apply(0, ys) + 8;
    return [x0, -y1, x1 - x0, y1 - y0].map(function (v) { return v.toFixed(1); }).join(' ');
  }

  WA.hiddenIn = function (view, ex) {
    var vis = WA.visibleIn(view);
    return ex.muscles.primary.concat(ex.muscles.secondary, ex.muscles.stabilizer).filter(function (r) { return !vis[r]; });
  };

  // יוצר אנימציה בתוך אלמנט SVG. מחזיר אובייקט שליטה.
  // opts.lite: בלי קווי סיבים (לתצוגות הממוזערות).
  WA.figure = function (svg, ex, opts) {
    opts = opts || {};
    ex = WA.animOf ? WA.animOf(ex) : ex;   // בלי אנימציה: דמות עומדת עם השרירים של התרגיל
    var state = { view: opts.view || ex.rig.views[0], speed: 1, playing: true, t: 0, last: 0, raf: 0 };
    var cycle = ex.poses.reduce(function (s, p) { return s + p.hold + p.move; }, 0);
    var lv = levels(ex);
    var list = [], propsG, handleG;

    function poseAt(t) {
      t = t % cycle;
      for (var i = 0; i < ex.poses.length; i++) {
        var p = ex.poses[i], q = ex.poses[(i + 1) % ex.poses.length];
        if (t < p.hold) return p;
        t -= p.hold;
        if (t < p.move) return R.mix(p, q, R.ease(t / p.move));
        t -= p.move;
      }
      return ex.poses[0];
    }

    var uid = 'f' + (++figN);
    function build(view) {
      svg.innerHTML = '';
      var defs = document.createElementNS(NS, 'defs');
      svg.appendChild(defs);
      propsG = document.createElementNS(NS, 'g');
      var body = document.createElementNS(NS, 'g'), far = document.createElementNS(NS, 'g');
      body.setAttribute('class', 'body'); far.setAttribute('class', 'far');
      handleG = document.createElementNS(NS, 'g');
      svg.appendChild(propsG); body.appendChild(far); svg.appendChild(body); svg.appendChild(handleG);
      list = instances(view, ex).filter(function (it) {
        return !(opts.lite && (it.kind === 'ln' || it.kind === 'feat' || it.kind === 'eyew'));   // בתצוגה הממוזערת בלי פרטים זעירים
      });
      // לכל קבוצה: שכבת קו מתאר (כל הצלליות שלה בעובי, מאחור), ומעליה המילוי בלי קו.
      // כך רואים רק את קו המתאר החיצוני של הקבוצה, והמפרקים מתחברים בלי תפר.
      var groups = {};
      list.forEach(function (it, i) {
        var G = groups[it.grp];
        if (!G) {
          G = groups[it.grp] = document.createElementNS(NS, 'g');
          var silG = document.createElementNS(NS, 'g');
          G.appendChild(silG); G.sil = silG;
          (it.far ? far : body).appendChild(G);
        }
        if (it.kind === 'base' || it.kind === 'face') {
          it.silEl = document.createElementNS(NS, 'path');
          it.silEl.setAttribute('class', 'sil');
          G.sil.appendChild(it.silEl);
        }
        var el = document.createElementNS(NS, 'path');
        var cls = it.kind === 'mu' ? 'mu' + (it.region && lv[it.region] ? ' ' + lv[it.region] : '') : it.kind;
        el.setAttribute('class', cls);
        if (it.kind === 'shade') {
          var g = document.createElementNS(NS, 'linearGradient');
          g.setAttribute('id', uid + 's' + i);
          g.setAttribute('gradientUnits', 'userSpaceOnUse');
          SHADE_STOPS.forEach(function (st) {
            var stop = document.createElementNS(NS, 'stop');
            stop.setAttribute('offset', st[0]); stop.setAttribute('stop-color', st[1]); stop.setAttribute('stop-opacity', st[2]);
            g.appendChild(stop);
          });
          defs.appendChild(g);
          el.setAttribute('fill', 'url(#' + uid + 's' + i + ')');
          it.grad = g;
        }
        if (it.region) el.setAttribute('data-region', it.region);   // למפת הגוף
        var parent = G;
        parent.appendChild(el);
        it.el = el;
        if (it.kind === 'mu' && !opts.lite) {
          it.fib = document.createElementNS(NS, 'path');
          it.fib.setAttribute('class', 'fib');
          parent.appendChild(it.fib);
          it.lines = fiberLines(it.pts, it.key.split(':')[0]);
        }
      });
      svg.setAttribute('viewBox', bounds(ex, view, list));
    }

    function draw() {
      var p = poseAt(state.t), fr = frames(ex, p, state.view), F = fr.F;
      list.forEach(function (it) {
        var f = F[it.key];
        var P = it.pts.map(function (q) { return map(f, q[0], q[1], it.m); });
        var d = it.open ? smoothOpen(P) : smooth(P);
        it.el.setAttribute('d', d);
        if (it.silEl) it.silEl.setAttribute('d', d);
        if (it.fib) it.fib.setAttribute('d', fiberPath(it.lines, f, it.m));
        if (it.grad) {
          var A = map(f, 0.5, it.w, it.m), B = map(f, 0.5, -it.w, it.m);
          if ((B[0] - A[0]) * LIGHT[0] + (B[1] - A[1]) * LIGHT[1] > 0) { var t = A; A = B; B = t; }
          it.grad.setAttribute('x1', A[0].toFixed(2)); it.grad.setAttribute('y1', A[1].toFixed(2));
          it.grad.setAttribute('x2', B[0].toFixed(2)); it.grad.setAttribute('y2', B[1].toFixed(2));
        }
      });
      var pr = props(ex, state.view, fr.j, p);
      propsG.innerHTML = pr.svg;
      handleG.innerHTML = handle(ex, state.view, fr.j, p);
    }

    function setView(v) {
      state.view = v;
      build(v);
      var b = svg.getAttribute('viewBox').split(' ').map(Number);
      if (opts.onBox && !state.boxed) { state.boxed = true; opts.onBox(b[2] / b[3]); }
      draw();
    }
    function frame(now) {
      if (state.last) state.t += (now - state.last) / 1000 * state.speed;
      state.last = now;
      draw();
      state.raf = state.playing ? requestAnimationFrame(frame) : 0;
    }
    function play() { if (state.raf) return; state.playing = true; state.last = 0; state.raf = requestAnimationFrame(frame); }
    function pause() { state.playing = false; cancelAnimationFrame(state.raf); state.raf = 0; draw(); }

    setView(state.view);
    if (opts.autoplay === false) pause(); else play();

    return {
      play: play, pause: pause,
      toggle: function () { state.playing ? pause() : play(); return state.playing; },
      speed: function (s) { state.speed = s; },
      view: setView,
      seek: function (t) { state.t = t; draw(); },
      cycle: cycle,
      get playing() { return state.playing; },
      stop: function () { pause(); }
    };
  };
})();
