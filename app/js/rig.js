// השלד: אורכי המקטעים, חישוב מיקום המפרקים בתנוחה, IK לזרועות ומעבר חלק בין תנוחות.
// הקואורדינטות בעולם: x קדימה, y למעלה, z לצד (למבט מלפנים ומאחור).
window.WA = window.WA || {};

(function () {
  var L = { foot: 14, shin: 45, thigh: 45, torso: 55, neck: 18, headR: 10, upper: 32, fore: 30, hand: 7 };
  var D2R = Math.PI / 180;

  function V(a, l) { return [l * Math.cos(a * D2R), l * Math.sin(a * D2R)]; }
  function add(p, v) { return [p[0] + v[0], p[1] + v[1]]; }
  function sub(p, v) { return [p[0] - v[0], p[1] - v[1]]; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); }

  // מעבר חלק בין שתי תנוחות: כל שדה מספרי (גם בתוך מערכים ואובייקטים) מתערבב.
  function mix(a, b, t) {
    if (typeof a === 'number') return lerp(a, typeof b === 'number' ? b : a, t);
    if (Array.isArray(a)) return a.map(function (v, i) { return mix(v, b[i], t); });
    if (a && typeof a === 'object') {
      var o = {};
      Object.keys(a).forEach(function (k) { o[k] = b && k in b ? mix(a[k], b[k], t) : a[k]; });
      return o;
    }
    return a;
  }

  // זרוע בשני מקטעים שמגיעה לנקודת יעד (IK). bend קובע לאיזה צד המרפק מתכופף.
  function ik(S, T, l1, l2, bend) {
    var dx = T[0] - S[0], dy = T[1] - S[1];
    var d = Math.hypot(dx, dy);
    d = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(l1 + l2 - 0.01, d));
    var base = Math.atan2(dy, dx);
    var a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
    var ea = base + bend * a;
    var E = [S[0] + l1 * Math.cos(ea), S[1] + l1 * Math.sin(ea)];
    var Tc = [S[0] + d * Math.cos(base), S[1] + d * Math.sin(base)];
    var u = [Tc[0] - E[0], Tc[1] - E[1]], ul = Math.hypot(u[0], u[1]) || 1;
    return { elbow: E, wrist: [E[0] + u[0] / ul * l2, E[1] + u[1] / ul * l2] };
  }

  // מחשב את מיקום כל המפרקים בתנוחה (מבט מהצד).
  function solve(rig, p) {
    var j = {}, at = p.at || rig.at;   // p.at: העוגן זז (למשל בקפיצה)
    if (rig.anchor === 'toe') {
      j.toe = at; j.ankle = sub(j.toe, V(p.foot, L.foot));
      j.knee = sub(j.ankle, V(p.shin, L.shin)); j.hip = sub(j.knee, V(p.thigh, L.thigh));
    } else if (rig.anchor === 'ankle') {
      j.ankle = at; j.toe = add(j.ankle, V(p.foot, L.foot));
      j.knee = sub(j.ankle, V(p.shin, L.shin)); j.hip = sub(j.knee, V(p.thigh, L.thigh));
    } else if (rig.anchor === 'knee') {
      j.knee = at; j.hip = sub(j.knee, V(p.thigh, L.thigh));
      j.ankle = add(j.knee, V(p.shin, L.shin)); j.toe = add(j.ankle, V(p.foot, L.foot));
    } else {
      j.hip = at; j.knee = add(j.hip, V(p.thigh, L.thigh));
      j.ankle = add(j.knee, V(p.shin, L.shin)); j.toe = add(j.ankle, V(p.foot, L.foot));
    }
    j.shoulder = add(j.hip, V(p.torso, L.torso));
    if (p.shrug) j.shoulder = add(j.shoulder, V(p.torso, p.shrug));   // הרמת כתפיים (שראג)
    j.head = add(j.shoulder, V(p.head == null ? p.torso : p.head, L.neck));
    if (rig.arms === 'ik') {
      var r = ik(j.shoulder, p.wrist, L.upper, L.fore, rig.bend || -1);
      j.elbow = r.elbow; j.wrist = r.wrist;
    } else {
      j.elbow = add(j.shoulder, V(p.upper, L.upper));
      j.wrist = add(j.elbow, V(p.fore, L.fore));
    }
    // רגל וזרוע רחוקות בזוויות משלהן (לאנג', ציפור-כלב וכו'). מה שלא הוגדר נשאר כמו בצד הקרוב.
    if (p.far) {
      var f = p.far, g = function (k) { return f[k] == null ? p[k] : f[k]; }, J = {};
      J.knee = add(j.hip, V(g('thigh'), L.thigh));
      J.ankle = add(J.knee, V(g('shin'), L.shin));
      J.toe = add(J.ankle, V(g('foot'), L.foot));
      if (f.wrist) {
        var r2 = ik(j.shoulder, f.wrist, L.upper, L.fore, f.bend || rig.bend || -1);
        J.elbow = r2.elbow; J.wrist = r2.wrist;
      } else if (f.upper != null || f.fore != null || rig.arms !== 'ik') {
        J.elbow = add(j.shoulder, V(g('upper'), L.upper));
        J.wrist = add(J.elbow, V(g('fore'), L.fore));
      } else { J.elbow = j.elbow; J.wrist = j.wrist; }
      j.far = J;
    }
    return j;
  }

  // המרחק לצד (z) של מפרק, למבט מלפנים ומאחור. אפשר לשנות אותו בתנוחה (p.lat).
  // far=true: הצד השני במבט מלפנים ומאחור (p.far.lat), לתרגילים לא סימטריים.
  function lat(rig, p, k, far) {
    if (k === 'head') return 0;
    if (far && p.far && p.far.lat && k in p.far.lat) return p.far.lat[k];
    if (p.lat && k in p.lat) return p.lat[k];
    return rig.lat ? rig.lat[k] || 0 : 0;
  }

  WA.rig = { L: L, V: V, add: add, sub: sub, lerp: lerp, ease: ease, mix: mix, ik: ik, solve: solve, lat: lat };
})();
