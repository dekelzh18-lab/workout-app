// 35 תרגילי בית במשקל גוף (רגליים, חזה, גב, כתפיים ובטן). השדות לפי "מה יש בכל תרגיל" ב-SPEC.md.
window.WA = window.WA || {};
WA.exercises = (WA.exercises || []).concat([
  {
    id: 'squat',
    name: 'סקוואט',
    yt: 'bodyweight squat proper form',
    location: ['home'],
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
    }
  },
  {
    id: 'sumo_squat',
    name: 'סקוואט סומו',
    yt: 'bodyweight sumo squat proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 1,
    instructions: 'עומדים בעמידה רחבה, הרבה מעבר לרוחב הכתפיים, וכפות הרגליים פונות החוצה. יורדים ישר למטה עם גב זקוף עד שהירכיים מקבילות לרצפה, ודוחפים דרך העקבים חזרה לעמידה.',
    cues: [
      'הברכיים נפתחות החוצה בכיוון האצבעות',
      'הגו נשאר זקוף, לא נוטים קדימה',
      'בסוף התנועה מכווצים את הישבן'
    ],
    mistake: 'הברכיים קורסות פנימה במקום לעקוב אחרי כפות הרגליים.',
    easier: 'סקוואט',
    harder: 'סקוואט קפיצה',
    muscles: {
      primary: ['glutes', 'quads'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'lower_back']
    }
  },
  {
    id: 'wall_sit',
    name: 'ישיבה על הקיר',
    yt: 'wall sit proper form',
    location: ['home'],
    equipment: 'קיר',
    difficulty: 1,
    instructions: 'נשענים עם הגב על הקיר ומחליקים למטה עד שהירכיים מקבילות לרצפה והברכיים בזווית ישרה. מחזיקים את התנוחה לאורך כל הזמן שנקבע, ואז מחליקים חזרה למעלה.',
    cues: [
      'הגב כולו צמוד לקיר, כולל הגב התחתון',
      'הברכיים מעל הקרסוליים, לא עוברות את האצבעות',
      'נושמים באופן רגיל, לא עוצרים את הנשימה'
    ],
    mistake: 'נשענים עם הידיים על הירכיים כדי להקל על הרגליים.',
    easier: 'סקוואט',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads'],
      secondary: ['glutes'],
      stabilizer: ['abs', 'calves']
    }
  },
  {
    id: 'reverse_lunge',
    name: 'לאנג\'ים לאחור',
    yt: 'reverse lunge proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 2,
    instructions: 'עומדים זקוף, רגליים ברוחב אגן. לוקחים צעד גדול אחורה ויורדים עד ששתי הברכיים כפופות בכ-90 מעלות, והברך האחורית כמעט נוגעת ברצפה. דוחפים דרך העקב של הרגל הקדמית, חוזרים לעמידה ומחליפים רגל.',
    cues: [
      'רוב המשקל על הרגל הקדמית',
      'הברך הקדמית מעל הקרסול, לא נופלת פנימה',
      'הגו זקוף והבטן מכווצת'
    ],
    mistake: 'הצעד קצר מדי, והברך הקדמית בורחת הרבה קדימה מעבר לאצבעות.',
    easier: 'סקוואט',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'obliques', 'calves']
    }
  },
  {
    id: 'lateral_lunge',
    name: 'לאנג\' צידי',
    yt: 'lateral lunge proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 2,
    instructions: 'עומדים עם רגליים צמודות. לוקחים צעד רחב הצידה, כופפים את הברך של הרגל שזזה ושולחים את האגן אחורה, בזמן שהרגל השנייה נשארת ישרה. דוחפים דרך העקב וחוזרים למרכז.',
    cues: [
      'האגן הולך אחורה, כמו בסקוואט',
      'שתי כפות הרגליים צמודות לרצפה ופונות קדימה',
      'החזה פתוח והגב ישר'
    ],
    mistake: 'העקב של הרגל הכפופה מתרומם והמשקל עובר לאצבעות.',
    easier: 'סקוואט סומו',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['glutes', 'quads'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'obliques']
    }
  },
  {
    id: 'step_up',
    name: 'עלייה על כיסא',
    yt: 'step up proper form',
    location: ['home'],
    equipment: 'כיסא',
    difficulty: 2,
    instructions: 'עומדים מול כיסא יציב ומניחים עליו כף רגל אחת שלמה. דוחפים דרך העקב של הרגל העליונה ועולים עד עמידה מלאה על הכיסא. יורדים לאט, ומבצעים את כל החזרות לפני שמחליפים רגל.',
    cues: [
      'הרגל העליונה עושה את העבודה, לא קופצים מהרגל התחתונה',
      'הברך העליונה בכיוון האצבעות',
      'יורדים בשליטה, לא נופלים למטה'
    ],
    mistake: 'דוחפים חזק מהרגל שעל הרצפה, והרגל העליונה כמעט לא עובדת.',
    easier: 'לאנג\'ים לאחור',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'calves']
    }
  },
  {
    id: 'bulgarian_squat',
    name: 'סקוואט בולגרי',
    yt: 'bulgarian split squat bodyweight form',
    location: ['home'],
    equipment: 'כיסא או ספה',
    difficulty: 3,
    instructions: 'עומדים כשני צעדים לפני כיסא או ספה, ומניחים מאחור את גב כף הרגל האחורית על המושב. יורדים ישר למטה עד שהירך הקדמית מקבילה לרצפה, ודוחפים דרך העקב הקדמי חזרה למעלה. מסיימים את כל החזרות ומחליפים רגל.',
    cues: [
      'רוב המשקל על הרגל הקדמית',
      'הברך הקדמית בכיוון האצבעות',
      'הגו זקוף או נוטה מעט קדימה, הבטן מכווצת'
    ],
    mistake: 'עומדים קרוב מדי לכיסא, והברך הקדמית נדחקת הרבה קדימה והעקב מתרומם.',
    easier: 'לאנג\'ים לאחור',
    harder: 'סקוואט קפיצה',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'obliques', 'calves']
    }
  },
  {
    id: 'jump_squat',
    name: 'סקוואט קפיצה',
    yt: 'jump squat proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 3,
    instructions: 'עומדים ברוחב כתפיים ויורדים לסקוואט. מהתחתית קופצים בכוח למעלה ככל האפשר. נוחתים רך על כריות כפות הרגליים, ויורדים ישר לסקוואט הבא.',
    cues: [
      'נוחתים בשקט, עם ברכיים כפופות',
      'הברכיים בכיוון האצבעות בנחיתה',
      'הידיים מניפות למעלה ועוזרות לקפיצה'
    ],
    mistake: 'נוחתים עם רגליים ישרות, או שהברכיים קורסות פנימה בנחיתה.',
    easier: 'סקוואט',
    harder: 'סקוואט בולגרי',
    muscles: {
      primary: ['quads', 'glutes'],
      secondary: ['calves'],
      stabilizer: ['abs', 'hamstrings']
    }
  },
  {
    id: 'glute_bridge',
    name: 'גשר ישבן',
    yt: 'glute bridge proper form',
    location: ['home'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'שוכבים על הגב, ברכיים כפופות וכפות רגליים על הרצפה ברוחב אגן. דוחפים דרך העקבים ומרימים את האגן עד שהגוף בקו ישר מהכתפיים עד הברכיים. מחזיקים רגע למעלה ויורדים לאט.',
    cues: [
      'מכווצים חזק את הישבן בנקודה העליונה',
      'הצלעות למטה, לא מקשתים את הגב',
      'דוחפים דרך העקבים, לא דרך האצבעות'
    ],
    mistake: 'מרימים את האגן גבוה מדי ומקשתים את הגב התחתון במקום לכווץ את הישבן.',
    easier: 'סופרמן',
    harder: 'גשר ישבן ברגל אחת',
    muscles: {
      primary: ['glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'lower_back']
    }
  },
  {
    id: 'single_leg_bridge',
    name: 'גשר ישבן ברגל אחת',
    yt: 'single leg glute bridge proper form',
    location: ['home'],
    equipment: 'מזרן',
    difficulty: 2,
    instructions: 'שוכבים על הגב, כף רגל אחת על הרצפה והרגל השנייה ישרה באוויר. דוחפים דרך העקב של הרגל שעל הרצפה ומרימים את האגן עד קו ישר. יורדים לאט, מסיימים את החזרות ומחליפים רגל.',
    cues: [
      'האגן נשאר ישר, לא נוטה לצד',
      'מכווצים את הישבן למעלה',
      'הרגל באוויר נשארת בקו עם הירך השנייה'
    ],
    mistake: 'האגן צונח לצד של הרגל המורמת.',
    easier: 'גשר ישבן',
    harder: 'היפ תראסט עם מוט',
    muscles: {
      primary: ['glutes'],
      secondary: ['hamstrings'],
      stabilizer: ['abs', 'obliques', 'lower_back']
    }
  },
  {
    id: 'straight_leg_bridge',
    name: 'גשר ישבן ברגליים ישרות',
    yt: 'straight leg hip bridge on chair hamstring',
    location: ['home'],
    equipment: 'כיסא או ספה',
    difficulty: 2,
    instructions: 'שוכבים על הגב, העקבים על מושב של כיסא או ספה והרגליים כמעט ישרות. לוחצים עם העקבים למטה ומרימים את האגן עד שהגוף בקו ישר מהכתפיים עד העקבים. יורדים לאט עד שהאגן כמעט נוגע ברצפה.',
    cues: [
      'לוחצים עם העקבים, לא עם הגב התחתון',
      'הברכיים כמעט ישרות, רק מעט כפופות',
      'מחזיקים שנייה למעלה ומכווצים את הישבן'
    ],
    mistake: 'הגב התחתון מתקשת למעלה במקום שהאגן יעלה בכוח הרגליים.',
    easier: 'גשר ישבן',
    harder: 'דדליפט רומני ברגל אחת',
    muscles: {
      primary: ['hamstrings', 'glutes'],
      secondary: ['lower_back'],
      stabilizer: ['abs', 'calves']
    }
  },
  {
    id: 'single_leg_rdl',
    name: 'דדליפט רומני ברגל אחת',
    yt: 'single leg romanian deadlift bodyweight form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 2,
    instructions: 'עומדים על רגל אחת עם ברך מעט כפופה. מטים את הגו קדימה מהירך, בזמן שהרגל השנייה עולה אחורה, עד שהגו כמעט מקביל לרצפה. חוזרים לעמידה בכיווץ הישבן, ומחליפים רגל אחרי כל החזרות.',
    cues: [
      'הגב ישר מהראש עד העקב של הרגל האחורית',
      'האגן נשאר ישר, לא נפתח לצד',
      'הברך של רגל העמידה מעט כפופה ויציבה'
    ],
    mistake: 'מעגלים את הגב ומושיטים יד לרצפה במקום לקפל מהירך.',
    easier: 'גשר ישבן',
    harder: 'דדליפט רומני עם מוט',
    muscles: {
      primary: ['hamstrings', 'glutes'],
      secondary: ['lower_back'],
      stabilizer: ['abs', 'obliques', 'calves']
    }
  },
  {
    id: 'calf_raise',
    name: 'הרמות עקבים',
    yt: 'bodyweight calf raise proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 1,
    instructions: 'עומדים זקוף, רגליים ברוחב אגן. עולים על קצות האצבעות גבוה ככל האפשר, מחזיקים רגע, ויורדים לאט עד שהעקבים על הרצפה.',
    cues: [
      'עולים עד הסוף ומחזיקים שנייה למעלה',
      'המשקל על הבוהן, הקרסול לא נופל החוצה',
      'אפשר להיעזר בקיר לשיווי משקל'
    ],
    mistake: 'עושים חזרות מהירות וקצרות בלי טווח תנועה מלא.',
    easier: 'ישיבה על הקיר',
    harder: 'הרמות עקבים ברגל אחת על מדרגה',
    muscles: {
      primary: ['calves'],
      secondary: [],
      stabilizer: ['abs']
    }
  },
  {
    id: 'single_leg_calf_raise',
    name: 'הרמות עקבים ברגל אחת על מדרגה',
    yt: 'single leg calf raise on step form',
    location: ['home'],
    equipment: 'מדרגה',
    difficulty: 2,
    instructions: 'עומדים על רגל אחת, כרית כף הרגל על קצה מדרגה והעקב באוויר. מורידים את העקב לאט מתחת לגובה המדרגה, ואז עולים על קצות האצבעות גבוה ככל האפשר. מסיימים את החזרות ומחליפים רגל.',
    cues: [
      'מחזיקים קיר או מעקה לשיווי משקל',
      'יורדים לאט עד מתיחה בשוק',
      'הברך ישרה אבל לא נעולה'
    ],
    mistake: 'מקפיצים בתחתית במקום לרדת ולעלות בשליטה.',
    easier: 'הרמות עקבים',
    harder: 'הרמות עקבים במכונה',
    muscles: {
      primary: ['calves'],
      secondary: [],
      stabilizer: ['abs', 'glutes']
    }
  },
  {
    id: 'incline_pushup',
    name: 'שכיבות סמיכה בשיפוע על ספה',
    yt: 'incline push up proper form',
    location: ['home'],
    equipment: 'ספה',
    difficulty: 1,
    instructions: 'מניחים את כפות הידיים על קצה ספה יציבה, מעט רחב מהכתפיים, והרגליים מאחור. הגוף בקו ישר מהראש עד העקבים. יורדים עד שהחזה קרוב לספה, ודוחפים חזרה למעלה.',
    cues: [
      'הגוף נשאר קרש ישר, הבטן והישבן מכווצים',
      'המרפקים בזווית של כ-45° מהגוף',
      'יורדים לאט ועולים בכוח'
    ],
    mistake: 'האגן נשאר מאחור והגוף מתקפל, במקום לנוע כיחידה אחת.',
    easier: 'שכיבות סמיכה על הברכיים',
    harder: 'שכיבות סמיכה',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: ['abs', 'obliques']
    }
  },
  {
    id: 'knee_pushup',
    name: 'שכיבות סמיכה על הברכיים',
    yt: 'knee push up proper form',
    location: ['home'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'כפות הידיים על הרצפה, מעט רחב מהכתפיים, והברכיים על המזרן. הגוף בקו ישר מהראש עד הברכיים. יורדים עד שהחזה כמעט נוגע ברצפה, ודוחפים חזרה למעלה.',
    cues: [
      'קו ישר מהראש עד הברכיים, לא מקפלים את האגן',
      'המרפקים בזווית של כ-45° מהגוף',
      'יורדים עד הסוף, טווח תנועה מלא'
    ],
    mistake: 'האגן נשאר גבוה ומאחור, ורק הכתפיים יורדות.',
    easier: 'שכיבות סמיכה בשיפוע על ספה',
    harder: 'שכיבות סמיכה',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front', 'triceps'],
      stabilizer: ['abs']
    }
  },
  {
    id: 'pushup',
    name: 'שכיבות סמיכה',
    yt: 'push up proper form',
    location: ['home'],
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
    }
  },
  {
    id: 'wide_pushup',
    name: 'שכיבות סמיכה רחבות',
    yt: 'wide push up proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 2,
    instructions: 'כפות הידיים על הרצפה, רחב בהרבה מרוחב הכתפיים, והגוף בקו ישר מהראש עד העקבים. יורדים עד שהחזה כמעט נוגע ברצפה, ודוחפים חזרה למעלה.',
    cues: [
      'הגוף נשאר קרש ישר, הבטן מכווצת',
      'אצבעות הידיים פונות קדימה או מעט החוצה',
      'לא פותחים את הידיים רחב מדי, כדי לא להעמיס על הכתפיים'
    ],
    mistake: 'הידיים רחבות מדי והמרפקים פתוחים לגמרי לצדדים, מה שמעמיס על הכתפיים.',
    easier: 'שכיבות סמיכה',
    harder: 'שכיבות סמיכה עם רגליים מוגבהות',
    muscles: {
      primary: ['chest_lower'],
      secondary: ['chest_upper', 'delt_front'],
      stabilizer: ['abs', 'triceps']
    }
  },
  {
    id: 'close_pushup',
    name: 'שכיבות סמיכה צרות',
    yt: 'close grip push up proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 3,
    instructions: 'כפות הידיים על הרצפה מתחת לכתפיים או מעט צר יותר, והגוף בקו ישר. יורדים כשהמרפקים צמודים לגוף ונעים אחורה, עד שהחזה כמעט נוגע ברצפה. דוחפים חזרה למעלה עד יישור מלא של הידיים.',
    cues: [
      'המרפקים צמודים לצלעות לאורך כל התנועה',
      'הגוף נשאר קרש ישר',
      'מיישרים את הידיים עד הסוף למעלה'
    ],
    mistake: 'המרפקים נפתחים לצדדים, והתרגיל הופך לשכיבת סמיכה רגילה.',
    easier: 'שכיבות סמיכה',
    harder: 'מקבילים',
    muscles: {
      primary: ['triceps', 'chest_lower'],
      secondary: ['chest_upper', 'delt_front'],
      stabilizer: ['abs', 'obliques']
    }
  },
  {
    id: 'decline_pushup',
    name: 'שכיבות סמיכה עם רגליים מוגבהות',
    yt: 'decline push up proper form',
    location: ['home'],
    equipment: 'כיסא',
    difficulty: 3,
    instructions: 'מניחים את כפות הרגליים על כיסא יציב ואת כפות הידיים על הרצפה, מעט רחב מהכתפיים. הגוף בקו ישר מהראש עד העקבים. יורדים עד שהחזה קרוב לרצפה, ודוחפים חזרה למעלה.',
    cues: [
      'הבטן והישבן מכווצים כדי שהאגן לא יצנח',
      'המרפקים בזווית של כ-45° מהגוף',
      'המבט לרצפה מעט לפני הידיים, הצוואר ישר'
    ],
    mistake: 'הגב התחתון מתקשת והאגן צונח לכיוון הרצפה.',
    easier: 'שכיבות סמיכה',
    harder: 'שכיבות סמיכה פייק',
    muscles: {
      primary: ['chest_upper'],
      secondary: ['chest_lower', 'delt_front', 'triceps'],
      stabilizer: ['abs', 'obliques']
    }
  },
  {
    id: 'pike_pushup',
    name: 'שכיבות סמיכה פייק',
    yt: 'pike push up proper form',
    location: ['home'],
    equipment: 'משקל גוף',
    difficulty: 3,
    instructions: 'מתחילים בתנוחת שכיבת סמיכה ומרימים את האגן גבוה, כך שהגוף יוצר צורת V הפוכה. מכופפים את המרפקים ומורידים את קודקוד הראש לכיוון הרצפה, מעט לפני הידיים. דוחפים חזרה למעלה עד יישור הידיים.',
    cues: [
      'האגן גבוה, מעל הכתפיים',
      'הראש והידיים יוצרים משולש על הרצפה',
      'המרפקים נעים אחורה, לא נפתחים לצדדים'
    ],
    mistake: 'האגן יורד במהלך התנועה, והתרגיל הופך לשכיבת סמיכה רגילה.',
    easier: 'שכיבות סמיכה עם רגליים מוגבהות',
    harder: 'לחיצת כתפיים עם משקולות',
    muscles: {
      primary: ['delt_front'],
      secondary: ['triceps', 'delt_side'],
      stabilizer: ['abs', 'traps']
    }
  },
  {
    id: 'chair_dip',
    name: 'מקבילים על כיסא',
    yt: 'chair dips proper form',
    location: ['home'],
    equipment: 'כיסא',
    difficulty: 2,
    instructions: 'יושבים על קצה כיסא יציב, הידיים אוחזות בקצה המושב ליד הירכיים. מזיזים את האגן קדימה מהכיסא ויורדים בכיפוף המרפקים עד כ-90 מעלות. דוחפים דרך כפות הידיים חזרה למעלה.',
    cues: [
      'המרפקים פונים אחורה, לא לצדדים',
      'הגב קרוב לכיסא לאורך כל התנועה',
      'לא יורדים מתחת ל-90 מעלות במרפק'
    ],
    mistake: 'יורדים עמוק מדי, והכתפיים נדחקות קדימה ולמעלה.',
    easier: 'שכיבות סמיכה על הברכיים',
    harder: 'מקבילים',
    muscles: {
      primary: ['triceps'],
      secondary: ['chest_lower', 'delt_front'],
      stabilizer: ['abs']
    }
  },
  {
    id: 'table_row',
    name: 'חתירה הפוכה מתחת לשולחן',
    yt: 'inverted row under table form',
    location: ['home'],
    equipment: 'שולחן יציב',
    difficulty: 2,
    instructions: 'שוכבים על הגב מתחת לשולחן יציב ואוחזים בקצה שלו, ידיים ברוחב כתפיים. מרימים את הגוף לקו ישר עם העקבים על הרצפה, ומושכים את החזה לכיוון השולחן. יורדים לאט עד שהידיים ישרות.',
    cues: [
      'מתחילים מהשכמות: מקרבים אותן ואז מושכים',
      'הגוף נשאר קרש ישר, האגן לא צונח',
      'לפני שמתחילים, בודקים שהשולחן לא זז ולא מתהפך'
    ],
    mistake: 'האגן צונח ורק הכתפיים עולות, בלי למשוך עם הגב.',
    easier: 'מלאכי שלג הפוכים',
    harder: 'מתח',
    muscles: {
      primary: ['lats', 'traps'],
      secondary: ['biceps', 'delt_rear'],
      stabilizer: ['abs', 'glutes', 'lower_back']
    }
  },
  {
    id: 'reverse_snow_angel',
    name: 'מלאכי שלג הפוכים',
    yt: 'reverse snow angel exercise form',
    location: ['home'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'שוכבים על הבטן, הידיים לצד הגוף ומעט מורמות מהרצפה, והמצח מעל המזרן. מעבירים את הידיים בקשת רחבה לצדדים ועד מעל הראש, בלי לגעת ברצפה. חוזרים באותה קשת עד לצד הגוף.',
    cues: [
      'מקרבים את השכמות ומרחיקים אותן מהאוזניים',
      'הידיים מורמות מעט מהרצפה לאורך כל התנועה',
      'זזים לאט ובשליטה'
    ],
    mistake: 'מרימים את החזה והראש גבוה ומקשתים את הגב התחתון, במקום לעבוד עם הגב העליון.',
    easier: 'סופרמן',
    harder: 'Y-T-W על הבטן',
    muscles: {
      primary: ['traps', 'delt_rear'],
      secondary: ['lower_back'],
      stabilizer: ['delt_side', 'glutes']
    }
  },
  {
    id: 'ytw',
    name: 'Y-T-W על הבטן',
    yt: 'prone YTW exercise form',
    location: ['home'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'שוכבים על הבטן והמצח מעל המזרן. מרימים את הידיים ישרות בצורת Y מעל הראש ומורידים, מרימים לצדדים בצורת T ומורידים, ולבסוף מכופפים מרפקים ומושכים אותם אחורה בצורת W. שלוש האותיות הן חזרה אחת.',
    cues: [
      'האגודלים פונים לתקרה',
      'מקרבים את השכמות בכל אות',
      'מחזיקים שנייה למעלה בכל תנוחה'
    ],
    mistake: 'מרימים את הידיים בתנופה ובעזרת הגב התחתון, במקום עם השכמות.',
    easier: 'מלאכי שלג הפוכים',
    harder: 'פייס פול בגומייה',
    muscles: {
      primary: ['traps', 'delt_rear'],
      secondary: ['delt_side'],
      stabilizer: ['lower_back']
    }
  },
  {
    id: 'superman',
    name: 'סופרמן',
    yt: 'superman exercise proper form',
    location: ['home'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'שוכבים על הבטן, ידיים ישרות מעל הראש ורגליים ישרות. מרימים בבת אחת את הידיים, החזה והרגליים כמה סנטימטרים מהרצפה. מחזיקים שנייה-שתיים ויורדים לאט.',
    cues: [
      'מכווצים את הישבן כדי להרים את הרגליים',
      'המבט לרצפה, הצוואר בהמשך הגב',
      'תנועה קטנה ומבוקרת, לא בתנופה'
    ],
    mistake: 'מרימים את הראש גבוה ומקפלים את הצוואר אחורה.',
    easier: 'ציפור-כלב',
    harder: 'פשיטת גב בספסל רומי',
    muscles: {
      primary: ['lower_back'],
      secondary: ['glutes'],
      stabilizer: ['hamstrings', 'traps']
    }
  },
  {
    id: 'plank',
    name: 'פלאנק',
    yt: 'plank proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'נשענים על האמות, המרפקים מתחת לכתפיים, והרגליים ישרות מאחור על קצות האצבעות. הגוף בקו ישר מהראש עד העקבים. מחזיקים את התנוחה לאורך כל הזמן שנקבע.',
    cues: [
      'מכווצים בטן וישבן לאורך כל ההחזקה',
      'דוחפים את הרצפה עם האמות, השכמות לא קורסות',
      'נושמים באופן רגיל, לא עוצרים את הנשימה'
    ],
    mistake: 'האגן צונח והגב התחתון מתקשת.',
    easier: 'באג מת',
    harder: 'החזקת סירה',
    muscles: {
      primary: ['abs'],
      secondary: ['obliques'],
      stabilizer: ['delt_front', 'glutes', 'quads']
    }
  },
  {
    id: 'dead_bug',
    name: 'באג מת',
    yt: 'dead bug exercise proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'שוכבים על הגב, ידיים ישרות לתקרה, והברכיים כפופות ב-90 מעלות מעל האגן. מורידים לאט יד אחת מעל הראש ואת הרגל הנגדית קדימה, עד שהן קרובות לרצפה. חוזרים ומחליפים צד.',
    cues: [
      'הגב התחתון צמוד לרצפה כל הזמן',
      'נושפים בזמן שהיד והרגל מתרחקות',
      'זזים לאט, בלי לנדנד את הגוף'
    ],
    mistake: 'הגב התחתון מתרומם מהרצפה כשהרגל יורדת נמוך מדי.',
    easier: 'ציפור-כלב',
    harder: 'החזקת סירה',
    muscles: {
      primary: ['abs'],
      secondary: [],
      stabilizer: ['obliques', 'lower_back']
    }
  },
  {
    id: 'bird_dog',
    name: 'ציפור-כלב',
    yt: 'bird dog exercise proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'עומדים על הידיים והברכיים, ידיים מתחת לכתפיים וברכיים מתחת לאגן. מושיטים יד אחת קדימה ואת הרגל הנגדית אחורה, עד שהן בקו עם הגוף. מחזיקים רגע, חוזרים ומחליפים צד.',
    cues: [
      'הגב ישר כמו שולחן, האגן לא מסתובב',
      'מושיטים רחוק, לא מרימים גבוה',
      'הבטן מכווצת לאורך כל התנועה'
    ],
    mistake: 'מרימים את הרגל גבוה מדי ומקשתים את הגב התחתון.',
    easier: 'באג מת',
    harder: 'סופרמן',
    muscles: {
      primary: ['lower_back'],
      secondary: ['glutes', 'abs'],
      stabilizer: ['obliques', 'delt_front']
    }
  },
  {
    id: 'crunch',
    name: 'כפיפות בטן',
    yt: 'crunch proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 1,
    instructions: 'שוכבים על הגב, ברכיים כפופות וכפות רגליים על הרצפה, והידיים ליד הרקות. מגלגלים את הכתפיים והשכמות מהרצפה בעזרת כיווץ הבטן. יורדים לאט חזרה.',
    cues: [
      'מרווח של אגרוף בין הסנטר לחזה',
      'הידיים רק תומכות בראש, לא מושכות אותו',
      'נושפים בזמן העלייה'
    ],
    mistake: 'מושכים את הראש עם הידיים ומעמיסים על הצוואר.',
    easier: 'באג מת',
    harder: 'הרמות רגליים בשכיבה',
    muscles: {
      primary: ['abs'],
      secondary: [],
      stabilizer: ['obliques']
    }
  },
  {
    id: 'side_plank',
    name: 'פלאנק צידי',
    yt: 'side plank proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 2,
    instructions: 'שוכבים על הצד, נשענים על אמה אחת כשהמרפק מתחת לכתף, והרגליים ישרות אחת על השנייה. מרימים את האגן עד שהגוף בקו ישר מהראש עד הרגליים. מחזיקים את התנוחה לאורך כל הזמן שנקבע, ומחליפים צד.',
    cues: [
      'האגן גבוה, לא צונח לרצפה',
      'הגוף בקו אחד, לא מתקפל קדימה',
      'הכתף התחתונה רחוקה מהאוזן'
    ],
    mistake: 'האגן צונח או נדחף אחורה במהלך ההחזקה.',
    easier: 'פלאנק',
    harder: 'החזקת סירה',
    muscles: {
      primary: ['obliques'],
      secondary: ['abs'],
      stabilizer: ['glutes', 'delt_side']
    }
  },
  {
    id: 'bicycle_crunch',
    name: 'כפיפות בטן באופניים',
    yt: 'bicycle crunch proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 2,
    instructions: 'שוכבים על הגב, ידיים ליד הרקות, והכתפיים והרגליים מורמות מהרצפה. מקרבים מרפק אחד לברך הנגדית בזמן שהרגל השנייה מתיישרת. מחליפים צד בתנועת דיווש איטית.',
    cues: [
      'מסובבים את הגו, לא רק את המרפק',
      'הגב התחתון צמוד לרצפה',
      'קצב איטי ומבוקר'
    ],
    mistake: 'מבצעים מהר מדי ומושכים את הראש עם הידיים.',
    easier: 'כפיפות בטן',
    harder: 'טוויסט רוסי',
    muscles: {
      primary: ['obliques'],
      secondary: ['abs'],
      stabilizer: ['quads']
    }
  },
  {
    id: 'lying_leg_raise',
    name: 'הרמות רגליים בשכיבה',
    yt: 'lying leg raise proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 2,
    instructions: 'שוכבים על הגב, רגליים ישרות והידיים לצד הגוף או מתחת לאגן. מרימים את הרגליים יחד עד שהן מאונכות לרצפה. מורידים לאט עד שהן כמעט נוגעות ברצפה.',
    cues: [
      'הגב התחתון צמוד לרצפה כל הזמן',
      'יורדים לאט, בלי לתת לרגליים ליפול',
      'אם קשה, מכופפים מעט את הברכיים'
    ],
    mistake: 'הגב התחתון מתקשת ומתרומם כשהרגליים יורדות.',
    easier: 'באג מת',
    harder: 'הרמת רגליים ישרות בתלייה',
    muscles: {
      primary: ['abs'],
      secondary: [],
      stabilizer: ['obliques', 'quads']
    }
  },
  {
    id: 'russian_twist',
    name: 'טוויסט רוסי',
    yt: 'russian twist proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 2,
    instructions: 'יושבים על המזרן, ברכיים כפופות, ונוטים אחורה עם גב ישר עד שמרגישים את הבטן עובדת. מסובבים את הגו לצד אחד ומביאים את הידיים ליד הירך, ואז עוברים לצד השני.',
    cues: [
      'מסובבים מהגו, לא רק מזיזים את הידיים',
      'הגב ישר והחזה פתוח',
      'להקשות: מרימים את הרגליים מהרצפה'
    ],
    mistake: 'מעגלים את הגב וקורסים לאחור.',
    easier: 'כפיפות בטן באופניים',
    harder: 'חוטב עצים בכבל',
    muscles: {
      primary: ['obliques'],
      secondary: ['abs'],
      stabilizer: ['lower_back']
    }
  },
  {
    id: 'mountain_climber',
    name: 'מטפס הרים',
    yt: 'mountain climber proper form',
    location: ['home', 'gym'],
    equipment: 'משקל גוף',
    difficulty: 2,
    instructions: 'מתחילים בתנוחת שכיבת סמיכה עם ידיים ישרות מתחת לכתפיים. מביאים ברך אחת לכיוון החזה ומחזירים, ומיד מחליפים רגל בקצב קבוע.',
    cues: [
      'האגן נמוך, בקו עם הכתפיים',
      'הכתפיים מעל כפות הידיים',
      'הבטן מכווצת, הגוף לא מתנדנד'
    ],
    mistake: 'האגן קופץ למעלה בכל החלפת רגל.',
    easier: 'פלאנק',
    harder: 'סקוואט קפיצה',
    muscles: {
      primary: ['abs'],
      secondary: ['delt_front', 'quads'],
      stabilizer: ['obliques', 'glutes']
    }
  },
  {
    id: 'hollow_hold',
    name: 'החזקת סירה',
    yt: 'hollow body hold proper form',
    location: ['home', 'gym'],
    equipment: 'מזרן',
    difficulty: 3,
    instructions: 'שוכבים על הגב, ידיים ישרות מעל הראש ורגליים ישרות. מרימים את הכתפיים ואת הרגליים מהרצפה, כך שהגוף יוצר צורת סירה רדודה והגב התחתון צמוד לרצפה. מחזיקים את התנוחה לאורך כל הזמן שנקבע.',
    cues: [
      'הגב התחתון לחוץ לרצפה כל הזמן',
      'להקל: מכופפים ברכיים או מביאים ידיים לצד הגוף',
      'נושמים באופן רגיל, לא עוצרים את הנשימה'
    ],
    mistake: 'הרגליים נמוכות מדי והגב התחתון מתרומם מהרצפה.',
    easier: 'באג מת',
    harder: 'הרמת רגליים ישרות בתלייה',
    muscles: {
      primary: ['abs'],
      secondary: [],
      stabilizer: ['obliques', 'quads']
    }
  }
]);
