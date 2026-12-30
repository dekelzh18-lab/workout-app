// תרגילים עם ציוד ביתי: מוט מתח וגומיות התנגדות.
window.WA = window.WA || {};
WA.exercises = (WA.exercises || []).concat([
  {
    id: 'scap_pull',
    name: 'משיכת שכמות בתלייה',
    yt: 'scapular pull ups proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח',
    gear: ['bar'],
    difficulty: 1,
    instructions: 'נתלים על המוט בידיים ישרות, אחיזה מעט רחבה מהכתפיים. בלי לכופף מרפקים, מורידים את השכמות למטה ומקרבים אותן, כך שהגוף עולה כמה סנטימטרים. משחררים לאט חזרה לתלייה מלאה.',
    cues: [
      'המרפקים נשארים ישרים לאורך כל התנועה',
      'חושבים על להרחיק את הכתפיים מהאוזניים',
      'עוצרים שנייה למעלה ויורדים בשליטה'
    ],
    mistake: 'מכופפים את המרפקים והופכים את התנועה למתח חלקי.',
    easier: 'Y-T-W על הבטן',
    harder: 'מתח בירידה איטית',
    muscles: {
      primary: ['traps'],
      secondary: ['lats', 'forearms'],
      stabilizer: ['abs', 'delt_rear']
    }
  },
  {
    id: 'negative_pullup',
    name: 'מתח בירידה איטית',
    yt: 'negative pull ups proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח',
    gear: ['bar'],
    difficulty: 2,
    instructions: 'עולים לנקודה העליונה של המתח בעזרת קפיצה או כיסא, כשהסנטר מעל המוט. יורדים לאט מאוד, 3 עד 5 שניות, עד שהידיים ישרות. מניחים את הרגליים וחוזרים למעלה לחזרה הבאה.',
    cues: [
      'סופרים בראש לפחות 3 שניות בכל ירידה',
      'השכמות למטה והחזה פתוח לכיוון המוט',
      'שומרים על הגוף יציב, בלי להתנדנד'
    ],
    mistake: 'נופלים מהר בחצי השני של הירידה במקום לשלוט עד הסוף.',
    easier: 'משיכת שכמות בתלייה',
    harder: 'מתח',
    muscles: {
      primary: ['lats'],
      secondary: ['biceps', 'forearms'],
      stabilizer: ['abs', 'traps', 'delt_rear']
    }
  },
  {
    id: 'band_pullup',
    name: 'מתח בעזרת גומייה',
    yt: 'band assisted pull ups proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח, גומייה',
    gear: ['bar', 'band'],
    difficulty: 2,
    instructions: 'קושרים את הגומייה סביב המוט בלולאה, ומכניסים לתוכה ברך אחת או כף רגל אחת. נתלים בידיים ישרות ומושכים את הגוף למעלה עד שהסנטר מעל המוט. יורדים לאט עד שהידיים ישרות.',
    cues: [
      'גומייה עבה יותר עוזרת יותר. מתקדמים לגומייה דקה יותר',
      'מתחילים מהשכמות ומושכים את המרפקים למטה לכיוון הצלעות',
      'יורדים בשליטה, הגומייה לא אמורה לזרוק אתכם למטה'
    ],
    mistake: 'נותנים לגומייה לעשות את כל העבודה ונופלים מהר בירידה.',
    easier: 'מתח בירידה איטית',
    harder: 'מתח',
    muscles: {
      primary: ['lats'],
      secondary: ['biceps', 'forearms'],
      stabilizer: ['abs', 'traps', 'delt_rear']
    }
  },
  {
    id: 'pullup',
    name: 'מתח',
    yt: 'pull up proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח',
    gear: ['bar'],
    difficulty: 3,
    instructions: 'נתלים על המוט באחיזה עליונה (כפות הידיים פונות קדימה), מעט רחב מהכתפיים. מושכים את הגוף למעלה עד שהסנטר עובר את המוט. יורדים לאט עד שהידיים כמעט ישרות.',
    cues: [
      'מתחילים בהורדת השכמות, ואז מושכים',
      'מושכים את המרפקים למטה ואחורה, לא רק את הסנטר קדימה',
      'הרגליים יחד והבטן מכווצת, בלי נדנוד'
    ],
    mistake: 'משתמשים בתנופה של הרגליים במקום בכוח של הגב.',
    easier: 'מתח בעזרת גומייה',
    harder: 'מתח עם משקל נוסף',
    muscles: {
      primary: ['lats'],
      secondary: ['biceps', 'traps', 'forearms'],
      stabilizer: ['abs', 'delt_rear']
    }
  },
  {
    id: 'chinup',
    name: 'מתח באחיזה הפוכה',
    yt: 'chin up proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח',
    gear: ['bar'],
    difficulty: 3,
    instructions: 'נתלים על המוט באחיזה תחתונה (כפות הידיים פונות אליכם), ברוחב הכתפיים. מושכים את הגוף למעלה עד שהסנטר עובר את המוט. יורדים לאט עד שהידיים כמעט ישרות.',
    cues: [
      'המרפקים קרובים לגוף ומושכים אותם לכיוון הצלעות',
      'החזה עולה לכיוון המוט, הראש לא נמתח קדימה',
      'יורדים עד הסוף, אבל בשליטה'
    ],
    mistake: 'עושים חצי תנועה ולא יורדים עד שהידיים כמעט ישרות.',
    easier: 'מתח בעזרת גומייה',
    harder: 'מתח',
    muscles: {
      primary: ['biceps', 'lats'],
      secondary: ['forearms'],
      stabilizer: ['abs', 'traps', 'delt_rear']
    }
  },
  {
    id: 'hanging_knee_raise',
    name: 'הרמת ברכיים בתלייה',
    yt: 'hanging knee raise proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח',
    gear: ['bar'],
    difficulty: 2,
    instructions: 'נתלים על המוט בידיים ישרות, הרגליים למטה. מרימים את הברכיים לכיוון החזה תוך גלגול קל של האגן קדימה. מורידים את הרגליים לאט חזרה למטה.',
    cues: [
      'מגלגלים את האגן למעלה, לא רק מרימים את הברכיים',
      'השכמות למטה והכתפיים פעילות על המוט',
      'מורידים לאט כדי לא להתנדנד'
    ],
    mistake: 'מתנדנדים ומשתמשים בתנופה במקום בשרירי הבטן.',
    easier: 'הרמות רגליים בשכיבה',
    harder: 'הרמת רגליים ישרות בתלייה',
    muscles: {
      primary: ['abs'],
      secondary: ['obliques'],
      stabilizer: ['lats', 'traps']
    }
  },
  {
    id: 'hanging_leg_raise',
    name: 'הרמת רגליים ישרות בתלייה',
    yt: 'hanging leg raise proper form',
    location: ['home', 'gym'],
    equipment: 'מוט מתח',
    gear: ['bar'],
    difficulty: 3,
    instructions: 'נתלים על המוט בידיים ישרות, הרגליים צמודות וישרות. מרימים את הרגליים הישרות לפחות עד גובה הירכיים, תוך גלגול האגן למעלה. מורידים לאט חזרה למטה.',
    cues: [
      'הרגליים ישרות וצמודות לאורך כל התנועה',
      'מכווצים את הבטן לפני שמרימים',
      'עוצרים רגע למעלה ויורדים בשליטה, בלי נדנוד'
    ],
    mistake: 'מקשתים את הגב התחתון וזורקים את הרגליים בתנופה.',
    easier: 'הרמת ברכיים בתלייה',
    harder: 'רגליים עד המוט',
    muscles: {
      primary: ['abs'],
      secondary: ['obliques'],
      stabilizer: ['lats', 'traps']
    }
  },
  {
    id: 'band_curl',
    name: 'כפיפת מרפקים בגומייה',
    yt: 'resistance band bicep curl proper form',
    location: ['home'],
    equipment: 'גומייה',
    gear: ['band'],
    difficulty: 1,
    instructions: 'עומדים על אמצע הגומייה ברוחב הכתפיים, ומחזיקים קצה בכל יד, כפות הידיים פונות קדימה. מכופפים את המרפקים ומרימים את הידיים לכיוון הכתפיים. מורידים לאט עד שהידיים ישרות.',
    cues: [
      'המרפקים צמודים לצדי הגוף ולא זזים קדימה',
      'עומדים זקוף, בלי להטות את הגב אחורה',
      'יורדים לאט, הגומייה מושכת ואתם שולטים'
    ],
    mistake: 'מנדנדים את הגוף אחורה כדי להרים את הידיים.',
    easier: 'כפיפת מרפקים בגומייה ביד אחת',
    harder: 'כפיפת מרפקים עם משקולות',
    muscles: {
      primary: ['biceps'],
      secondary: [],
      stabilizer: ['abs', 'delt_front']
    }
  },
  {
    id: 'band_hammer_curl',
    name: 'פטישים בגומייה',
    yt: 'resistance band hammer curl proper form',
    location: ['home'],
    equipment: 'גומייה',
    gear: ['band'],
    difficulty: 1,
    instructions: 'עומדים על אמצע הגומייה ברוחב הכתפיים, ומחזיקים קצה בכל יד כשכפות הידיים פונות זו לזו. מכופפים את המרפקים ומרימים את הידיים לכיוון הכתפיים. מורידים לאט עד שהידיים ישרות.',
    cues: [
      'כפות הידיים נשארות פונות פנימה לאורך כל התנועה',
      'המרפקים צמודים לגוף',
      'יורדים לאט ובשליטה'
    ],
    mistake: 'המרפקים זזים קדימה והכתפיים עושות חלק מהעבודה.',
    easier: 'כפיפת מרפקים בגומייה',
    harder: 'פטישים',
    muscles: {
      primary: ['biceps'],
      secondary: [],
      stabilizer: ['abs', 'delt_front']
    }
  },
  {
    id: 'band_pushdown',
    name: 'פשיטת מרפקים בגומייה',
    yt: 'resistance band tricep pushdown proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 1,
    instructions: 'מחברים את העוגן למעלה בדלת, סוגרים את הדלת ומשחילים דרכו את הגומייה. עומדים מול הדלת, מחזיקים קצה בכל יד והמרפקים כפופים ליד הגוף. דוחפים את הידיים למטה עד שהמרפקים ישרים, וחוזרים לאט למעלה.',
    cues: [
      'המרפקים צמודים לגוף, רק האמות זזות',
      'נשענים מעט קדימה מהירכיים, הגב ישר',
      'נועלים את המרפקים למטה לשנייה'
    ],
    mistake: 'המרפקים מתרוממים וזזים קדימה, והכתפיים נכנסות לתנועה.',
    easier: 'פשיטת מרפקים בגומייה ביד אחת',
    harder: 'פשיטת מרפקים בכבל',
    muscles: {
      primary: ['triceps'],
      secondary: [],
      stabilizer: ['abs', 'lats']
    }
  },
  {
    id: 'band_overhead_ext',
    name: 'פשיטת מרפקים מעל הראש בגומייה',
    yt: 'resistance band overhead tricep extension proper form',
    location: ['home'],
    equipment: 'גומייה',
    gear: ['band'],
    difficulty: 1,
    instructions: 'עומדים עם רגל אחת על קצה הגומייה, מאחורי הגוף, ומחזיקים את הקצה השני בשתי ידיים מאחורי הראש, המרפקים כפופים ומצביעים למעלה. פושטים את המרפקים ומרימים את הידיים עד שהן ישרות מעל הראש. חוזרים לאט למטה מאחורי הראש.',
    cues: [
      'המרפקים קרובים לראש ומצביעים לתקרה',
      'הבטן מכווצת כדי שהגב התחתון לא יתקשת',
      'רק האמות זזות, הזרועות העליונות נשארות במקום'
    ],
    mistake: 'המרפקים נפתחים לצדדים והגב התחתון מתקשת.',
    easier: 'פשיטת מרפקים בגומייה',
    harder: 'פשיטת מרפקים מעל הראש בכבל',
    muscles: {
      primary: ['triceps'],
      secondary: [],
      stabilizer: ['abs', 'delt_front']
    }
  },
  {
    id: 'band_row',
    name: 'חתירה בגומייה',
    yt: 'resistance band row door anchor proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 1,
    instructions: 'מחברים את העוגן בדלת בגובה הבטן או החזה, סוגרים את הדלת ומשחילים את הגומייה. עומדים מול הדלת, צעד או שניים אחורה עד שהגומייה מתוחה, ומחזיקים קצה בכל יד. מושכים את הידיים אל הבטן, מצמידים את השכמות, וחוזרים לאט עד שהידיים ישרות.',
    cues: [
      'מתחילים מהשכמות: קודם מקרבים אותן, ואז מושכים',
      'המרפקים קרובים לגוף ונמשכים אחורה',
      'החזה פתוח והגב ישר, בלי להישען אחורה'
    ],
    mistake: 'מושכים רק עם הידיים ומרימים את הכתפיים לאוזניים.',
    easier: 'חתירה בגומייה בישיבה',
    harder: 'חתירה הפוכה מתחת לשולחן',
    muscles: {
      primary: ['lats', 'traps'],
      secondary: ['biceps', 'delt_rear'],
      stabilizer: ['abs', 'lower_back']
    }
  },
  {
    id: 'band_pulldown',
    name: 'פולי עליון בגומייה',
    yt: 'resistance band lat pulldown door anchor proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 1,
    instructions: 'מחברים את העוגן למעלה בדלת, סוגרים את הדלת ומשחילים את הגומייה. כורעים על הברכיים או יושבים מול הדלת, ומחזיקים קצה בכל יד כשהידיים מורמות באלכסון למעלה. מושכים את המרפקים למטה לכיוון הצלעות, וחוזרים לאט למעלה.',
    cues: [
      'מורידים את השכמות לפני שמכופפים את המרפקים',
      'מושכים את המרפקים לכיוון הכיסים',
      'החזה פתוח, הגוף לא נשען אחורה'
    ],
    mistake: 'מושכים עם הידיים בלבד והכתפיים עולות לאוזניים.',
    easier: 'משיכת שכמות בתלייה',
    harder: 'מתח בעזרת גומייה',
    muscles: {
      primary: ['lats'],
      secondary: ['biceps'],
      stabilizer: ['traps', 'abs']
    }
  },
  {
    id: 'band_face_pull',
    name: 'פייס פול בגומייה',
    yt: 'resistance band face pull proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 1,
    instructions: 'מחברים את העוגן בדלת בגובה הפנים או מעט מעל, סוגרים את הדלת ומשחילים את הגומייה. עומדים מול הדלת עם קצה בכל יד, הידיים ישרות קדימה. מושכים את הידיים לכיוון הפנים כשהמרפקים גבוהים ופתוחים לצדדים, וחוזרים לאט.',
    cues: [
      'המרפקים בגובה הכתפיים או מעל',
      'בסוף התנועה הידיים ליד האוזניים, כמו "שרירים"',
      'מצמידים את השכמות ועוצרים שנייה'
    ],
    mistake: 'המרפקים יורדים והתרגיל הופך לחתירה רגילה.',
    easier: 'פתיחת גומייה לצדדים',
    harder: 'פייס פול',
    muscles: {
      primary: ['delt_rear', 'traps'],
      secondary: [],
      stabilizer: ['abs', 'biceps']
    }
  },
  {
    id: 'band_pull_apart',
    name: 'פתיחת גומייה לצדדים',
    yt: 'band pull apart proper form',
    location: ['home'],
    equipment: 'גומייה',
    gear: ['band'],
    difficulty: 1,
    instructions: 'עומדים ומחזיקים את הגומייה בשתי ידיים ברוחב הכתפיים, הידיים ישרות קדימה בגובה הכתפיים. פותחים את הידיים לצדדים עד שהגומייה נוגעת בחזה. חוזרים לאט למרכז.',
    cues: [
      'הידיים כמעט ישרות לאורך כל התנועה',
      'מצמידים את השכמות בסוף התנועה',
      'הכתפיים למטה, רחוק מהאוזניים'
    ],
    mistake: 'מכופפים את המרפקים ומרימים את הכתפיים.',
    easier: 'Y-T-W על הבטן',
    harder: 'פייס פול בגומייה',
    muscles: {
      primary: ['delt_rear', 'traps'],
      secondary: [],
      stabilizer: ['abs', 'lats']
    }
  },
  {
    id: 'band_chest_press',
    name: 'לחיצת חזה בגומייה',
    yt: 'resistance band chest press door anchor proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 1,
    instructions: 'מחברים את העוגן בדלת בגובה הכתפיים, סוגרים את הדלת ומשחילים את הגומייה. עומדים עם הגב לדלת, רגל אחת מעט קדימה, וקצה בכל יד ליד החזה. דוחפים את הידיים קדימה עד שהן ישרות, וחוזרים לאט לחזה.',
    cues: [
      'המרפקים בזווית של כ-45° מהגוף',
      'הבטן מכווצת, הגוף לא נמשך אחורה עם הגומייה',
      'חוזרים לאט, כ-2 שניות'
    ],
    mistake: 'נשענים קדימה ומקשתים את הגב במקום לדחוף מהחזה.',
    easier: 'שכיבות סמיכה בשיפוע על ספה',
    harder: 'שכיבות סמיכה',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: ['abs', 'obliques']
    }
  },
  {
    id: 'band_fly',
    name: 'פרפר בגומייה',
    yt: 'resistance band chest fly proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 1,
    instructions: 'מחברים את העוגן בדלת בגובה הכתפיים, סוגרים את הדלת ומשחילים את הגומייה. עומדים עם הגב לדלת, הידיים פתוחות לצדדים וכמעט ישרות, קצה בכל יד. מקרבים את הידיים בקשת רחבה עד שהן נפגשות מול החזה, וחוזרים לאט לצדדים.',
    cues: [
      'המרפקים מעט כפופים ונשארים בזווית קבועה',
      'מדמיינים שמחבקים עץ גדול',
      'חוזרים לאט, בלי לתת לגומייה למשוך את הידיים אחורה'
    ],
    mistake: 'מכופפים ופושטים את המרפקים והופכים את התרגיל ללחיצה.',
    easier: 'לחיצת חזה בגומייה',
    harder: 'פרפר בכבלים',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front'],
      stabilizer: ['abs', 'biceps']
    }
  },
  {
    id: 'band_lateral_raise',
    name: 'הרחקה לצדדים בגומייה',
    yt: 'resistance band lateral raise proper form',
    location: ['home'],
    equipment: 'גומייה',
    gear: ['band'],
    difficulty: 1,
    instructions: 'עומדים על אמצע הגומייה, ומחזיקים קצה בכל יד ליד הירכיים. מרימים את הידיים לצדדים, המרפקים מעט כפופים, עד גובה הכתפיים. מורידים לאט חזרה לצדי הגוף.',
    cues: [
      'מרימים עד גובה הכתפיים, לא מעבר',
      'המרפקים מובילים, לא כפות הידיים',
      'הכתפיים למטה, בלי למשוך אותן לאוזניים'
    ],
    mistake: 'מרימים את הכתפיים לאוזניים ומנדנדים את הגוף.',
    easier: 'הרחקה לצד בגומייה ביד אחת',
    harder: 'הרחקה לצדדים',
    muscles: {
      primary: ['delt_side'],
      secondary: ['traps'],
      stabilizer: ['abs', 'delt_front']
    }
  },
  {
    id: 'band_shoulder_press',
    name: 'לחיצת כתפיים בגומייה',
    yt: 'resistance band shoulder press proper form',
    location: ['home'],
    equipment: 'גומייה',
    gear: ['band'],
    difficulty: 2,
    instructions: 'עומדים על אמצע הגומייה ברוחב הכתפיים, ומחזיקים קצה בכל יד בגובה הכתפיים, כפות הידיים פונות קדימה. דוחפים את הידיים למעלה עד שהן ישרות מעל הראש. מורידים לאט חזרה לגובה הכתפיים.',
    cues: [
      'הבטן והישבן מכווצים, הגב התחתון לא מתקשת',
      'הידיים עולות מעט לפני הראש, לא מאחוריו',
      'יורדים לאט עד גובה הכתפיים'
    ],
    mistake: 'מקשתים את הגב התחתון ונשענים אחורה כדי לדחוף.',
    easier: 'שכיבות סמיכה פייק',
    harder: 'לחיצת כתפיים עם משקולות',
    muscles: {
      primary: ['delt_front', 'delt_side'],
      secondary: ['triceps'],
      stabilizer: ['abs', 'traps', 'lower_back']
    }
  },
  {
    id: 'pallof_press',
    name: 'לחיצת פאלוף בגומייה',
    yt: 'pallof press resistance band proper form',
    location: ['home'],
    equipment: 'גומייה, עוגן לדלת',
    gear: ['band', 'anchor'],
    difficulty: 2,
    instructions: 'מחברים את העוגן בדלת בגובה החזה, סוגרים את הדלת ומשחילים את הגומייה. עומדים בצד לדלת, צעד או שניים הצידה עד שהגומייה מתוחה, ומחזיקים את הקצה בשתי ידיים צמוד לחזה. דוחפים את הידיים ישר קדימה, מחזיקים שנייה בלי להסתובב לכיוון הדלת, וחוזרים לחזה.',
    cues: [
      'הגוף לא מסתובב: הבטן מתנגדת למשיכה של הגומייה',
      'הידיים יוצאות ישר מהחזה קדימה',
      'עומדים ברוחב כתפיים, הברכיים מעט כפופות'
    ],
    mistake: 'הגוף מסתובב לכיוון הדלת והכתפיים נמשכות אחרי הגומייה.',
    easier: 'פלאנק צידי',
    harder: 'חוטב עצים בכבל',
    muscles: {
      primary: ['obliques'],
      secondary: ['abs'],
      stabilizer: ['glutes', 'lower_back']
    }
  }
]);
