// 23 אזורי שרירים ב-13 קבוצות (16 המקוריים, ועוד 7 שנוספו עם Open Exercises Dataset), לפי הטבלה ב-SPEC.md ("אזורי שרירים באפליקציה").
// תיוג השרירים הוא הערכה (לא מדידות EMG), כמו שכתוב ב-spec.
window.WA = window.WA || {};

WA.groups = [
  { id: 'chest', name: 'חזה', regions: ['chest_upper', 'chest_lower', 'serratus'] },
  { id: 'shoulders', name: 'כתפיים', regions: ['delt_front', 'delt_side', 'delt_rear', 'rotator_cuff'] },
  { id: 'back', name: 'גב', regions: ['lats', 'traps', 'lower_back'] },
  { id: 'biceps', name: 'יד קדמית', regions: ['biceps'] },
  { id: 'triceps', name: 'יד אחורית', regions: ['triceps'] },
  { id: 'forearms', name: 'אמות', regions: ['forearms'] },
  { id: 'neck', name: 'צוואר', regions: ['neck'] },
  { id: 'core', name: 'בטן וליבה', regions: ['abs', 'obliques'] },
  { id: 'glutes', name: 'ישבן', regions: ['glutes'] },
  { id: 'quads', name: 'ארבע ראשי', regions: ['quads'] },
  { id: 'hamstrings', name: 'המסטרינג', regions: ['hamstrings'] },
  { id: 'calves', name: 'שוקיים', regions: ['calves'] },
  { id: 'hips', name: 'ירך ושוק', regions: ['adductors', 'hip_flexors', 'shins'] }
];

WA.regions = {
  chest_upper: 'חזה עליון',
  chest_lower: 'חזה אמצעי-תחתון',
  delt_front: 'כתף קדמית',
  delt_side: 'כתף צדדית',
  delt_rear: 'כתף אחורית',
  lats: 'גב רחב',
  traps: 'טרפז ומעוינים',
  lower_back: 'גב תחתון',
  biceps: 'יד קדמית',
  triceps: 'יד אחורית',
  abs: 'בטן ישרה',
  obliques: 'אלכסוניים',
  glutes: 'ישבן',
  quads: 'ארבע ראשי',
  hamstrings: 'המסטרינג',
  calves: 'שוקיים',
  forearms: 'אמות',
  neck: 'צוואר',
  adductors: 'מקרבי ירך',
  hip_flexors: 'כופפי ירך',
  shins: 'שוק קדמית',
  rotator_cuff: 'מסובבי כתף',
  serratus: 'שריר המשור'
};

WA.groupOf = function (region) {
  return WA.groups.find(function (g) { return g.regions.indexOf(region) >= 0; });
};

// שלוש רמות המעורבות, עם ההסבר מה-spec. הניקוד הוא החלטת עיצוב ולא נתון מחקרי.
WA.levels = [
  { id: 'primary', name: 'ראשי', score: 1,
    text: 'השריר שעושה את רוב העבודה ומתעייף ראשון. אם רוצים לחזק שריר מסוים, מחפשים תרגיל שבו הוא ראשי.' },
  { id: 'secondary', name: 'משני', score: 0.5,
    text: 'עוזר לשריר הראשי להזיז את המשקל ועובד באופן משמעותי, אבל פחות. מתחזק לאורך זמן, אבל לא מספיק אם זה האימון היחיד שלו.' },
  { id: 'stabilizer', name: 'מייצב', score: 0.2,
    text: 'מחזיק את הגוף יציב ולא מזיז את המשקל. עובד בעצימות נמוכה, ולכן לא נחשב לאימון של השריר.' }
];

// סוגי תרגילים. תרגיל כוח לא מסומן (ex.type חסר).
WA.types = { stretch: 'מתיחה', mobility: 'תנועתיות', cardio: 'אירובי', plyo: 'קפיצות' };
// מתיחות ותנועתיות לא נחשבות לאימון של השריר (היסטוריה, מפות והצעת שרירים).
WA.trains = function (ex) { return ex.type !== 'stretch' && ex.type !== 'mobility'; };
// תרגיל לבחירה ידנית בלבד: האפליקציה לא מציעה אותו לבד.
WA.isManual = function (ex) { return !!(ex.type || ex.adv); };

// תרגיל מורכב: מפעיל 2 קבוצות שרירים או יותר ברמת ראשי או משני (כלל מה-spec).
WA.isCompound = function (ex) {
  var groups = {};
  ['primary', 'secondary'].forEach(function (lvl) {
    ex.muscles[lvl].forEach(function (r) { groups[WA.groupOf(r).id] = 1; });
  });
  return Object.keys(groups).length >= 2;
};
