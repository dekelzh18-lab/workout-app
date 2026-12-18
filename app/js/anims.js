// האנימציות של התרגילים, לפי id. התוכן (הוראות, שרירים וכו') נמצא בקבצי exercises*.js.
// rig + poses מגדירים את האנימציה (ראה figure.js ו-rig.js):
//   זוויות במעלות, 0 = קדימה (ימינה בציור), 90 = למעלה.
//   anchor: המפרק שנשאר במקום (בהונות בשכיבות סמיכה, קרסול בסקוואט, אגן בחתירה).
//   wrist: כשמוגדר, הזרוע מחושבת כך שכף היד תגיע לנקודה הזו (IK).
//   far: זוויות שונות לרגל ולזרוע הרחוקות (תרגילים לא סימטריים, רק במבט מהצד).
//   props: אביזרים. מחרוזת ('mat', 'floor', 'row') או רשימה: ['mat', { chair: 60 }, { wall: -20 }].
//   hold: שניות בתנוחה, move: שניות עד התנוחה הבאה.
// תרגיל בלי אנימציה מקבל דמות עומדת עם השרירים צבועים (WA.animOf), עד שתיבנה לו אנימציה.
window.WA = window.WA || {};

(function () {
  var STAND_LAT = { shoulder: 20, elbow: 21, wrist: 5, hip: 10, knee: 11, ankle: 12, toe: 14 };
  var A = {};

  A.pushup = {
    rig: { anchor: 'toe', at: [0, 0], arms: 'ik', bend: -1, views: ['side'], props: 'mat', hand: 'flat' },
    poses: [
      { foot: -120, shin: 200, thigh: 200, torso: 20, wrist: [140, 0], hold: 0.4, move: 2.0 },
      { foot: -140, shin: 186.5, thigh: 186.5, torso: 6.5, wrist: [140, 0], hold: 0.2, move: 1.0 }
    ]
  };
  A.squat = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side', 'front', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -80, fore: 45, lat: { knee: 11 }, hold: 0.4, move: 1.8 },
      { foot: -30, shin: -115, thigh: -10, torso: 55, head: 72, upper: -115, fore: 15, lat: { knee: 16 }, hold: 0.2, move: 1.2 }
    ]
  };
  A.row = {
    rig: { anchor: 'hip', at: [0, 42], arms: 'ik', bend: -1, views: ['side', 'back'], props: 'row', hand: 'fist',
      lat: { shoulder: 20, elbow: 20, wrist: 5, hip: 10, knee: 12, ankle: 12, toe: 12 } },
    poses: [
      { thigh: 12, shin: -45, foot: 70, torso: 78, wrist: [70, 88], hold: 0.3, move: 1.0 },
      { thigh: 12, shin: -45, foot: 70, torso: 95, wrist: [16, 72], hold: 0.4, move: 1.8 }
    ]
  };

  // ---- בית בלי ציוד ----
  // כיסא במבט מהצד: מושב בגובה 48, x = הקצה הקדמי של המושב, dir = לאיזה צד הכיסא נמשך (1 ימינה, 1- שמאלה).
  function chair(x, dir) {
    var x0 = dir > 0 ? x : x - 40;
    var back = dir > 0 ? x0 + 37 : x0;
    return [{ box: [x0, 44, 40, 4] }, { box: [x0 + 2, 0, 3, 44], r: 1 }, { box: [x0 + 35, 0, 3, 44], r: 1 }, { box: [back, 48, 3, 42], r: 1 }];
  }
  var SIDE_STAND = { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: 'floor', hand: 'fist' };

  A.glute_bridge = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: 'mat', mat: [-135, 25], hand: 'fist' },
    poses: [
      { foot: -30, shin: -70, thigh: 51.7, torso: 180, head: 180, upper: 0, fore: 0, hold: 0.3, move: 1.2 },
      { foot: -30, shin: -85, thigh: 22.5, torso: 202.5, head: 185, upper: 0, fore: 0, hold: 0.8, move: 1.6 }
    ]
  };
  A.reverse_lunge = {
    rig: SIDE_STAND,
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -82, fore: -80,
        far: { thigh: -90, shin: -90, foot: -30 }, hold: 0.4, move: 1.4 },
      { foot: -30, shin: -95, thigh: 0, torso: 85, head: 85, upper: -86, fore: -84,
        far: { thigh: -103, shin: 180, foot: -60 }, hold: 0.3, move: 1.2 }
    ]
  };
  A.bird_dog = {
    rig: { anchor: 'hip', at: [0, 52], arms: 'ik', bend: 1, views: ['side'], props: 'mat', mat: [-75, 135], hand: 'flat' },
    poses: [
      { thigh: -90, shin: 180, foot: 180, torso: 0, head: 5, wrist: [55, 0],
        far: { thigh: -90, shin: 180, foot: 180, wrist: [55, 0] }, hold: 0.4, move: 1.4 },
      { thigh: 180, shin: 180, foot: 185, torso: 0, head: 5, wrist: [55, 0],
        far: { thigh: -90, shin: 180, foot: 180, wrist: [116, 58] }, hold: 1.0, move: 1.4 }
    ]
  };
  A.chair_dip = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side'], props: ['floor'].concat(chair(-60, -1)), hand: 'fist' },
    poses: [
      { foot: -30, shin: -80, thigh: 0, torso: 92, head: 90, wrist: [-62, 50], hold: 0.3, move: 1.6 },
      { foot: -30, shin: -70, thigh: 32.8, torso: 95, head: 92, wrist: [-62, 50], hold: 0.2, move: 1.2 }
    ]
  };
  A.wall_sit = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: ['floor', { box: [-66, 0, 7, 150], r: 0 }], hand: 'fist' },
    poses: [
      { foot: -30, shin: -77.3, thigh: -38.7, torso: 90, head: 90, upper: -88, fore: -86, hold: 0.5, move: 1.5 },
      { foot: -30, shin: -90, thigh: 0, torso: 90, head: 90, upper: 0, fore: 0, hold: 4, move: 1.5 }
    ]
  };
  A.crunch = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: 'mat', mat: [-135, 25], hand: 'fist' },
    poses: [
      { foot: -30, shin: -70, thigh: 51.7, torso: 180, head: 180, upper: 0, fore: 0, hold: 0.3, move: 1.0 },
      { foot: -30, shin: -70, thigh: 51.7, torso: 155, head: 145, upper: -8, fore: -4, hold: 0.5, move: 1.4 }
    ]
  };

  WA.anims = A;

  // דמות עומדת עם הידיים לצד הגוף (מסך הכניסה, ותרגילים שעוד אין להם אנימציה).
  var STAND_RIG = { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT };
  var STAND_POSE = { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -88, fore: -86,
    lat: { knee: 11, elbow: 23, wrist: 24 }, hold: 1, move: 0.01 };
  WA.standing = { id: 'stand', muscles: { primary: [], secondary: [], stabilizer: [] }, rig: STAND_RIG, poses: [STAND_POSE] };

  // מחזיר את מה שהמנוע צריך לצייר: האנימציה של התרגיל, או דמות עומדת עם השרירים שלו.
  // דמות עומדת מתחילה במבט שרואים בו הכי הרבה מהשרירים הראשיים.
  WA.animOf = function (ex) {
    if (ex.rig && ex.poses) return ex;
    var front = WA.visibleIn('front'), score = function (vis) {
      return ex.muscles.primary.filter(function (r) { return vis[r]; }).length;
    };
    var views = score(WA.visibleIn('back')) > score(front) ? ['back', 'front'] : ['front', 'back'];
    return { id: ex.id, muscles: ex.muscles, still: true,
      rig: Object.assign({}, STAND_RIG, { views: views }), poses: [STAND_POSE] };
  };

  // מצמיד את האנימציות לתרגילים (נטען אחרי כל קבצי התרגילים).
  WA.exercises.forEach(function (ex) {
    var a = A[ex.id];
    if (a) { ex.rig = a.rig; ex.poses = a.poses; }
  });
})();

WA.byId = function (id) {
  return WA.exercises.find(function (e) { return e.id === id; });
};
