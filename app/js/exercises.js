// 3 תרגילים לדוגמה לשלב א'. השדות לפי "מה יש בכל תרגיל" ב-SPEC.md.
// rig + poses מגדירים את האנימציה (ראה figure.js):
//   זוויות במעלות, 0 = קדימה (ימינה בציור), 90 = למעלה.
//   anchor: המפרק שנשאר במקום (בהונות בשכיבות סמיכה, קרסול בסקוואט, אגן בחתירה).
//   wrist: כשמוגדר, הזרוע מחושבת כך שכף היד תגיע לנקודה הזו (IK).
//   hold: שניות בתנוחה, move: שניות עד התנוחה הבאה.
window.WA = window.WA || {};

WA.exercises = [
  {
    id: 'pushup',
    name: 'שכיבות סמיכה',
    yt: 'push up proper form',
    location: ['home', 'gym'],
    equipment: 'משקל גוף',
    difficulty: 2,
    instructions: 'כפות הידיים על הרצפה, מעט רחב מהכתפיים. הגוף בקו ישר מהראש עד העקבים. יורדים עד שהחזה כמעט נוגע ברצפה, ודוחפים חזרה למעלה.',
    cues: [
      'הגוף נשאר קרש ישר: מכווצים בטן וישבן לאורך כל התנועה',
      'המרפקים בזווית של כ-45° מהגוף, לא פתוחים לצדדים',
      'יורדים לאט, כ-2 שניות, ועולים בכוח'
    ],
    mistake: 'האגן צונח למטה או מתרומם למעלה, והגב התחתון מתקשת.',
    easier: 'שכיבות סמיכה על הברכיים',
    harder: 'שכיבות סמיכה עם רגליים מוגבהות',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: ['abs', 'obliques']
    },
    rig: {
      anchor: 'toe', at: [0, 0], arms: 'ik', bend: -1,
      views: ['side'], props: 'mat', hand: 'flat'
    },
    poses: [
      { foot: -120, shin: 200, thigh: 200, torso: 20, wrist: [140, 0], hold: 0.4, move: 2.0 },
      { foot: -140, shin: 186.5, thigh: 186.5, torso: 6.5, wrist: [140, 0], hold: 0.2, move: 1.0 }
    ]
  },
  {
    id: 'squat',
    name: 'סקוואט',
    yt: 'bodyweight squat proper form',
    location: ['home', 'gym'],
    equipment: 'משקל גוף',
    difficulty: 1,
    instructions: 'עומדים ברוחב כתפיים, כפות הרגליים פונות מעט החוצה. יורדים כאילו מתיישבים על כיסא, עד שהירכיים מקבילות לרצפה, וחוזרים לעמידה.',
    cues: [
      'הברכיים בכיוון האצבעות, לא נופלות פנימה',
      'המשקל על כל כף הרגל, העקבים צמודים לרצפה',
      'החזה פתוח והגב ישר. הידיים צמודות לחזה'
    ],
    mistake: 'העקבים מתרוממים והמשקל עובר לאצבעות.',
    easier: 'סקוואט לכיסא',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'lower_back', 'calves']
    },
    rig: {
      anchor: 'ankle', at: [0, 8], arms: 'fk',
      views: ['side', 'front', 'back'], props: 'floor', hand: 'fist',
      lat: { shoulder: 20, elbow: 21, wrist: 5, hip: 10, knee: 11, ankle: 12, toe: 14 }
    },
    poses: [
      { foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -80, fore: 45, lat: { knee: 11 }, hold: 0.4, move: 1.8 },
      { foot: -30, shin: -115, thigh: -10, torso: 55, head: 72, upper: -115, fore: 15, lat: { knee: 16 }, hold: 0.2, move: 1.2 }
    ]
  },
  {
    id: 'row',
    name: 'חתירה בכבל בישיבה',
    yt: 'seated cable row proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'יושבים מול המכונה, כפות הרגליים על המשטח והברכיים מעט כפופות. מושכים את הידית אל הבטן, מצמידים את השכמות, וחוזרים לאט עד שהידיים ישרות.',
    cues: [
      'מתחילים מהשכמות: קודם מקרבים אותן, ואז מושכים עם הידיים',
      'המרפקים צמודים לגוף ונעים אחורה',
      'הגב ישר. נשענים קצת קדימה בהתחלה, בלי להתנדנד'
    ],
    mistake: 'מושכים עם הגב התחתון ומתנדנדים, במקום לעבוד עם הגב העליון.',
    easier: 'חתירה במכונה עם תמיכה לחזה',
    harder: 'חתירה במוט בהטיה',
    muscles: {
      primary: ['lats', 'traps'],
      secondary: ['delt_rear', 'biceps'],
      stabilizer: ['lower_back', 'abs']
    },
    rig: {
      anchor: 'hip', at: [0, 42], arms: 'ik', bend: -1,
      views: ['side', 'back'], props: 'row', hand: 'fist',
      lat: { shoulder: 20, elbow: 20, wrist: 5, hip: 10, knee: 12, ankle: 12, toe: 12 }
    },
    poses: [
      { thigh: 12, shin: -45, foot: 70, torso: 78, wrist: [70, 88], hold: 0.3, move: 1.0 },
      { thigh: 12, shin: -45, foot: 70, torso: 95, wrist: [16, 72], hold: 0.4, move: 1.8 }
    ]
  }
];

WA.byId = function (id) {
  return WA.exercises.find(function (e) { return e.id === id; });
};
