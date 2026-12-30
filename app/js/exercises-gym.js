// תרגילי חדר כושר: מכונות, כבלים, משקולות ומוט.
window.WA = window.WA || {};
WA.exercises = (WA.exercises || []).concat([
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
    easier: 'חתירה במכונה עם תמיכת חזה',
    harder: 'חתירה בהטיה עם מוט',
    muscles: {
      primary: ['lats', 'traps'],
      secondary: ['delt_rear', 'biceps'],
      stabilizer: ['lower_back', 'abs']
    }
  },
  {
    id: 'lat_pulldown',
    name: 'פולי עליון',
    yt: 'lat pulldown proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם הירכיים נעולות מתחת לכרית, ואוחזים במוט מעט רחב מהכתפיים. מושכים את המוט אל החלק העליון של החזה, וחוזרים לאט עד שהידיים כמעט ישרות.',
    cues: [
      'מורידים קודם את השכמות למטה, ואז מושכים עם המרפקים',
      'החזה פתוח ומעט נטייה לאחור, בלי להתנדנד',
      'המרפקים יורדים כלפי הצלעות, לא אחורה מאחורי הגוף'
    ],
    mistake: 'מושכים את המוט מאחורי הראש או נשכבים לאחור כדי להזיז משקל כבד מדי.',
    easier: 'מתח במכונה מסייעת',
    harder: 'מתח',
    muscles: {
      primary: ['lats'],
      secondary: ['biceps', 'forearms'],
      stabilizer: ['traps', 'delt_rear', 'abs']
    }
  },
  {
    id: 'assisted_pullup',
    name: 'מתח במכונה מסייעת',
    yt: 'assisted pull up machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    assist: true,   // המשקל עוזר למתאמן, ולכן הצעת המשקל הפוכה
    difficulty: 1,
    instructions: 'עולים על המכונה, מניחים את הברכיים או הרגליים על הפלטפורמה ואוחזים בידיות שמעל הראש. מושכים את הגוף למעלה עד שהסנטר מעל הידיות, ויורדים לאט עד שהידיים ישרות.',
    cues: [
      'ככל שמוסיפים משקל במכונה, הסיוע גדל והתרגיל קל יותר',
      'מתחילים מהשכמות: מורידים אותן לפני שכופפים מרפקים',
      'הגוף זקוף, בלי להתנדנד או לבעוט'
    ],
    mistake: 'עולים רק חצי דרך ולא מיישרים את הידיים עד הסוף בירידה.',
    easier: 'פולי עליון',
    harder: 'מתח בירידה איטית',
    muscles: {
      primary: ['lats'],
      secondary: ['biceps', 'forearms'],
      stabilizer: ['traps', 'abs']
    }
  },
  {
    id: 'straight_arm_pulldown',
    name: 'משיכה בידיים ישרות בכבל',
    yt: 'straight arm cable pulldown proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'עומדים מול כבל עליון, אוחזים במוט או בחבל, ומטים מעט את הגוף קדימה. עם ידיים כמעט ישרות מורידים את הידית בקשת עד הירכיים, וחוזרים לאט למעלה.',
    cues: [
      'המרפקים נשארים מעט כפופים וקבועים לאורך כל התנועה',
      'מרגישים את הגב הרחב מושך, לא את הידיים',
      'הגו יציב, בלי להתכופף יותר בכל חזרה'
    ],
    mistake: 'כופפים את המרפקים ודוחפים למטה, וזה הופך לפשיטת מרפקים.',
    easier: 'פולי עליון בגומייה',
    harder: 'פולי עליון',
    muscles: {
      primary: ['lats'],
      secondary: [],
      stabilizer: ['triceps', 'abs']
    }
  },
  {
    id: 'chest_supported_row',
    name: 'חתירה במכונה עם תמיכת חזה',
    yt: 'chest supported machine row proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם החזה צמוד לכרית ואוחזים בידיות. מושכים את הידיות לאחור ומקרבים את השכמות, וחוזרים לאט עד שהידיים ישרות.',
    cues: [
      'החזה נשאר צמוד לכרית לאורך כל החזרה',
      'מקרבים את השכמות בסוף התנועה ומחזיקים רגע',
      'הכתפיים רחוקות מהאוזניים'
    ],
    mistake: 'מרימים את החזה מהכרית ומשתמשים בתנופה של הגוף.',
    easier: 'חתירה בגומייה',
    harder: 'חתירה בכבל בישיבה',
    muscles: {
      primary: ['lats', 'traps'],
      secondary: ['delt_rear'],
      stabilizer: ['biceps']
    }
  },
  {
    id: 'db_row',
    name: 'חתירה עם משקולת ביד אחת',
    yt: 'one arm dumbbell row proper form',
    location: ['gym'],
    equipment: 'משקולת, ספסל',
    difficulty: 1,
    instructions: 'מניחים ברך ויד אחת על הספסל, הגב ישר ומקביל לרצפה, והמשקולת ביד השנייה. מושכים את המשקולת אל המותן, וחוזרים לאט עד שהיד ישרה.',
    cues: [
      'מושכים את המרפק לכיוון המותן, לא ישר למעלה',
      'הגב שטוח והכתפיים מקבילות לרצפה, בלי לסובב את הגו',
      'בתחתית נותנים לשכמה להימתח מעט קדימה'
    ],
    mistake: 'מסובבים את הגו ופותחים את הכתף כדי להרים משקל כבד מדי.',
    easier: 'חתירה במכונה עם תמיכת חזה',
    harder: 'חתירה בהטיה עם מוט',
    muscles: {
      primary: ['lats'],
      secondary: ['traps', 'biceps', 'forearms'],
      stabilizer: ['delt_rear', 'obliques', 'lower_back']
    }
  },
  {
    id: 'barbell_row',
    name: 'חתירה בהטיה עם מוט',
    yt: 'barbell bent over row proper form',
    location: ['gym'],
    equipment: 'מוט',
    difficulty: 2,
    instructions: 'עומדים ברוחב אגן עם המוט בידיים, כופפים מעט ברכיים ומטים את הגו קדימה עם גב ישר. מושכים את המוט אל הבטן העליונה, וחוזרים לאט עד שהידיים ישרות.',
    cues: [
      'הגב נשאר ישר והזווית של הגו קבועה לאורך כל הסט',
      'המוט נשאר קרוב לרגליים',
      'מכווצים בטן לפני כל חזרה'
    ],
    mistake: 'מזדקפים ומתנדנדים עם הגו בכל חזרה כדי להרים את המוט.',
    easier: 'חתירה עם משקולת ביד אחת',
    harder: 'דדליפט עם מוט',
    muscles: {
      primary: ['lats', 'traps'],
      secondary: ['biceps', 'lower_back'],
      stabilizer: ['delt_rear', 'hamstrings', 'abs']
    }
  },
  {
    id: 'back_extension',
    name: 'פשיטת גב בספסל רומי',
    yt: 'back extension roman chair proper form',
    location: ['gym'],
    equipment: 'ספסל רומי',
    difficulty: 1,
    instructions: 'נכנסים לספסל כשהכרית מתחת לעצמות האגן והעקבים נעולים, הידיים על החזה. יורדים עם גב ישר עד כמעט 90 מעלות, ועולים עד שהגוף בקו ישר עם הרגליים.',
    cues: [
      'עולים רק עד קו ישר, לא מעבר',
      'הגב ישר לאורך כל התנועה, בלי לעגל',
      'מכווצים ישבן בחלק העליון'
    ],
    mistake: 'עולים מהר מדי ומקשתים את הגב התחתון מעבר לקו הגוף.',
    easier: 'סופרמן',
    harder: 'דדליפט רומני עם מוט',
    muscles: {
      primary: ['lower_back'],
      secondary: ['glutes', 'hamstrings'],
      stabilizer: []
    }
  },
  {
    id: 'deadlift',
    name: 'דדליפט עם מוט',
    yt: 'barbell deadlift proper form',
    location: ['gym'],
    equipment: 'מוט',
    difficulty: 3,
    instructions: 'עומדים עם המוט מעל אמצע כף הרגל, כופפים ירכיים וברכיים ואוחזים במוט בגב ישר. דוחפים את הרצפה ומזדקפים עד עמידה מלאה כשהמוט צמוד לרגליים, ומורידים אותו באותו מסלול.',
    cues: [
      'לוקחים אוויר ומכווצים בטן לפני שמרימים',
      'המוט נשאר צמוד לשוקיים ולירכיים כל הדרך',
      'הירכיים והכתפיים עולות יחד, הגב לא מתעגל'
    ],
    mistake: 'מעגלים את הגב התחתון כשמרימים את המוט מהרצפה.',
    easier: 'דדליפט רומני עם מוט',
    harder: 'דדליפט עם מוט כבד יותר',
    muscles: {
      primary: ['glutes', 'hamstrings', 'lower_back'],
      secondary: ['quads', 'traps', 'forearms'],
      stabilizer: ['lats', 'abs', 'obliques']
    }
  },
  {
    id: 'machine_chest_press',
    name: 'לחיצת חזה במכונה',
    yt: 'machine chest press proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'מכוונים את המושב כך שהידיות בגובה אמצע החזה, והגב צמוד למשענת. דוחפים את הידיות קדימה עד שהידיים כמעט ישרות, וחוזרים לאט עד מתיחה קלה בחזה.',
    cues: [
      'השכמות צמודות למשענת לאורך כל התנועה',
      'המרפקים מעט מתחת לגובה הכתפיים',
      'לא נועלים מרפקים בסוף הדחיפה'
    ],
    mistake: 'הכתפיים מתרוממות קדימה מהמשענת והתנועה עוברת לכתפיים.',
    easier: 'לחיצת חזה בגומייה',
    harder: 'לחיצת חזה עם משקולות',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: []
    }
  },
  {
    id: 'pec_deck',
    name: 'פרפר במכונה',
    yt: 'pec deck machine fly proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים עם הגב צמוד למשענת והידיים על הידיות בגובה החזה, מרפקים מעט כפופים. מקרבים את הידיים בקשת עד שהן נפגשות מול החזה, וחוזרים לאט עד מתיחה נוחה.',
    cues: [
      'זווית המרפקים קבועה, כאילו מחבקים עץ',
      'מכווצים את החזה רגע כשהידיים נפגשות',
      'בחזרה עוצרים לפני שהכתפיים נמתחות יותר מדי'
    ],
    mistake: 'פותחים את הידיים רחוק מדי לאחור ומעמיסים על הכתף הקדמית.',
    easier: 'פרפר בגומייה',
    harder: 'פרפר בכבלים',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front'],
      stabilizer: []
    }
  },
  {
    id: 'cable_fly',
    name: 'פרפר בכבלים',
    yt: 'cable chest fly proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'עומדים באמצע בין שני כבלים בגובה הכתפיים, רגל אחת מעט קדימה, וידית בכל יד. מקרבים את הידיים בקשת עד שהן נפגשות מול החזה, וחוזרים לאט עד מתיחה נוחה.',
    cues: [
      'המרפקים מעט כפופים ולא משנים זווית',
      'החזה פתוח והגו מעט נוטה קדימה',
      'שולטים בחזרה, לא נותנים לכבלים למשוך את הידיים'
    ],
    mistake: 'כופפים ומיישרים מרפקים, וזה הופך ללחיצה במקום פרפר.',
    easier: 'פרפר במכונה',
    harder: 'לחיצת חזה עם משקולות',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front'],
      stabilizer: ['abs']
    }
  },
  {
    id: 'db_bench',
    name: 'לחיצת חזה עם משקולות',
    yt: 'dumbbell bench press proper form',
    location: ['gym'],
    equipment: 'משקולות, ספסל',
    difficulty: 2,
    instructions: 'שוכבים על ספסל שטוח עם משקולת בכל יד בגובה החזה, כפות הרגליים על הרצפה. דוחפים את המשקולות למעלה עד שהידיים כמעט ישרות, ומורידים לאט חזרה לצדי החזה.',
    cues: [
      'השכמות מקורבות ולחוצות לספסל',
      'המרפקים בזווית של כ-45° מהגוף',
      'המשקולות נעות יחד ובשליטה'
    ],
    mistake: 'מורידים את המשקולות מהר מדי ונותנים להן ליפול לצדדים.',
    easier: 'לחיצת חזה במכונה',
    harder: 'לחיצת חזה עם מוט',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: ['abs']
    }
  },
  {
    id: 'bench_press',
    name: 'לחיצת חזה עם מוט',
    yt: 'barbell bench press proper form',
    location: ['gym'],
    equipment: 'מוט, ספסל',
    difficulty: 2,
    instructions: 'שוכבים על הספסל עם העיניים מתחת למוט, ואוחזים מעט רחב מהכתפיים. מורידים את המוט בשליטה אל אמצע החזה, ודוחפים חזרה למעלה עד שהידיים ישרות.',
    cues: [
      'השכמות מקורבות, כפות הרגליים יציבות על הרצפה',
      'פרקי הידיים ישרים, מעל המרפקים',
      'עובדים עם שומר או עם מעצורי ביטחון'
    ],
    mistake: 'מקפיצים את המוט מהחזה ומרימים את הישבן מהספסל.',
    easier: 'לחיצת חזה עם משקולות',
    harder: 'מקבילים',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: ['lats', 'abs']
    }
  },
  {
    id: 'incline_db_press',
    name: 'לחיצת חזה בשיפוע עם משקולות',
    yt: 'incline dumbbell press proper form',
    location: ['gym'],
    equipment: 'משקולות, ספסל',
    difficulty: 2,
    instructions: 'מכוונים ספסל לשיפוע של כ-30 מעלות ושוכבים עם משקולת בכל יד בגובה החזה העליון. דוחפים את המשקולות למעלה עד שהידיים כמעט ישרות, ומורידים לאט חזרה.',
    cues: [
      'שיפוע נמוך, כ-30°, כדי שהחזה יעבוד ולא רק הכתפיים',
      'השכמות צמודות לספסל',
      'מורידים עד גובה החזה העליון, לא עד הבטן'
    ],
    mistake: 'מגביהים את הספסל יותר מדי, והתרגיל הופך ללחיצת כתפיים.',
    easier: 'לחיצת חזה עם משקולות',
    harder: 'לחיצת חזה בשיפוע עם מוט',
    muscles: {
      primary: ['chest_upper'],
      secondary: ['chest_lower', 'delt_front', 'triceps'],
      stabilizer: []
    }
  },
  {
    id: 'dips',
    name: 'מקבילים',
    yt: 'chest dips proper form',
    location: ['gym'],
    equipment: 'מקבילים',
    difficulty: 3,
    instructions: 'נתמכים על המקבילים עם ידיים ישרות והגוף מעט נוטה קדימה. יורדים לאט עד שהמרפקים בזווית של כ-90 מעלות, ודוחפים חזרה למעלה.',
    cues: [
      'הכתפיים רחוקות מהאוזניים לאורך כל התנועה',
      'לא יורדים מעבר לטווח שנוח לכתפיים',
      'נטייה קדימה מעבידה יותר את החזה'
    ],
    mistake: 'יורדים עמוק מדי והכתפיים קורסות קדימה.',
    easier: 'מקבילים על כיסא',
    harder: 'מקבילים עם משקל',
    muscles: {
      primary: ['chest_lower', 'triceps'],
      secondary: ['chest_upper', 'delt_front'],
      stabilizer: ['abs']
    }
  },
  {
    id: 'machine_shoulder_press',
    name: 'לחיצת כתפיים במכונה',
    yt: 'machine shoulder press proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'מכוונים את המושב כך שהידיות בגובה הכתפיים, והגב צמוד למשענת. דוחפים את הידיות למעלה עד שהידיים כמעט ישרות, ומורידים לאט חזרה לגובה הכתפיים.',
    cues: [
      'הגב התחתון צמוד למשענת, בלי להקשית',
      'המרפקים מעט לפני הגוף',
      'לא נועלים מרפקים למעלה'
    ],
    mistake: 'מקשתים את הגב ודוחפים עם החזה במקום עם הכתפיים.',
    easier: 'לחיצת כתפיים בגומייה',
    harder: 'לחיצת כתפיים עם משקולות',
    muscles: {
      primary: ['delt_front', 'delt_side'],
      secondary: ['triceps'],
      stabilizer: ['traps']
    }
  },
  {
    id: 'db_shoulder_press',
    name: 'לחיצת כתפיים עם משקולות',
    yt: 'dumbbell shoulder press proper form',
    location: ['gym'],
    equipment: 'משקולות',
    difficulty: 2,
    instructions: 'יושבים או עומדים עם משקולת בכל יד בגובה הכתפיים, כפות הידיים פונות קדימה. דוחפים את המשקולות למעלה עד שהידיים כמעט ישרות מעל הראש, ומורידים לאט חזרה.',
    cues: [
      'מכווצים בטן כדי שהגב התחתון לא יתקשת',
      'המשקולות נעות מעט פנימה למעלה, בלי להתנגש',
      'מורידים עד גובה האוזניים בערך'
    ],
    mistake: 'נשענים לאחור ומקשתים את הגב כדי לדחוף משקל כבד.',
    easier: 'לחיצת כתפיים במכונה',
    harder: 'לחיצת כתפיים עם מוט',
    muscles: {
      primary: ['delt_front', 'delt_side'],
      secondary: ['triceps'],
      stabilizer: ['traps', 'abs']
    }
  },
  {
    id: 'lateral_raise',
    name: 'הרחקה לצדדים',
    yt: 'dumbbell lateral raise proper form',
    location: ['gym'],
    equipment: 'משקולות',
    difficulty: 1,
    instructions: 'עומדים עם משקולת קלה בכל יד לצד הגוף, מרפקים מעט כפופים. מרימים את הידיים לצדדים עד גובה הכתפיים, ומורידים לאט.',
    cues: [
      'מובילים עם המרפקים, לא עם כפות הידיים',
      'עוצרים בגובה הכתפיים',
      'משקל קל ותנועה איטית, בלי תנופה'
    ],
    mistake: 'מתנדנדים עם הגוף ומרימים את הכתפיים לכיוון האוזניים.',
    easier: 'הרחקה לצדדים בגומייה',
    harder: 'הרחקה לצד בכבל',
    muscles: {
      primary: ['delt_side'],
      secondary: ['traps'],
      stabilizer: ['delt_front']
    }
  },
  {
    id: 'cable_lateral_raise',
    name: 'הרחקה לצד בכבל',
    yt: 'cable lateral raise proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'עומדים בצד לכבל תחתון ואוחזים בידית ביד הרחוקה, כשהיד מול הגוף. מרימים את היד לצד עד גובה הכתף, ומורידים לאט חזרה.',
    cues: [
      'המרפק מעט כפוף וקבוע',
      'הגו זקוף, לא נוטים הצידה כדי להרים',
      'הכבל שומר על מתח גם בתחתית, אז מורידים בשליטה'
    ],
    mistake: 'מרימים את היד מעל גובה הכתף ומעלים את הכתף לאוזן.',
    easier: 'הרחקה לצדדים',
    harder: 'הרחקה לצד בכבל עם עצירה למעלה',
    muscles: {
      primary: ['delt_side'],
      secondary: [],
      stabilizer: ['traps', 'obliques']
    }
  },
  {
    id: 'reverse_pec_deck',
    name: 'פרפר הפוך במכונה',
    yt: 'reverse pec deck rear delt fly proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם הפנים למשענת והחזה צמוד אליה, ואוחזים בידיות כשהידיים ישרות מול הגוף. פותחים את הידיים לאחור בקשת עד קו הגוף, וחוזרים לאט.',
    cues: [
      'המרפקים מעט כפופים וקבועים',
      'חושבים על לדחוף את הידיות החוצה, לא למשוך אחורה',
      'הכתפיים למטה, רחוק מהאוזניים'
    ],
    mistake: 'מקרבים את השכמות חזק מדי, והתנועה עוברת לגב העליון במקום לכתף האחורית.',
    easier: 'פתיחת גומייה לצדדים',
    harder: 'פייס פול',
    muscles: {
      primary: ['delt_rear'],
      secondary: ['traps'],
      stabilizer: []
    }
  },
  {
    id: 'face_pull',
    name: 'פייס פול',
    yt: 'cable face pull proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'מכוונים כבל עם חבל לגובה הפנים ואוחזים בקצוות החבל. מושכים את החבל לכיוון הפנים ומפרידים את הידיים לצדדים, וחוזרים לאט עד שהידיים ישרות.',
    cues: [
      'המרפקים גבוהים, בגובה הכתפיים או מעליהם',
      'בסוף התנועה הידיים ליד האוזניים, כמו תנוחת שריר',
      'משקל קל, עם עצירה קצרה בסוף'
    ],
    mistake: 'משתמשים במשקל כבד ונשענים לאחור, והמרפקים צונחים.',
    easier: 'פייס פול בגומייה',
    harder: 'Y-T-W על הבטן',
    muscles: {
      primary: ['delt_rear', 'traps'],
      secondary: [],
      stabilizer: ['delt_side', 'abs']
    }
  },
  {
    id: 'shrug',
    name: 'משיכת כתפיים עם מוט',
    yt: 'barbell shrug proper form',
    location: ['gym'],
    equipment: 'מוט',
    difficulty: 1,
    instructions: 'עומדים זקוף עם המוט בידיים ישרות מול הירכיים. מרימים את הכתפיים ישר למעלה לכיוון האוזניים, מחזיקים רגע, ומורידים לאט.',
    cues: [
      'התנועה ישר למעלה ולמטה, בלי לגלגל את הכתפיים',
      'הידיים ישרות, לא מכופפים מרפקים',
      'עוצרים שנייה למעלה'
    ],
    mistake: 'מגלגלים את הכתפיים במעגלים, מה שלא מוסיף עבודה ומעמיס על המפרק.',
    easier: 'משיכת כתפיים עם משקולות',
    harder: 'דדליפט עם מוט',
    muscles: {
      primary: ['traps'],
      secondary: ['forearms'],
      stabilizer: ['abs', 'lower_back']
    }
  },
  {
    id: 'db_curl',
    name: 'כפיפת מרפקים עם משקולות',
    yt: 'dumbbell bicep curl proper form',
    location: ['gym'],
    equipment: 'משקולות',
    difficulty: 1,
    instructions: 'עומדים עם משקולת בכל יד, הידיים ישרות לצד הגוף וכפות הידיים פונות קדימה. מכופפים את המרפקים ומרימים את המשקולות לכיוון הכתפיים, ומורידים לאט.',
    cues: [
      'המרפקים צמודים לגוף ולא זזים קדימה',
      'בלי תנופה מהגב',
      'מורידים עד יישור כמעט מלא'
    ],
    mistake: 'מתנדנדים עם הגוף כדי להרים את המשקולות.',
    easier: 'כפיפת מרפקים בגומייה',
    harder: 'כפיפת מרפקים עם מוט',
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms'],
      stabilizer: ['delt_front']
    }
  },
  {
    id: 'hammer_curl',
    name: 'פטישים',
    yt: 'dumbbell hammer curl proper form',
    location: ['gym'],
    equipment: 'משקולות',
    difficulty: 1,
    instructions: 'עומדים עם משקולת בכל יד לצד הגוף, כפות הידיים פונות זו לזו. מכופפים את המרפקים ומרימים את המשקולות לכיוון הכתפיים בלי לסובב את כף היד, ומורידים לאט.',
    cues: [
      'האגודל מצביע למעלה לאורך כל התנועה',
      'המרפקים צמודים לגוף',
      'עולים ויורדים בשליטה, בלי תנופה'
    ],
    mistake: 'המרפקים זזים קדימה והכתף עושה חלק מהעבודה.',
    easier: 'פטישים בגומייה',
    harder: 'כפיפת מרפקים עם מוט',
    muscles: {
      primary: ['biceps', 'forearms'],
      secondary: [],
      stabilizer: ['delt_front']
    }
  },
  {
    id: 'barbell_curl',
    name: 'כפיפת מרפקים עם מוט',
    yt: 'barbell bicep curl proper form',
    location: ['gym'],
    equipment: 'מוט',
    difficulty: 1,
    instructions: 'עומדים עם המוט בידיים ברוחב כתפיים, כפות הידיים פונות קדימה והידיים ישרות. מכופפים את המרפקים ומרימים את המוט לכיוון החזה, ומורידים לאט.',
    cues: [
      'המרפקים קבועים לצד הגוף',
      'הגב זקוף והבטן מכווצת',
      'מורידים לאט, כ-2 שניות'
    ],
    mistake: 'נשענים לאחור ומשתמשים בגב כדי להניף את המוט.',
    easier: 'כפיפת מרפקים עם משקולות',
    harder: 'כפיפת מרפקים בספסל כומר',
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms'],
      stabilizer: ['delt_front', 'abs']
    }
  },
  {
    id: 'preacher_curl',
    name: 'כפיפת מרפקים בספסל כומר',
    yt: 'preacher curl machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם החלק האחורי של הזרועות על הכרית המשופעת, ואוחזים בידיות. מכופפים את המרפקים ומרימים את הידיות לכיוון הכתפיים, ומורידים לאט עד יישור כמעט מלא.',
    cues: [
      'הזרועות צמודות לכרית לכל אורך התנועה',
      'בתחתית לא נועלים את המרפק ולא נותנים למשקל ליפול',
      'מכווצים את היד הקדמית למעלה'
    ],
    mistake: 'מרימים את המרפקים מהכרית או מפילים את המשקל בירידה.',
    easier: 'כפיפת מרפקים עם משקולות',
    harder: 'כפיפת מרפקים עם מוט',
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms'],
      stabilizer: []
    }
  },
  {
    id: 'cable_pushdown',
    name: 'פשיטת מרפקים בכבל',
    yt: 'cable tricep pushdown proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'עומדים מול כבל עליון עם מוט או חבל, המרפקים צמודים לגוף ומכופפים. דוחפים את הידית למטה עד שהידיים ישרות, וחוזרים לאט עד שהאמות מקבילות לרצפה בערך.',
    cues: [
      'המרפקים נשארים צמודים לצלעות ולא זזים',
      'רק האמה זזה, הכתפיים במקום',
      'מיישרים עד הסוף ומכווצים רגע'
    ],
    mistake: 'המרפקים זזים קדימה ואחורה ונשענים עם הגוף על הכבל.',
    easier: 'פשיטת מרפקים בגומייה',
    harder: 'פשיטת מרפקים מעל הראש בכבל',
    muscles: {
      primary: ['triceps'],
      secondary: [],
      stabilizer: ['abs']
    }
  },
  {
    id: 'cable_overhead_ext',
    name: 'פשיטת מרפקים מעל הראש בכבל',
    yt: 'cable overhead tricep extension proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'עומדים עם הגב לכבל, אוחזים בחבל מאחורי הראש והמרפקים מכופפים ומכוונים קדימה. מיישרים את המרפקים ודוחפים את החבל קדימה ולמעלה, וחוזרים לאט.',
    cues: [
      'המרפקים קרובים לראש ולא נפתחים לצדדים',
      'רגל אחת קדימה לשיווי משקל',
      'הבטן מכווצת, הגב לא מתקשת'
    ],
    mistake: 'המרפקים נפתחים החוצה והגב מתקשת.',
    easier: 'פשיטת מרפקים בכבל',
    harder: 'מוחץ גולגולות',
    muscles: {
      primary: ['triceps'],
      secondary: [],
      stabilizer: ['abs', 'delt_front']
    }
  },
  {
    id: 'skull_crusher',
    name: 'מוחץ גולגולות',
    yt: 'ez bar skull crusher proper form',
    location: ['gym'],
    equipment: 'מוט EZ, ספסל',
    difficulty: 2,
    instructions: 'שוכבים על ספסל עם מוט EZ בידיים ישרות מעל החזה. מכופפים רק את המרפקים ומורידים את המוט לכיוון המצח, ומיישרים חזרה למעלה.',
    cues: [
      'הזרועות נשארות כמעט אנכיות, רק האמות זזות',
      'המרפקים מכוונים למעלה, לא נפתחים לצדדים',
      'מורידים לאט ובשליטה מלאה'
    ],
    mistake: 'המרפקים נפתחים לצדדים והתרגיל הופך ללחיצה.',
    easier: 'פשיטת מרפקים בכבל',
    harder: 'מקבילים',
    muscles: {
      primary: ['triceps'],
      secondary: [],
      stabilizer: ['delt_front', 'lats']
    }
  },
  {
    id: 'leg_press',
    name: 'לחיצת רגליים',
    yt: 'leg press machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם הגב צמוד למשענת וכפות הרגליים על המשטח ברוחב כתפיים. משחררים את המעצורים ומורידים את המשטח לאט עד שהברכיים בזווית של כ-90 מעלות, ודוחפים חזרה.',
    cues: [
      'הגב התחתון והאגן נשארים צמודים למושב',
      'הברכיים בכיוון האצבעות',
      'לא נועלים ברכיים למעלה'
    ],
    mistake: 'יורדים עמוק מדי והאגן מתרומם מהמושב, והגב התחתון מתעגל.',
    easier: 'סקוואט',
    harder: 'האק סקוואט',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['calves']
    }
  },
  {
    id: 'leg_extension',
    name: 'פשיטת ברכיים במכונה',
    yt: 'leg extension machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם הגב צמוד למשענת והכרית מעל הקרסוליים, הברכיים בקו ציר המכונה. מיישרים את הברכיים ומרימים את הכרית, ומורידים לאט.',
    cues: [
      'מכוונים את המכונה כך שהברך מול ציר הסיבוב',
      'מחזיקים רגע למעלה עם ארבע ראשי מכווץ',
      'מורידים לאט, לא נותנים למשקל ליפול'
    ],
    mistake: 'מניפים את הרגליים בתנופה ומרימים את הישבן מהמושב.',
    easier: 'ישיבה על הקיר',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads'],
      secondary: [],
      stabilizer: []
    }
  },
  {
    id: 'leg_curl',
    name: 'כפיפת ברכיים במכונה',
    yt: 'leg curl machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'נכנסים למכונה כשהכרית מעל העקבים והברכיים בקו ציר המכונה. מכופפים את הברכיים ומושכים את הכרית לכיוון הישבן, וחוזרים לאט.',
    cues: [
      'האגן צמוד למושב או לספסל',
      'מכופפים עד הסוף ומחזיקים רגע',
      'הירידה איטית, כ-2 שניות'
    ],
    mistake: 'מרימים את האגן כדי לעזור למשיכה.',
    easier: 'גשר ישבן',
    harder: 'דדליפט רומני עם מוט',
    muscles: {
      primary: ['hamstrings'],
      secondary: [],
      stabilizer: ['calves']
    }
  },
  {
    id: 'hip_abduction',
    name: 'הרחקת ירכיים במכונה',
    yt: 'hip abduction machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם הגב צמוד למשענת והכריות בצד החיצוני של הברכיים. פותחים את הרגליים לצדדים ככל שנוח, וחוזרים לאט.',
    cues: [
      'יושבים זקוף ולא נעזרים בידיים',
      'מחזיקים רגע בפתיחה המלאה',
      'שולטים בחזרה, בלי לתת למשקולות להתנגש'
    ],
    mistake: 'עובדים מהר עם תנופה ולא שולטים בחזרה.',
    easier: 'לאנג\' צידי',
    harder: 'גשר ישבן ברגל אחת',
    muscles: {
      primary: ['glutes'],
      secondary: [],
      stabilizer: []
    }
  },
  {
    id: 'goblet_squat',
    name: 'סקוואט גביע',
    yt: 'goblet squat proper form',
    location: ['gym'],
    equipment: 'משקולת',
    difficulty: 1,
    instructions: 'עומדים ברוחב כתפיים ומחזיקים משקולת אנכית צמודה לחזה. יורדים לסקוואט עד שהירכיים מקבילות לרצפה, וחוזרים לעמידה.',
    cues: [
      'המשקולת צמודה לחזה והמרפקים מכוונים למטה',
      'החזה פתוח והגב ישר',
      'הברכיים בכיוון האצבעות'
    ],
    mistake: 'הגו נופל קדימה והגב מתעגל בתחתית.',
    easier: 'סקוואט',
    harder: 'סקוואט עם מוט',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: [],
      stabilizer: ['abs', 'lower_back', 'hamstrings']
    }
  },
  {
    id: 'calf_raise_machine',
    name: 'הרמות עקבים במכונה',
    yt: 'standing calf raise machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'עומדים במכונה עם הכריות על הכתפיים וקדמת כפות הרגליים על הקצה, העקבים באוויר. עולים על קצות האצבעות גבוה ככל האפשר, ויורדים לאט עד מתיחה בשוק.',
    cues: [
      'הברכיים ישרות אבל לא נעולות',
      'מחזיקים שנייה למעלה',
      'טווח מלא: יורדים עד מתיחה ועולים עד הסוף'
    ],
    mistake: 'קופצים קפיצות קטנות ומהירות בלי טווח תנועה מלא.',
    easier: 'הרמות עקבים',
    harder: 'הרמות עקבים ברגל אחת על מדרגה',
    muscles: {
      primary: ['calves'],
      secondary: [],
      stabilizer: ['abs']
    }
  },
  {
    id: 'seated_calf_raise',
    name: 'הרמות עקבים בישיבה',
    yt: 'seated calf raise machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 1,
    instructions: 'יושבים במכונה עם הכרית מעל הברכיים וקדמת כפות הרגליים על המשטח. מרימים את העקבים גבוה ככל האפשר, ויורדים לאט עד מתיחה בשוק.',
    cues: [
      'מחזיקים שנייה למעלה',
      'יורדים עד מתיחה מלאה בתחתית',
      'קצב איטי וקבוע, בלי להקפיץ'
    ],
    mistake: 'עובדים בטווח קצר ומהיר בלי לרדת עד מתיחה.',
    easier: 'הרמות עקבים',
    harder: 'הרמות עקבים במכונה',
    muscles: {
      primary: ['calves'],
      secondary: [],
      stabilizer: []
    }
  },
  {
    id: 'hack_squat',
    name: 'האק סקוואט',
    yt: 'hack squat machine proper form',
    location: ['gym'],
    equipment: 'מכונה',
    difficulty: 2,
    instructions: 'נעמדים במכונה עם הגב צמוד למשענת והכתפיים מתחת לכריות, כפות הרגליים ברוחב כתפיים. יורדים לאט עד שהירכיים מקבילות למשטח, ודוחפים חזרה למעלה.',
    cues: [
      'הגב והאגן צמודים למשענת',
      'הברכיים בכיוון האצבעות',
      'דוחפים דרך כל כף הרגל, לא רק דרך האצבעות'
    ],
    mistake: 'העקבים מתרוממים מהמשטח והברכיים נופלות פנימה.',
    easier: 'לחיצת רגליים',
    harder: 'סקוואט עם מוט',
    muscles: {
      primary: ['quads'],
      secondary: ['glutes'],
      stabilizer: ['hamstrings', 'calves']
    }
  },
  {
    id: 'walking_lunge',
    name: 'לאנג\'ים בהליכה עם משקולות',
    yt: 'dumbbell walking lunge proper form',
    location: ['gym'],
    equipment: 'משקולות',
    difficulty: 2,
    instructions: 'עומדים עם משקולת בכל יד לצד הגוף. צועדים צעד ארוך קדימה ויורדים עד ששתי הברכיים בזווית של כ-90 מעלות, ואז דוחפים עם הרגל הקדמית וממשיכים לצעד הבא ברגל השנייה.',
    cues: [
      'הגו זקוף והכתפיים לאחור',
      'הברך הקדמית מעל הקרסול, לא נופלת פנימה',
      'הברך האחורית כמעט נוגעת ברצפה'
    ],
    mistake: 'צעדים קצרים מדי, כך שהברך הקדמית בורחת הרבה קדימה מעבר לאצבעות.',
    easier: 'לאנג\'ים לאחור',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'obliques', 'calves']
    }
  },
  {
    id: 'barbell_rdl',
    name: 'דדליפט רומני עם מוט',
    yt: 'barbell romanian deadlift proper form',
    location: ['gym'],
    equipment: 'מוט',
    difficulty: 2,
    instructions: 'עומדים עם המוט בידיים מול הירכיים, הברכיים מעט כפופות. דוחפים את האגן לאחור ומורידים את המוט לאורך הרגליים עד מתיחה באחורי הירך, וחוזרים לעמידה.',
    cues: [
      'התנועה מגיעה מהירכיים, לא מכפיפת הגב',
      'המוט צמוד לרגליים כל הדרך',
      'הברכיים מעט כפופות וקבועות'
    ],
    mistake: 'מעגלים את הגב כדי להוריד את המוט נמוך יותר.',
    easier: 'דדליפט רומני ברגל אחת',
    harder: 'דדליפט עם מוט',
    muscles: {
      primary: ['hamstrings', 'glutes'],
      secondary: ['lower_back', 'forearms'],
      stabilizer: ['traps', 'lats', 'abs']
    }
  },
  {
    id: 'hip_thrust',
    name: 'היפ תראסט עם מוט',
    yt: 'barbell hip thrust proper form',
    location: ['gym'],
    equipment: 'מוט, ספסל',
    difficulty: 2,
    instructions: 'יושבים על הרצפה עם הגב העליון נשען על קצה הספסל והמוט על קפל הירך, עם ריפוד. דוחפים את האגן למעלה עד שהגוף בקו ישר מהכתפיים לברכיים, ויורדים לאט.',
    cues: [
      'הסנטר מעט לכיוון החזה והמבט קדימה',
      'השוקיים אנכיות בחלק העליון',
      'מכווצים ישבן חזק למעלה, בלי להקשית את הגב'
    ],
    mistake: 'מקשתים את הגב התחתון בחלק העליון במקום לסיים עם הישבן.',
    easier: 'גשר ישבן',
    harder: 'היפ תראסט ברגל אחת',
    muscles: {
      primary: ['glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['quads', 'abs']
    }
  },
  {
    id: 'back_squat',
    name: 'סקוואט עם מוט',
    yt: 'barbell back squat proper form',
    location: ['gym'],
    equipment: 'מוט',
    difficulty: 3,
    instructions: 'עומדים עם המוט על הגב העליון, לא על הצוואר, ורגליים ברוחב כתפיים. יורדים בשליטה עד שהירכיים מקבילות לרצפה או מעט מתחת, ודוחפים חזרה לעמידה.',
    cues: [
      'לוקחים אוויר ומכווצים בטן לפני כל ירידה',
      'הברכיים בכיוון האצבעות והעקבים על הרצפה',
      'עובדים בתוך מתקן עם מעצורי ביטחון'
    ],
    mistake: 'הברכיים נופלות פנימה בעלייה והגב מתעגל בתחתית.',
    easier: 'סקוואט גביע',
    harder: 'סקוואט עם מוט כבד יותר',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings', 'lower_back'],
      stabilizer: ['abs', 'obliques', 'calves']
    }
  },
  {
    id: 'captain_chair',
    name: 'הרמת ברכיים בכיסא קפטן',
    yt: 'captain chair knee raise proper form',
    location: ['gym'],
    equipment: 'מתקן',
    difficulty: 1,
    instructions: 'נתמכים על האמות במתקן, הגב צמוד למשענת והרגליים תלויות. מרימים את הברכיים לכיוון החזה ומעגלים מעט את האגן, ויורדים לאט.',
    cues: [
      'מגלגלים את האגן למעלה בסוף, לא רק מרימים ברכיים',
      'הגב נשאר צמוד למשענת',
      'יורדים לאט בלי להתנדנד'
    ],
    mistake: 'מניפים את הרגליים בתנופה ולא מגלגלים את האגן.',
    easier: 'הרמות רגליים בשכיבה',
    harder: 'הרמת ברכיים בתלייה',
    muscles: {
      primary: ['abs'],
      secondary: [],
      stabilizer: ['obliques']
    }
  },
  {
    id: 'cable_crunch',
    name: 'כפיפות בטן בכבל',
    yt: 'kneeling cable crunch proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 1,
    instructions: 'כורעים מול כבל עליון ואוחזים בחבל ליד הראש. מעגלים את הגו ומורידים את המרפקים לכיוון הברכיים, וחוזרים לאט.',
    cues: [
      'האגן נשאר במקום, רק הגב מתעגל',
      'הידיים קבועות ליד הראש, לא מושכות',
      'נושפים בירידה ומכווצים בטן'
    ],
    mistake: 'יושבים על העקבים ומושכים עם הידיים והירכיים במקום עם הבטן.',
    easier: 'כפיפות בטן',
    harder: 'הרמת ברכיים בכיסא קפטן',
    muscles: {
      primary: ['abs'],
      secondary: [],
      stabilizer: ['obliques']
    }
  },
  {
    id: 'woodchop',
    name: 'חוטב עצים בכבל',
    yt: 'cable woodchop proper form',
    location: ['gym'],
    equipment: 'כבל',
    difficulty: 2,
    instructions: 'עומדים בצד לכבל גבוה, אוחזים בידית בשתי ידיים מעל הכתף הקרובה. מושכים את הידית באלכסון למטה אל הירך הרחוקה תוך סיבוב הגו, וחוזרים לאט.',
    cues: [
      'הסיבוב מגיע מהגו, הידיים כמעט ישרות',
      'הרגל האחורית מסתובבת עם התנועה',
      'שולטים בחזרה, לא נותנים לכבל למשוך'
    ],
    mistake: 'מושכים רק עם הידיים בלי לסובב את הגו.',
    easier: 'לחיצת פאלוף בגומייה',
    harder: 'חוטב עצים בכבל עם משקל כבד יותר',
    muscles: {
      primary: ['obliques'],
      secondary: ['abs'],
      stabilizer: ['delt_front', 'glutes']
    }
  }
]);
