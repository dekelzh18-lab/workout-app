// האנימציות של התרגילים, לפי id. התוכן (הוראות, שרירים וכו') נמצא בקבצי exercises*.js.
// rig + poses מגדירים את האנימציה (ראה figure.js ו-rig.js):
//   זוויות במעלות, 0 = קדימה (ימינה בציור), 90 = למעלה.
//   anchor: המפרק שנשאר במקום (בהונות בשכיבות סמיכה, קרסול בסקוואט, אגן בחתירה).
//   wrist: כשמוגדר, הזרוע מחושבת כך שכף היד תגיע לנקודה הזו (IK).
//   far: זוויות שונות לרגל ולזרוע הרחוקות (תרגילים לא סימטריים, רק במבט מהצד).
//   props: אביזרים. מחרוזת ('mat', 'floor', 'row') או רשימה: ['mat', { box: [...] }, { poly: [...] }, { bar: [x, y] }].
//   מכון (ב5): rig.gear לאביזרים שזזים עם מפרק (מוט, משקולות, כריות, משטח), rig.cables לכבל עם גלגלת,
//   ועזרים bench/slab/tower/mach למכונות. הפירוט בהערות של gear() ו-statics() ב-figure.js. p.shrug מרים את הכתפיים.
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

  // ---- בית: פלג גוף תחתון ----
  A.sumo_squat = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'side', 'back'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 21, wrist: 5, hip: 10, knee: 20, ankle: 27, toe: 32 } },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -80, fore: 45, lat: { knee: 19 }, hold: 0.4, move: 1.8 },
      { foot: -30, shin: -105, thigh: -15, torso: 72, head: 80, upper: -100, fore: 25, lat: { knee: 31 }, hold: 0.2, move: 1.2 }
    ]
  };
  A.lateral_lunge = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 21, wrist: 5, hip: 10, knee: 11, ankle: 12, toe: 14 } },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -80, fore: 45, lat: { knee: 11, ankle: 12, toe: 14 },
        far: { thigh: -90, shin: -90, lat: { knee: 11, ankle: 12, toe: 14 } }, hold: 0.4, move: 1.4 },
      { foot: -30, shin: -110, thigh: -20, torso: 65, head: 80, upper: -100, fore: 25, lat: { knee: 24, ankle: 24, toe: 26 },
        far: { thigh: -40, shin: -40, lat: { knee: 36, ankle: 62, toe: 66 } }, hold: 0.3, move: 1.2 }
    ]
  };
  A.step_up = {
    rig: { anchor: 'ankle', at: [30, 56], arms: 'fk', views: ['side'], props: ['floor'].concat(chair(14, 1)), hand: 'fist' },
    poses: [
      { foot: -30, shin: -75, thigh: 5, torso: 75, head: 80, upper: -70, fore: -55,
        far: { thigh: -71.4, shin: -93.7, foot: -30, upper: -105, fore: -95 }, hold: 0.3, move: 1.4 },
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -100, fore: -95,
        far: { thigh: -60, shin: -110, foot: -40, upper: -78, fore: -60 }, hold: 0.4, move: 1.4 }
    ]
  };
  A.bulgarian_squat = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: ['floor'].concat(chair(-70, -1)), hand: 'fist' },
    poses: [
      { foot: -30, shin: -93, thigh: -70, torso: 85, head: 88, upper: -85, fore: -82,
        far: { thigh: -126.1, shin: -171.2, foot: 185 }, hold: 0.3, move: 1.6 },
      { foot: -30, shin: -95, thigh: -5, torso: 78, head: 82, upper: -88, fore: -84,
        far: { thigh: -112.5, shin: 125.1, foot: 185 }, hold: 0.2, move: 1.2 }
    ]
  };
  A.jump_squat = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side', 'front'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 22, wrist: 22, hip: 10, knee: 11, ankle: 12, toe: 14 } },
    poses: [
      { at: [0, 8], foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -95, fore: -90, lat: { knee: 11 }, hold: 0.3, move: 0.9 },
      { at: [0, 8], foot: -30, shin: -115, thigh: -10, torso: 55, head: 72, upper: -130, fore: -120, lat: { knee: 16 }, hold: 0.05, move: 0.35 },
      { at: [0, 34], foot: -75, shin: -92, thigh: -90, torso: 92, head: 90, upper: 70, fore: 80, lat: { knee: 11 }, hold: 0.05, move: 0.45 }
    ]
  };
  A.single_leg_bridge = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: 'mat', mat: [-135, 40], hand: 'fist' },
    poses: [
      { foot: -30, shin: -70, thigh: 51.7, torso: 180, head: 180, upper: 0, fore: 0, far: { thigh: 45, shin: 45, foot: 60 }, hold: 0.3, move: 1.2 },
      { foot: -30, shin: -85, thigh: 22.5, torso: 202.5, head: 185, upper: 0, fore: 0, far: { thigh: 22.5, shin: 22.5, foot: 40 }, hold: 0.8, move: 1.6 }
    ]
  };
  A.straight_leg_bridge = {
    rig: { anchor: 'ankle', at: [0, 53], arms: 'fk', views: ['side'], hand: 'fist', mat: [-175, -10],
      props: ['mat'].concat(chair(-14, 1)) },
    poses: [
      { foot: 75, shin: 21, thigh: 26, torso: 180, head: 180, upper: -4, fore: -2, hold: 0.3, move: 1.2 },
      { foot: 75, shin: 10, thigh: 18, torso: 195, head: 182, upper: 10, fore: 6, hold: 0.8, move: 1.6 }
    ]
  };
  A.single_leg_rdl = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: 'floor', hand: 'fist' },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -90, fore: -90, far: { thigh: -100, shin: -105, foot: -45 }, hold: 0.4, move: 1.8 },
      { foot: -30, shin: -96, thigh: -84, torso: 12, head: 5, upper: -90, fore: -90, far: { thigh: 186, shin: 186, foot: -80 }, hold: 0.4, move: 1.6 }
    ]
  };
  A.calf_raise = {
    rig: { anchor: 'toe', at: [12.1, 1], arms: 'fk', views: ['side', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -88, fore: -86, lat: { elbow: 23, wrist: 24 }, hold: 0.3, move: 0.9 },
      { foot: -62, shin: -90, thigh: -90, torso: 90, head: 90, upper: -88, fore: -86, lat: { elbow: 23, wrist: 24 }, hold: 0.6, move: 1.4 }
    ]
  };
  A.single_leg_calf_raise = {
    rig: { anchor: 'toe', at: [12, 16], arms: 'fk', views: ['side'], props: ['floor', { box: [2, 0, 70, 15], r: 1 }], hand: 'fist' },
    poses: [
      { foot: 15, shin: -90, thigh: -90, torso: 90, head: 90, upper: -88, fore: -86, far: { thigh: -100, shin: 172, foot: -95 }, hold: 0.3, move: 1.2 },
      { foot: -62, shin: -90, thigh: -90, torso: 90, head: 90, upper: -88, fore: -86, far: { thigh: -100, shin: 172, foot: -95 }, hold: 0.5, move: 1.6 }
    ]
  };

  // ---- בית: פלג גוף עליון ----
  var PUSH_RIG = { anchor: 'toe', at: [0, 0], arms: 'ik', bend: -1, views: ['side'], props: 'mat', hand: 'flat' };
  A.incline_pushup = {
    rig: { anchor: 'toe', at: [0, 0], arms: 'ik', bend: -1, views: ['side'], hand: 'flat',
      props: ['floor', { box: [118, 0, 72, 40], r: 3 }, { box: [176, 40, 14, 32], r: 3 }] },
    poses: [
      { foot: -120, shin: 218, thigh: 218, torso: 38, head: 38, wrist: [130, 42], hold: 0.4, move: 1.8 },
      { foot: -125, shin: 206, thigh: 206, torso: 26, head: 26, wrist: [130, 42], hold: 0.2, move: 1.0 }
    ]
  };
  A.knee_pushup = {
    rig: { anchor: 'knee', at: [0, 4], arms: 'ik', bend: -1, views: ['side'], props: 'mat', mat: [-60, 120], hand: 'flat' },
    poses: [
      { shin: 160, foot: 180, thigh: 215, torso: 35, head: 35, wrist: [84, 0], hold: 0.4, move: 1.8 },
      { shin: 160, foot: 180, thigh: 194, torso: 14, head: 14, wrist: [84, 0], hold: 0.2, move: 1.0 }
    ]
  };
  A.wide_pushup = {
    rig: PUSH_RIG,
    poses: [
      { foot: -120, shin: 200, thigh: 200, torso: 20, wrist: [144, 0], hold: 0.4, move: 2.0 },
      { foot: -140, shin: 186.5, thigh: 186.5, torso: 6.5, wrist: [144, 0], hold: 0.2, move: 1.0 }
    ]
  };
  A.close_pushup = {
    rig: PUSH_RIG,
    poses: [
      { foot: -120, shin: 200, thigh: 200, torso: 20, wrist: [134, 0], hold: 0.4, move: 2.0 },
      { foot: -140, shin: 187.5, thigh: 187.5, torso: 7.5, wrist: [134, 0], hold: 0.2, move: 1.0 }
    ]
  };
  A.decline_pushup = {
    rig: { anchor: 'toe', at: [0, 48], arms: 'ik', bend: -1, views: ['side'], hand: 'flat', props: ['floor'].concat(chair(10, -1)) },
    poses: [
      { foot: -120, shin: 181, thigh: 181, torso: 1, head: 0, wrist: [150, 0], hold: 0.4, move: 2.0 },
      { foot: -125, shin: 168, thigh: 168, torso: -12, head: -14, wrist: [150, 0], hold: 0.2, move: 1.0 }
    ]
  };
  A.pike_pushup = {
    rig: { anchor: 'toe', at: [0, 0], arms: 'ik', bend: -1, views: ['side'], props: 'mat', mat: [-14, 150], hand: 'flat' },
    poses: [
      { foot: -100, shin: -120.6, thigh: -120.6, torso: -50, head: -50, wrist: [118, 0], hold: 0.4, move: 1.8 },
      { foot: -105, shin: -128, thigh: -128, torso: -62, head: -66, wrist: [118, 0], hold: 0.2, move: 1.0 }
    ]
  };
  A.table_row = {
    rig: { anchor: 'ankle', at: [100, 6], arms: 'ik', bend: 1, views: ['side'], hand: 'fist',
      props: ['floor', { box: [-150, 72, 110, 5], r: 1 }, { box: [-146, 0, 4, 72], r: 1 }, { box: [-48, 0, 4, 72], r: 1 }] },
    poses: [
      { foot: 95, shin: -3, thigh: -3, torso: 177, head: 177, wrist: [-41, 70], hold: 0.3, move: 1.2 },
      { foot: 95, shin: -14, thigh: -14, torso: 166, head: 168, wrist: [-41, 70], hold: 0.4, move: 1.6 }
    ]
  };
  // שכיבה על הבטן: התנוחות כמו בעמידה, והדמות מסובבת (tilt: -90). במבט מלמעלה רואים את הגב.
  var PRONE = { anchor: 'hip', at: [0, 0], arms: 'fk', tilt: -90, shift: [0, 13], props: 'mat', mat: [-100, 110], hand: 'fist',
    lat: { shoulder: 20, elbow: 22, wrist: 24, hip: 10, knee: 10, ankle: 9, toe: 9 } };
  var PRONE_LEGS = { thigh: -92, shin: -92, foot: -5 };
  function prone(o) { return Object.assign({ torso: 92, head: 95 }, PRONE_LEGS, o); }
  A.reverse_snow_angel = {
    rig: Object.assign({}, PRONE, { views: ['top'] }),
    poses: [
      prone({ upper: -95, fore: -95, lat: { elbow: 26, wrist: 30 }, hold: 0.3, move: 1.6 }),
      prone({ upper: 0, fore: 0, lat: { elbow: 52, wrist: 82 }, hold: 0.1, move: 1.4 }),
      prone({ upper: 95, fore: 95, lat: { elbow: 30, wrist: 34 }, hold: 0.3, move: 1.4 }),
      prone({ upper: 0, fore: 0, lat: { elbow: 52, wrist: 82 }, hold: 0.1, move: 1.6 })
    ]
  };
  A.ytw = {
    rig: Object.assign({}, PRONE, { views: ['top'] }),
    poses: [
      prone({ upper: 60, fore: 60, lat: { elbow: 36, wrist: 50 }, hold: 0.8, move: 1.0 }),
      prone({ upper: 0, fore: 0, lat: { elbow: 52, wrist: 82 }, hold: 0.8, move: 1.0 }),
      prone({ upper: -30, fore: 60, lat: { elbow: 46, wrist: 44 }, hold: 0.8, move: 1.0 })
    ]
  };
  A.superman = {
    rig: Object.assign({}, PRONE, { views: ['side', 'top'] }),
    poses: [
      prone({ torso: 90, head: 92, thigh: -90, shin: -90, upper: 88, fore: 88, lat: { elbow: 26, wrist: 28 }, hold: 0.4, move: 1.2 }),
      prone({ torso: 98, head: 104, thigh: -100, shin: -100, upper: 104, fore: 104, lat: { elbow: 26, wrist: 28 }, hold: 1.0, move: 1.4 })
    ]
  };

  // ---- ליבה ----
  A.plank = {
    rig: { anchor: 'toe', at: [0, 0], arms: 'ik', bend: -1, views: ['side'], props: 'mat', mat: [-14, 195], hand: 'fist' },
    poses: [
      { foot: -110, shin: 188.7, thigh: 188.7, torso: 8.7, head: 10, wrist: [178, 4], hold: 1.6, move: 1.2 },
      { foot: -112, shin: 187.5, thigh: 188.2, torso: 8.2, head: 8, wrist: [178, 4], hold: 1.6, move: 1.2 }
    ]
  };
  A.side_plank = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front'], props: 'mat', tilt: 72, pivot: [0, 0], shift: [0, 13], hand: 'fist',
      lat: { shoulder: 20, elbow: 51, wrist: 51, hip: 10, knee: 8, ankle: 7, toe: 8 } },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: 0, fore: 0, lat: { elbow: 52, wrist: 82 },
        far: { upper: -15, fore: 0, lat: { elbow: 51, wrist: 53 } }, hold: 2, move: 1 },
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 92, upper: 4, fore: 4, lat: { elbow: 52, wrist: 82 },
        far: { upper: -15, fore: 0, lat: { elbow: 51, wrist: 53 } }, hold: 2, move: 1 }
    ]
  };
  var SUPINE = { anchor: 'hip', at: [0, 14], arms: 'fk', views: ['side'], props: 'mat', mat: [-120, 120], hand: 'fist' };
  var TABLE = { thigh: 90, shin: 0, foot: 75 }, UP = { upper: 90, fore: 90 };
  function dbug(o) { return Object.assign({ torso: 180, head: 180 }, TABLE, UP, o); }
  A.dead_bug = {
    rig: SUPINE,
    poses: [
      dbug({ far: Object.assign({}, TABLE, UP), hold: 0.3, move: 1.4 }),
      dbug({ thigh: 12, shin: 12, foot: 60, far: Object.assign({}, TABLE, { upper: 172, fore: 172 }), hold: 0.4, move: 1.4 }),
      dbug({ far: Object.assign({}, TABLE, UP), hold: 0.3, move: 1.4 }),
      dbug({ upper: 172, fore: 172, far: { thigh: 12, shin: 12, foot: 60, upper: 90, fore: 90 }, hold: 0.4, move: 1.4 })
    ]
  };
  var BIKE_IN = { thigh: 72, shin: -12, foot: 50 }, BIKE_OUT = { thigh: 18, shin: 18, foot: 70 };
  A.bicycle_crunch = {
    rig: Object.assign({}, SUPINE, { arms: 'ik', bend: 1 }),
    poses: [
      Object.assign({ torso: 152, head: 140, wrist: [-60, 56], far: Object.assign({ wrist: [-60, 56] }, BIKE_OUT), hold: 0.2, move: 0.9 }, BIKE_IN),
      Object.assign({ torso: 152, head: 140, wrist: [-60, 56], far: Object.assign({ wrist: [-60, 56] }, BIKE_IN), hold: 0.2, move: 0.9 }, BIKE_OUT)
    ]
  };
  A.lying_leg_raise = {
    rig: SUPINE,
    poses: [
      { thigh: 6, shin: 6, foot: 60, torso: 180, head: 180, upper: 0, fore: 0, hold: 0.3, move: 1.6 },
      { thigh: 88, shin: 88, foot: 140, torso: 180, head: 180, upper: 0, fore: 0, hold: 0.3, move: 2.0 }
    ]
  };
  A.hollow_hold = {
    rig: SUPINE,
    poses: [
      { thigh: 16, shin: 16, foot: 70, torso: 164, head: 158, upper: 172, fore: 172, hold: 1.5, move: 1.2 },
      { thigh: 19, shin: 19, foot: 72, torso: 161, head: 155, upper: 168, fore: 168, hold: 1.5, move: 1.2 }
    ]
  };
  // טוויסט רוסי מהצד: הידיים יורדות לרצפה ליד האגן, פעם בצד הקרוב ופעם בצד הרחוק (מאחורי הגוף).
  var RT = { thigh: 40, shin: -10, foot: 40, torso: 122, head: 112 };
  A.russian_twist = {
    rig: { anchor: 'hip', at: [0, 14], arms: 'ik', bend: -1, views: ['side'], props: 'mat', mat: [-60, 90], hand: 'fist' },
    poses: [
      Object.assign({ wrist: [12, 46], far: { wrist: [16, 46] }, hold: 0.05, move: 0.6 }, RT),
      Object.assign({ wrist: [6, 12], far: { wrist: [12, 22] }, hold: 0.15, move: 0.6 }, RT),
      Object.assign({ wrist: [12, 46], far: { wrist: [16, 46] }, hold: 0.05, move: 0.6 }, RT),
      Object.assign({ wrist: [-6, 24], far: { wrist: [-2, 12] }, hold: 0.15, move: 0.6 }, RT)
    ]
  };
  var MC_BACK = { thigh: 200, shin: 200, foot: -120 }, MC_IN = { thigh: 350, shin: 210, foot: -60 };
  A.mountain_climber = {
    rig: { anchor: 'hip', at: [0, 43], arms: 'ik', bend: -1, views: ['side'], props: 'mat', mat: [-100, 70], hand: 'flat' },
    poses: [
      Object.assign({ torso: 20, head: 20, wrist: [48, 0], far: Object.assign({}, MC_BACK), hold: 0.1, move: 0.45 }, MC_IN),
      Object.assign({ torso: 20, head: 20, wrist: [48, 0], far: Object.assign({}, MC_IN), hold: 0.1, move: 0.45 }, MC_BACK)
    ]
  };

  // ---- מוט מתח וגומיות (ב2ב) ----
  // מוט מתח בגובה 238, הידיים אוחזות בו (IK) והאגן זז (p.at). מאחור רואים את כל המוט ואת המשקוף.
  var BAR = [6, 238];
  var HANG_LAT = { shoulder: 20, elbow: 32, wrist: 40, hip: 10, knee: 9, ankle: 8, toe: 9 };
  var HANG_LEGS = { thigh: -95, shin: -125, foot: -70 };
  function hang(rest) {
    return { anchor: 'hip', at: [0, 120], arms: 'ik', bend: 1, props: ['floor', { bar: BAR }], hand: 'fist',
      lat: Object.assign({}, HANG_LAT, rest && rest.lat), views: (rest && rest.views) || ['back', 'side'] };
  }
  A.pullup = {
    rig: hang(),
    poses: [
      Object.assign({ at: [0, 120], torso: 92, head: 92, wrist: BAR, lat: { elbow: 32 }, hold: 0.4, move: 1.4 }, HANG_LEGS),
      Object.assign({ at: [-7, 186], torso: 97, head: 88, wrist: BAR, lat: { elbow: 50 }, hold: 0.3, move: 1.8 }, HANG_LEGS)
    ]
  };
  A.hanging_knee_raise = {
    rig: hang({ views: ['side', 'back'] }),
    poses: [
      { at: [0, 120], torso: 92, head: 92, wrist: BAR, thigh: -92, shin: -96, foot: -60, hold: 0.3, move: 1.2 },
      { at: [2, 124], torso: 86, head: 90, wrist: BAR, thigh: 12, shin: -80, foot: -30, hold: 0.4, move: 1.6 }
    ]
  };
  // גומייה מתחת לכפות הרגליים אל הידיים.
  var FEET_BAND = [{ a: 'foot', b: 'wrist' }];
  var STAND_POSE_BASE = { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90 };
  function stand(o) { return Object.assign({}, STAND_POSE_BASE, o); }
  A.band_curl = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'side'], props: 'floor', hand: 'fist', bands: FEET_BAND,
      lat: { shoulder: 20, elbow: 23, wrist: 23, hip: 10, knee: 11, ankle: 12, toe: 14 } },
    poses: [
      stand({ upper: -92, fore: -86, hold: 0.3, move: 1.2 }),
      stand({ upper: -95, fore: 78, hold: 0.3, move: 1.8 })
    ]
  };
  // דלת עם עוגן: קופסה צרה (הדלת) ונקודת העוגן עליה.
  function door(x, y) { return [{ box: [x, 0, 5, 205], r: 0.5 }, { box: [x - 3, y - 3, 6, 6], r: 1.5 }]; }
  A.band_row = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', props: ['floor'].concat(door(98, 112)),
      bands: [{ a: [98, 112], b: 'wrist' }] },
    poses: [
      { foot: -30, shin: -100, thigh: -78, torso: 92, head: 90, wrist: [62, 116], hold: 0.3, move: 1.2 },
      { foot: -30, shin: -100, thigh: -78, torso: 94, head: 90, wrist: [14, 108], hold: 0.5, move: 1.6 }
    ]
  };
  A.band_pull_apart = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'back'], props: 'floor', hand: 'fist', bands: [{ a: 'hands' }],
      lat: STAND_LAT },
    poses: [
      stand({ upper: 0, fore: 0, lat: { elbow: 17, wrist: 11 }, hold: 0.3, move: 1.2 }),
      stand({ upper: 0, fore: 0, lat: { elbow: 52, wrist: 82 }, hold: 0.5, move: 1.6 })
    ]
  };

  var TOP = { torso: 97, head: 88, wrist: BAR }, BOTTOM = { torso: 92, head: 92, wrist: BAR };
  A.scap_pull = {
    rig: hang({ lat: { elbow: 31 } }),
    poses: [
      Object.assign({ at: [0, 116], hold: 0.4, move: 1.0 }, BOTTOM, HANG_LEGS),
      Object.assign({ at: [0, 124], hold: 0.8, move: 1.2 }, BOTTOM, HANG_LEGS)
    ]
  };
  A.negative_pullup = {
    rig: hang(),
    poses: [
      Object.assign({ at: [-7, 186], lat: { elbow: 50 }, hold: 0.6, move: 3.2 }, TOP, HANG_LEGS),
      Object.assign({ at: [0, 120], lat: { elbow: 32 }, hold: 0.4, move: 0.9 }, BOTTOM, HANG_LEGS)
    ]
  };
  A.band_pullup = {
    rig: Object.assign(hang(), { bands: [{ a: BAR, b: 'knee', fb: [6, 238], behind: true }] }),
    poses: A.pullup.poses
  };
  A.chinup = {
    rig: hang({ views: ['side', 'back'], lat: { wrist: 16 } }),
    poses: [
      Object.assign({ at: [0, 120], lat: { elbow: 22 }, hold: 0.4, move: 1.4 }, BOTTOM, HANG_LEGS),
      Object.assign({ at: [-7, 186], lat: { elbow: 28 }, hold: 0.3, move: 1.8 }, TOP, HANG_LEGS)
    ]
  };
  A.hanging_leg_raise = {
    rig: hang({ views: ['side', 'back'] }),
    poses: [
      { at: [0, 120], torso: 92, head: 92, wrist: BAR, thigh: -92, shin: -94, foot: -55, hold: 0.3, move: 1.4 },
      { at: [3, 124], torso: 84, head: 90, wrist: BAR, thigh: 2, shin: 2, foot: 60, hold: 0.4, move: 1.8 }
    ]
  };
  A.band_hammer_curl = {
    rig: Object.assign({}, A.band_curl.rig, { views: ['side', 'front'], lat: Object.assign({}, A.band_curl.rig.lat, { wrist: 21 }) }),
    poses: A.band_curl.poses
  };
  A.band_pushdown = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], hand: 'fist', props: ['floor'].concat(door(66, 188)),
      bands: [{ a: [66, 188], b: 'wrist' }] },
    poses: [
      stand({ shin: -96, thigh: -84, torso: 84, head: 86, upper: -92, fore: 18, hold: 0.3, move: 1.2 }),
      stand({ shin: -96, thigh: -84, torso: 84, head: 86, upper: -94, fore: -82, hold: 0.4, move: 1.8 })
    ]
  };
  A.band_overhead_ext = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], props: 'floor', hand: 'fist', bands: [{ a: 'foot', b: 'wrist', behind: true }] },
    poses: [
      stand({ upper: 102, fore: 255, hold: 0.3, move: 1.4 }),
      stand({ upper: 98, fore: 98, hold: 0.4, move: 1.8 })
    ]
  };
  A.band_pulldown = {
    rig: { anchor: 'knee', at: [0, 4], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', props: ['mat'].concat(door(62, 210)), mat: [-60, 40],
      bands: [{ a: [62, 210], b: 'wrist' }] },
    poses: [
      { thigh: -90, shin: 180, foot: 180, torso: 86, head: 90, wrist: [36, 176], hold: 0.3, move: 1.2 },
      { thigh: -90, shin: 180, foot: 180, torso: 92, head: 90, wrist: [14, 112], hold: 0.4, move: 1.8 }
    ]
  };
  A.band_face_pull = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: 1, views: ['side'], hand: 'fist', props: ['floor'].concat(door(98, 162)),
      bands: [{ a: [98, 162], b: 'wrist' }] },
    poses: [
      stand({ wrist: [60, 160], hold: 0.3, move: 1.2 }),
      stand({ torso: 92, wrist: [18, 170], hold: 0.5, move: 1.6 })
    ]
  };
  A.band_chest_press = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', props: ['floor'].concat(door(-62, 140)),
      bands: [{ a: [-62, 140], b: 'wrist', behind: true }] },
    poses: [
      stand({ shin: -98, thigh: -84, torso: 86, head: 88, wrist: [22, 136], hold: 0.3, move: 1.2 }),
      stand({ shin: -98, thigh: -84, torso: 86, head: 88, wrist: [64, 140], hold: 0.4, move: 1.6 })
    ]
  };
  A.band_fly = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front'], props: 'floor', hand: 'fist', lat: STAND_LAT,
      bands: [{ a: [-60, 140], b: 'wrist', fb: [74, 146], behind: true }] },
    poses: [
      stand({ upper: -6, fore: -4, lat: { elbow: 50, wrist: 78 }, hold: 0.3, move: 1.4 }),
      stand({ upper: -6, fore: -4, lat: { elbow: 28, wrist: 9 }, hold: 0.4, move: 1.6 })
    ]
  };
  A.band_lateral_raise = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT, bands: FEET_BAND },
    poses: [
      stand({ upper: -88, fore: -86, lat: { elbow: 23, wrist: 25 }, hold: 0.3, move: 1.4 }),
      stand({ upper: -4, fore: -6, lat: { elbow: 51, wrist: 80 }, hold: 0.4, move: 1.8 })
    ]
  };
  A.band_shoulder_press = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT, bands: FEET_BAND },
    poses: [
      stand({ upper: -12, fore: 88, lat: { elbow: 48, wrist: 45 }, hold: 0.3, move: 1.4 }),
      stand({ upper: 84, fore: 88, lat: { elbow: 32, wrist: 24 }, hold: 0.4, move: 1.8 })
    ]
  };
  A.pallof_press = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side'], props: 'floor', hand: 'fist', bands: [{ a: [-4, 124], b: 'wrist', behind: true }] },
    poses: [
      stand({ shin: -100, thigh: -80, torso: 90, wrist: [24, 124], hold: 0.3, move: 1.2 }),
      stand({ shin: -100, thigh: -80, torso: 90, wrist: [64, 126], hold: 1.2, move: 1.4 })
    ]
  };

  // ---- מכון ----
  // אביזרים שזזים עם הדמות: rig.gear (מוט, משקולות, כריות, משטח), כבלים: rig.cables (ראה figure.js).
  var M = { cls: 'mach' };   // חלקי מכונה: קצת יותר בולטים מרהיטים
  function mach(o) { return Object.assign({}, M, o); }
  // ספסל שטוח במבט מהצד: כרית מ-x0 עד x1 בגובה top, ושתי רגליים.
  function bench(x0, x1, top) {
    return [mach({ box: [x0, top - 6, x1 - x0, 6], r: 2 }), mach({ box: [x0 + 8, 0, 4, top - 6], r: 0 }), mach({ box: [x1 - 12, 0, 4, top - 6], r: 0 }),
      mach({ box: [x0 + 2, 0, 16, 3] }), mach({ box: [x1 - 18, 0, 16, 3] })];
  }
  // כרית בזווית: מתחילה ב-p0, באורך len ובזווית ang. thick: עובי, לצד הנגדי לדמות (side = 1 או 1-).
  function slab(p0, ang, len, thick, side) {
    var a = ang * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], n = [u[1] * side, -u[0] * side];
    var p1 = [p0[0] + u[0] * len, p0[1] + u[1] * len];
    return mach({ poly: [p0, p1, [p1[0] + n[0] * thick, p1[1] + n[1] * thick], [p0[0] + n[0] * thick, p0[1] + n[1] * thick]] });
  }
  // עמוד כבלים: עמוד ב-x בגובה h, וזרוע קצרה שמחזיקה גלגלת בגובה y (בצד של הדמות, dir = 1- שמאלה).
  function tower(x, h, y, dir) {
    var arm = dir < 0 ? [x - 12, y - 2, 12, 4] : [x + 9, y - 2, 12, 4];
    return [mach({ box: [x, 0, 9, h], r: 1 }), mach({ box: arm, r: 1 }), mach({ box: [x - 6, 0, 21, 4] })];
  }

  A.bench_press = {
    rig: { anchor: 'hip', at: [0, 53], arms: 'ik', bend: -1, views: ['side'], hand: 'fist',
      props: ['floor'].concat(bench(-92, 20, 44)), gear: [{ shape: 'plate' }] },
    poses: [
      { thigh: 0, shin: -103, foot: -30, torso: 180, head: 180, wrist: [-50, 113], hold: 0.3, move: 1.8 },
      { thigh: 0, shin: -103, foot: -30, torso: 180, head: 180, wrist: [-44, 75], hold: 0.2, move: 1.2 }
    ]
  };
  A.incline_db_press = {
    rig: { anchor: 'hip', at: [0, 52], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', gear: [{ shape: 'db' }],
      props: ['floor', slab([-6, 44], 140, 64, 6, 1), mach({ box: [-8, 38, 36, 6], r: 2 }), mach({ box: [-38, 0, 5, 64], r: 0 }),
        mach({ box: [10, 0, 5, 38], r: 0 }), mach({ box: [-46, 0, 72, 3] })] },
    poses: [
      { thigh: -3, shin: -112, foot: -20, torso: 140, head: 145, wrist: [-38, 148], hold: 0.3, move: 1.8 },
      { thigh: -3, shin: -112, foot: -20, torso: 140, head: 145, wrist: [-26, 104], hold: 0.2, move: 1.2 }
    ]
  };
  A.deadlift = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side', 'back'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 22, wrist: 23, hip: 10, knee: 12, ankle: 12, toe: 14 }, gear: [{ shape: 'plate' }] },
    poses: [
      { foot: -30, shin: -115, thigh: -22, torso: 24, head: 45, wrist: [24, 27], hold: 0.4, move: 2.0 },
      { foot: -30, shin: -90, thigh: -90, torso: 92, head: 90, wrist: [3, 93], hold: 0.4, move: 1.8 }
    ]
  };
  A.cable_pushdown = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], hand: 'fist', props: ['floor'].concat(tower(58, 215, 196, -1)),
      cables: [{ from: [50, 196] }], gear: [{ shape: 'bar', r: 2.2 }] },
    poses: A.band_pushdown.poses
  };
  A.lat_pulldown = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', cables: [{ from: [6, 232] }], gear: [{ shape: 'bar' }],
      props: ['floor', mach({ box: [-22, 40, 42, 6], r: 2 }), mach({ box: [-4, 0, 6, 40], r: 0 }), mach({ box: [-50, 0, 9, 240], r: 1 }),
        mach({ box: [-50, 234, 62, 6], r: 1 }), mach({ box: [-60, 0, 30, 4] }), mach({ box: [22, 30, 5, 34], r: 0 }),
        { box: [26, 63, 20, 8], r: 4, cls: 'pad', fg: true }] },
    poses: [
      { thigh: 0, shin: -95, foot: -30, torso: 100, head: 95, wrist: [2, 168], hold: 0.3, move: 1.4 },
      { thigh: 0, shin: -95, foot: -30, torso: 106, head: 98, wrist: [2, 114], hold: 0.4, move: 1.8 }
    ]
  };
  A.leg_press = {
    rig: { anchor: 'hip', at: [0, 50], arms: 'fk', views: ['side'], hand: 'fist',
      gear: [{ on: 'ankle', shape: 'rect', off: [-1.4, 7.9], angle: 130, w: 46, h: 5, cls: 'pad', z: 'back' }],
      props: ['floor', slab([-5, 41.3], 150, 70, 7, 1), mach({ box: [-10, 33, 24, 6], r: 2 }), mach({ box: [-80, 0, 200, 5] }),
        mach({ box: [-44, 0, 6, 58], r: 0 }), mach({ box: [0, 0, 6, 34], r: 0 }),
        mach({ poly: [[17.5, 42.6], [94.1, 106.9], [91.5, 110], [14.9, 45.7]] }), mach({ box: [16, 0, 5, 44], r: 0 })] },
    poses: [
      { thigh: 40, shin: 40, foot: 130, torso: 150, head: 140, upper: -70, fore: -20, hold: 0.3, move: 1.8 },
      { thigh: 85, shin: -3, foot: 130, torso: 150, head: 140, upper: -70, fore: -20, hold: 0.2, move: 1.4 }
    ]
  };

  // ---- מכון, קבוצה 1: גב, חזה, כתפיים ----
  var SEAT = [mach({ box: [-22, 40, 42, 6], r: 2 }), mach({ box: [-4, 0, 6, 40], r: 0 }), mach({ box: [-24, 0, 46, 4] })];
  var SEAT_LEGS = { thigh: 0, shin: -95, foot: -30 };
  function seated(o) { return Object.assign({}, SEAT_LEGS, o); }
  // משענת גב זקופה מאחורי הדמות היושבת (x = פני המשענת).
  function backrest(x, ang) { return slab([x, 46], ang || 95, 66, 6, -1); }
  // מושב ומשענת במבט מלפנים ומאחור (מכונות שמוצגות מלפנים).
  function fbSeat(views) {
    return [mach({ box: [-26, 40, 52, 6], r: 2, views: views }), mach({ box: [-4, 0, 8, 40], r: 0, views: views }), mach({ box: [-30, 0, 60, 4], views: views })];
  }

  A.assisted_pullup = {
    rig: Object.assign(hang({ views: ['side'] }), {
      gear: [{ on: 'knee', shape: 'rect', off: [-16, -11], w: 44, h: 5, cls: 'pad', z: 'back' }],
      props: ['floor', { bar: BAR }, mach({ box: [-62, 0, 9, 250], r: 1 }), mach({ box: [-62, 242, 72, 6], r: 1 }), mach({ box: [-70, 0, 50, 4] })] }),
    poses: A.pullup.poses.map(function (p) { return Object.assign({}, p, { thigh: -92, shin: 182, foot: 195 }); })
  };
  A.straight_arm_pulldown = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], hand: 'fist', props: ['floor'].concat(tower(92, 215, 196, -1)),
      cables: [{ from: [84, 196] }], gear: [{ shape: 'bar', r: 2.2 }] },
    poses: [
      stand({ shin: -96, thigh: -78, torso: 72, head: 76, upper: 40, fore: 44, hold: 0.3, move: 1.6 }),
      stand({ shin: -96, thigh: -78, torso: 72, head: 76, upper: -72, fore: -70, hold: 0.4, move: 1.8 })
    ]
  };
  A.chest_supported_row = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', cables: [{ from: [92, 104] }], gear: [{ shape: 'knob' }],
      props: ['floor'].concat(SEAT, [slab([27, 66], 78, 46, 7, 1), mach({ box: [32, 0, 6, 70], r: 0 }), mach({ box: [92, 0, 9, 150], r: 1 })]) },
    poses: [
      seated({ torso: 78, head: 82, wrist: [70, 104], hold: 0.3, move: 1.2 }),
      seated({ torso: 78, head: 82, wrist: [16, 100], hold: 0.5, move: 1.6 })
    ]
  };
  A.db_row = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', gear: [{ shape: 'db', only: 1 }],
      props: ['floor'].concat(bench(-66, 72, 46)) },
    poses: [
      { foot: -30, shin: -95, thigh: -75, torso: 8, head: 10, wrist: [48, 44],
        far: { thigh: -90, shin: 180, foot: 180, wrist: [62, 46] }, hold: 0.3, move: 1.4 },
      { foot: -30, shin: -95, thigh: -75, torso: 8, head: 10, wrist: [26, 90],
        far: { thigh: -90, shin: 180, foot: 180, wrist: [62, 46] }, hold: 0.5, move: 1.6 }
    ]
  };
  A.barbell_row = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: -1, views: ['side', 'back'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 26, wrist: 25, hip: 10, knee: 12, ankle: 12, toe: 14 }, gear: [{ shape: 'plate' }] },
    poses: [
      { foot: -30, shin: -100, thigh: -70, torso: 25, head: 35, wrist: [40, 58], hold: 0.3, move: 1.2 },
      { foot: -30, shin: -100, thigh: -70, torso: 25, head: 35, wrist: [22, 92], lat: { elbow: 34 }, hold: 0.5, move: 1.6 }
    ]
  };
  A.back_extension = {
    rig: { anchor: 'ankle', at: [0, 24], arms: 'fk', views: ['side'], hand: 'fist',
      props: ['floor', mach({ poly: [[-14, 0], [-6, 0], [74, 58], [66, 62]] }), mach({ poly: [[-8, 12], [12, 32], [8, 36], [-12, 16]] }),
        { box: [-12, 26, 8, 8], r: 4, cls: 'pad' }, { box: [58, 60, 16, 14], r: 7, cls: 'pad' }, mach({ box: [-20, 0, 100, 4] })] },
    poses: [
      { foot: -45, shin: -135, thigh: -135, torso: 45, head: 48, upper: -105, fore: 65, hold: 0.4, move: 1.8 },
      { foot: -45, shin: -135, thigh: -135, torso: -40, head: -30, upper: -190, fore: -20, hold: 0.3, move: 1.6 }
    ]
  };
  A.machine_chest_press = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'ik', bend: -1, views: ['side'], hand: 'fist',
      gear: [{ shape: 'rect', on: 'grip', angle: 90, w: 56, h: 4, off: [0, 26], cls: 'mach', z: 'back' }, { shape: 'knob' }],
      props: ['floor'].concat(SEAT, [backrest(-11), mach({ box: [-30, 0, 8, 175], r: 1 })]) },
    poses: [
      seated({ torso: 95, head: 92, wrist: [22, 112], hold: 0.3, move: 1.2 }),
      seated({ torso: 95, head: 92, wrist: [58, 114], hold: 0.4, move: 1.6 })
    ]
  };
  A.pec_deck = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'fk', views: ['front'], hand: 'fist', lat: { shoulder: 20, elbow: 60, wrist: 60, hip: 10, knee: 13, ankle: 13, toe: 15 },
      gear: [{ shape: 'rect', on: 'elbow', angle: 90, w: 38, h: 15, off: [0, 15], cls: 'pad', z: 'back' }],
      props: ['floor', mach({ box: [-24, 50, 48, 80], r: 3, views: ['front'] })].concat(fbSeat(['front'])) },
    poses: [
      seated({ torso: 90, head: 90, upper: 0, fore: 90, lat: { elbow: 62, wrist: 62 }, hold: 0.3, move: 1.4 }),
      seated({ torso: 90, head: 90, upper: 0, fore: 90, lat: { elbow: 16, wrist: 12 }, hold: 0.5, move: 1.6 })
    ]
  };
  A.cable_fly = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front'], hand: 'fist', lat: STAND_LAT, gear: [{ shape: 'knob' }],
      cables: [{ from: [100, 140], fb: [100, 140] }],
      props: ['floor', mach({ box: [100, 0, 9, 215], r: 1, views: ['front'] }), mach({ box: [-109, 0, 9, 215], r: 1, views: ['front'] })] },
    poses: [
      stand({ upper: -10, fore: -10, lat: { elbow: 52, wrist: 80 }, hold: 0.3, move: 1.6 }),
      stand({ upper: -25, fore: -25, lat: { elbow: 24, wrist: 6 }, hold: 0.5, move: 1.6 })
    ]
  };
  A.db_bench = {
    rig: Object.assign({}, A.bench_press.rig, { gear: [{ shape: 'db' }] }),
    poses: [
      { thigh: 0, shin: -103, foot: -30, torso: 180, head: 180, wrist: [-52, 113], hold: 0.3, move: 1.8 },
      { thigh: 0, shin: -103, foot: -30, torso: 180, head: 180, wrist: [-46, 72], hold: 0.2, move: 1.2 }
    ]
  };
  A.dips = {
    rig: { anchor: 'hip', at: [0, 136], arms: 'ik', bend: -1, views: ['side'], hand: 'fist',
      props: ['floor', { bar: [10, 128] }, mach({ box: [7, 0, 6, 126], r: 0 }), mach({ box: [-6, 0, 30, 4] })] },
    poses: [
      { at: [-1.5, 136], thigh: -100, shin: -150, foot: -70, torso: 80, head: 84, wrist: [10, 130], hold: 0.3, move: 1.6 },
      { at: [-12, 107], thigh: -95, shin: -150, foot: -70, torso: 75, head: 80, wrist: [10, 130], hold: 0.3, move: 1.4 }
    ]
  };
  A.machine_shoulder_press = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'ik', bend: -1, views: ['side'], hand: 'fist',
      gear: [{ shape: 'rect', on: 'grip', angle: 0, w: 44, h: 4, off: [-20, 0], cls: 'mach', z: 'back' }, { shape: 'knob' }],
      props: ['floor'].concat(SEAT, [backrest(-11, 93), mach({ box: [-46, 0, 8, 220], r: 1 })]) },
    poses: [
      seated({ torso: 93, head: 92, wrist: [10, 120], hold: 0.3, move: 1.6 }),
      seated({ torso: 93, head: 92, wrist: [4, 168], hold: 0.3, move: 1.4 })
    ]
  };
  A.db_shoulder_press = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT, gear: [{ shape: 'db' }] },
    poses: A.band_shoulder_press.poses
  };
  A.lateral_raise = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front', 'back'], props: 'floor', hand: 'fist', lat: STAND_LAT, gear: [{ shape: 'db', grip: 'neutral' }] },
    poses: A.band_lateral_raise.poses
  };
  A.cable_lateral_raise = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front'], props: ['floor', mach({ box: [-70, 0, 9, 200], r: 1, views: ['front'] })], hand: 'fist',
      lat: STAND_LAT, cables: [{ from: [-60, 14], only: 1 }], gear: [{ shape: 'knob', only: 1 }] },
    poses: [
      stand({ upper: -88, fore: -86, lat: { elbow: 18, wrist: 2 }, far: { upper: -88, fore: -86, lat: { elbow: 23, wrist: 24 } }, hold: 0.3, move: 1.4 }),
      stand({ upper: -4, fore: -6, lat: { elbow: 51, wrist: 80 }, far: { upper: -88, fore: -86, lat: { elbow: 23, wrist: 24 } }, hold: 0.4, move: 1.8 })
    ]
  };
  A.reverse_pec_deck = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'fk', views: ['back'], hand: 'fist', lat: { shoulder: 20, elbow: 20, wrist: 10, hip: 10, knee: 13, ankle: 13, toe: 15 },
      gear: [{ shape: 'knob' }], props: ['floor'].concat(fbSeat(['back'])) },
    poses: [
      seated({ torso: 90, head: 90, upper: 0, fore: 0, lat: { elbow: 16, wrist: 10 }, hold: 0.3, move: 1.4 }),
      seated({ torso: 90, head: 90, upper: 0, fore: 0, lat: { elbow: 51, wrist: 82 }, hold: 0.5, move: 1.6 })
    ]
  };
  A.face_pull = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: 1, views: ['side'], hand: 'fist', props: ['floor'].concat(tower(106, 215, 162, -1)),
      cables: [{ from: [98, 162] }], gear: [{ shape: 'knob' }] },
    poses: A.band_face_pull.poses
  };
  A.shrug = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['back', 'side'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 22, wrist: 22, hip: 10, knee: 11, ankle: 12, toe: 14 }, gear: [{ shape: 'plate' }] },
    poses: [
      stand({ upper: -86, fore: -84, hold: 0.3, move: 1.0 }),
      stand({ upper: -86, fore: -84, shrug: 7, head: 92, hold: 0.8, move: 1.2 })
    ]
  };

  // ---- מכון, קבוצה 2: ידיים, רגליים, ליבה ----
  var CURL_LAT = A.band_curl.rig.lat;
  A.db_curl = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side', 'front'], props: 'floor', hand: 'fist', lat: CURL_LAT, gear: [{ shape: 'db' }] },
    poses: A.band_curl.poses
  };
  A.hammer_curl = {
    rig: Object.assign({}, A.db_curl.rig, { lat: Object.assign({}, CURL_LAT, { wrist: 21 }), gear: [{ shape: 'db', grip: 'neutral' }] }),
    poses: A.band_curl.poses
  };
  A.barbell_curl = {
    rig: Object.assign({}, A.db_curl.rig, { gear: [{ shape: 'plate' }] }),
    poses: A.band_curl.poses
  };
  A.preacher_curl = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'fk', views: ['side'], hand: 'fist', gear: [{ shape: 'bar' }],
      props: ['floor'].concat(SEAT, [slab([1, 93], -45, 40, 13, 1), mach({ box: [24, 0, 6, 80], r: 0 }), mach({ box: [14, 0, 26, 4] })]) },
    poses: [
      seated({ torso: 85, head: 80, upper: -45, fore: -38, hold: 0.3, move: 1.6 }),
      seated({ torso: 85, head: 80, upper: -45, fore: 85, hold: 0.4, move: 1.8 })
    ]
  };
  A.cable_overhead_ext = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side'], hand: 'fist', props: ['floor'].concat(tower(-70, 215, 150, 1)),
      cables: [{ from: [-50, 150] }], gear: [{ shape: 'knob' }] },
    poses: [
      { foot: -30, shin: -95, thigh: -80, torso: 78, head: 84, upper: 112, fore: 255,
        far: { thigh: -100, shin: -100, foot: -45 }, hold: 0.3, move: 1.4 },
      { foot: -30, shin: -95, thigh: -80, torso: 78, head: 84, upper: 108, fore: 108,
        far: { thigh: -100, shin: -100, foot: -45 }, hold: 0.4, move: 1.8 }
    ]
  };
  A.skull_crusher = {
    rig: Object.assign({}, A.bench_press.rig, { arms: 'fk', gear: [{ shape: 'plate', r: 18 }] }),
    poses: [
      { thigh: 0, shin: -103, foot: -30, torso: 180, head: 180, upper: 95, fore: 92, hold: 0.3, move: 1.8 },
      { thigh: 0, shin: -103, foot: -30, torso: 180, head: 180, upper: 95, fore: 200, hold: 0.2, move: 1.4 }
    ]
  };
  var LEG_SEAT = [mach({ box: [-24, 40, 58, 6], r: 2 }), mach({ box: [-4, 0, 6, 40], r: 0 }), mach({ box: [-26, 0, 80, 4] }), mach({ box: [44, 0, 7, 56], r: 0 })];
  A.leg_extension = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'fk', views: ['side'], hand: 'fist', props: ['floor'].concat(LEG_SEAT, [backrest(-11, 100)]),
      gear: [{ on: 'ankle', from: 'knee', rel: [-4, 8], shape: 'pad', r: 6, z: 'front' }] },
    poses: [
      seated({ torso: 100, head: 95, thigh: 0, shin: -95, foot: -10, upper: -100, fore: -30, hold: 0.3, move: 1.4 }),
      seated({ torso: 100, head: 95, thigh: 0, shin: -2, foot: 80, upper: -100, fore: -30, hold: 0.5, move: 1.8 })
    ]
  };
  A.leg_curl = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'fk', views: ['side'], hand: 'fist',
      props: ['floor'].concat(LEG_SEAT, [backrest(-11, 104), { box: [18, 64, 26, 8], r: 4, cls: 'pad', fg: true }]),
      gear: [{ on: 'ankle', from: 'knee', rel: [-3, -8], shape: 'pad', r: 6, z: 'back' }] },
    poses: [
      seated({ torso: 104, head: 98, thigh: 2, shin: 0, foot: 80, upper: -95, fore: -20, hold: 0.3, move: 1.4 }),
      seated({ torso: 104, head: 98, thigh: 2, shin: -112, foot: -40, upper: -95, fore: -20, hold: 0.5, move: 1.8 })
    ]
  };
  A.hip_abduction = {
    rig: { anchor: 'hip', at: [0, 54], arms: 'fk', views: ['front'], hand: 'fist', lat: { shoulder: 20, elbow: 26, wrist: 28, hip: 10, knee: 13, ankle: 13, toe: 15 },
      gear: [{ on: 'knee', shape: 'rect', angle: 90, w: 20, h: 7, off: [8, 0], cls: 'pad', z: 'front' }],
      props: ['floor', mach({ box: [-24, 50, 48, 80], r: 3, views: ['front'] })].concat(fbSeat(['front'])) },
    poses: [
      seated({ torso: 90, head: 90, shin: -90, upper: -88, fore: -60, lat: { knee: 14, ankle: 14, toe: 16 }, hold: 0.3, move: 1.4 }),
      seated({ torso: 90, head: 90, shin: -90, upper: -88, fore: -60, lat: { knee: 38, ankle: 32, toe: 34 }, hold: 0.5, move: 1.6 })
    ]
  };
  A.goblet_squat = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side', 'front'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 14, wrist: 5, hip: 10, knee: 11, ankle: 12, toe: 14 }, gear: [{ shape: 'db', axis: 90, only: 1 }] },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -95, fore: 62, lat: { knee: 11 }, hold: 0.4, move: 1.8 },
      { foot: -30, shin: -115, thigh: -10, torso: 62, head: 75, upper: -112, fore: 42, lat: { knee: 17 }, hold: 0.2, move: 1.2 }
    ]
  };
  A.calf_raise_machine = {
    rig: { anchor: 'toe', at: [12.1, 11], arms: 'fk', views: ['side'], hand: 'fist',
      props: ['floor', mach({ box: [0, 0, 26, 10], r: 1 }), mach({ box: [-40, 0, 9, 200], r: 1 })],
      gear: [{ on: 'shoulder', shape: 'rect', angle: 0, w: 22, h: 7, off: [-2, 8], cls: 'pad', z: 'front' },
        { on: 'shoulder', shape: 'rect', angle: 0, w: 34, h: 4, off: [-24, 12], cls: 'mach', z: 'back' }] },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -60, fore: 85, hold: 0.3, move: 0.9 },
      { foot: -62, shin: -90, thigh: -90, torso: 90, head: 90, upper: -60, fore: 85, hold: 0.6, move: 1.4 }
    ]
  };
  A.seated_calf_raise = {
    rig: { anchor: 'hip', at: [-7, 63], arms: 'fk', views: ['side'], hand: 'fist',
      props: ['floor', mach({ box: [-30, 49, 40, 6], r: 2 }), mach({ box: [-12, 0, 6, 49], r: 0 }), mach({ box: [36, 0, 26, 10], r: 1 }),
        mach({ box: [62, 0, 7, 80], r: 0 })],
      gear: [{ on: 'knee', shape: 'rect', angle: 0, w: 30, h: 7, off: [2, 9], cls: 'pad', z: 'front' },
        { on: 'knee', shape: 'rect', angle: 0, w: 22, h: 4, off: [26, 9], cls: 'mach', z: 'back' }] },
    poses: [
      { thigh: 0, shin: -90, foot: -30, torso: 90, head: 90, upper: -55, fore: -5, hold: 0.3, move: 0.9 },
      { thigh: 8, shin: -82, foot: -70, torso: 90, head: 90, upper: -50, fore: 0, hold: 0.6, move: 1.4 }
    ]
  };
  A.hack_squat = {
    rig: { anchor: 'ankle', at: [0, 14], arms: 'fk', views: ['side'], hand: 'fist',
      props: ['floor', mach({ box: [-16, 0, 44, 8], r: 1 }), mach({ poly: [[-18, 26], [-64, 206], [-58, 206], [-12, 26]] })],
      gear: [{ on: 'shoulder', shape: 'rect', angle: 105, w: 64, h: 7, off: [-8, -30], cls: 'mach', z: 'back' },
        { on: 'shoulder', shape: 'rect', angle: 15, w: 16, h: 7, off: [-1.6, 6.5], cls: 'pad', z: 'front' }] },
    poses: [
      { foot: -20, shin: -82, thigh: -80, torso: 105, head: 100, upper: -110, fore: 100, hold: 0.3, move: 1.8 },
      { foot: -20, shin: -125, thigh: -5, torso: 105, head: 95, upper: -110, fore: 100, hold: 0.2, move: 1.4 }
    ]
  };
  A.walking_lunge = {
    rig: Object.assign({}, SIDE_STAND, { gear: [{ shape: 'db', grip: 'neutral' }] }),
    poses: A.reverse_lunge.poses.map(function (p) { return Object.assign({}, p, { upper: -88, fore: -87 }); })
  };
  A.barbell_rdl = {
    rig: Object.assign({}, A.deadlift.rig),
    poses: [
      { foot: -30, shin: -92, thigh: -88, torso: 92, head: 90, wrist: [6, 92], hold: 0.3, move: 2.0 },
      { foot: -30, shin: -97, thigh: -70, torso: 15, head: 25, wrist: [42, 50], hold: 0.3, move: 1.6 }
    ]
  };
  A.hip_thrust = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'ik', bend: 1, views: ['side'], hand: 'fist',
      props: ['floor'].concat(bench(-160, -86, 42)), gear: [{ on: 'hip', shape: 'plate', off: [2, 12], z: 'front' }] },
    poses: [
      { foot: -30, shin: -80, thigh: 40, torso: 155, head: 140, wrist: [-40, 36], hold: 0.3, move: 1.6 },
      { foot: -30, shin: -95, thigh: 0, torso: 185, head: 165, wrist: [-39, 66], hold: 0.8, move: 1.4 }
    ]
  };
  A.back_squat = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['side', 'back'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 34, wrist: 30, hip: 10, knee: 11, ankle: 12, toe: 14 }, gear: [{ on: 'shoulder', shape: 'plate', off: [-5, 4], z: 'front' }] },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -125, fore: 60, lat: { knee: 11 }, hold: 0.4, move: 1.8 },
      { foot: -30, shin: -115, thigh: -10, torso: 55, head: 72, upper: -165, fore: 30, lat: { knee: 16 }, hold: 0.2, move: 1.2 }
    ]
  };
  A.captain_chair = {
    rig: { anchor: 'hip', at: [0, 110], arms: 'fk', views: ['side'], hand: 'fist',
      props: ['floor', mach({ box: [-26, 0, 8, 180], r: 1 }), mach({ box: [-19, 96, 6, 74], r: 2 }), mach({ box: [-30, 0, 60, 4] }),
        { box: [-6, 124, 40, 6], r: 3, cls: 'pad' }, mach({ box: [28, 60, 5, 64], r: 0 })] },
    poses: [
      { torso: 90, head: 90, upper: -90, fore: 0, thigh: -92, shin: -96, foot: -60, hold: 0.3, move: 1.2 },
      { torso: 88, head: 88, upper: -90, fore: 0, thigh: 12, shin: -80, foot: -30, hold: 0.4, move: 1.6 }
    ]
  };
  A.cable_crunch = {
    rig: { anchor: 'knee', at: [0, 4], arms: 'ik', bend: -1, views: ['side'], hand: 'fist', props: ['mat'].concat(tower(62, 215, 200, -1)), mat: [-60, 40],
      cables: [{ from: [54, 200] }], gear: [{ shape: 'knob' }] },
    poses: [
      { thigh: -90, shin: 180, foot: 180, torso: 95, head: 100, wrist: [8, 118], hold: 0.3, move: 1.4 },
      { thigh: -90, shin: 180, foot: 180, torso: 45, head: 20, wrist: [48, 94], hold: 0.5, move: 1.6 }
    ]
  };
  A.woodchop = {
    rig: { anchor: 'ankle', at: [0, 8], arms: 'fk', views: ['front'], hand: 'fist', lat: { shoulder: 20, elbow: 26, wrist: 28, hip: 10, knee: 13, ankle: 16, toe: 18 },
      props: ['floor', mach({ box: [86, 0, 9, 215], r: 1, views: ['front'] })], cables: [{ from: [84, 196], only: 1 }], gear: [{ shape: 'knob', only: 1 }] },
    poses: [
      stand({ shin: -92, thigh: -88, upper: 55, fore: 70, lat: { elbow: 34, wrist: 40 }, far: { upper: 50, fore: 65, lat: { elbow: -6, wrist: -38 } }, hold: 0.3, move: 1.6 }),
      stand({ shin: -96, thigh: -84, upper: -60, fore: -70, lat: { elbow: 4, wrist: -26 }, far: { upper: -62, fore: -72, lat: { elbow: 30, wrist: 24 } }, hold: 0.4, move: 1.6 })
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

(function () {
  var idx = {};
  WA.exercises.forEach(function (e) { idx[e.id] = e; });
  WA.byId = function (id) { return idx[id]; };
})();
