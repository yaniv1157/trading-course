import type { Lesson } from "@/types/curriculum";
import {
  generateDojiPattern,
  generateHammerPattern,
  generateShootingStarPattern,
  generateEngulfingPattern,
  generateMorningStarPattern,
  generateThreeWhiteSoldiersPattern,
  generateDowntrendData,
  generateUptrendData,
} from "@/lib/chart-data-gen";

export const stage03Lessons: Lesson[] = [
  // ─── Lesson 11: Doji ──────────────────────────────────────────────
  {
    id: "les-11",
    stageId: "stage-03",
    number: 11,
    title: "דוג'י — כשהשוק מהסס",
    titleEnglish: "Doji — When the Market Hesitates",
    estimatedMinutes: 12,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין זוג שמתלבט אם לאכול סושי או פיצה. הם מתווכחים שעה, ובסוף חוזרים הביתה בלי לאכול כלום. זה בדיוק מה שקורה בנר דוג'י — הקונים והמוכרים נלחמים, אבל אף צד לא מנצח. המחיר נפתח ונסגר כמעט באותו מקום.",
      },
      {
        type: "term",
        content:
          "דוג'י — נר שבו מחיר הפתיחה ומחיר הסגירה כמעט זהים. הגוף קטן מאוד (או אפילו קו), עם פתילות למעלה ולמטה.",
        termEnglish: "Doji",
      },
      {
        type: "list",
        content: "סוגי דוג'י:",
        items: [
          "Standard Doji — פתילות שוות למעלה ולמטה. חוסר החלטיות מוחלט",
          "Long-Legged Doji — פתילות ארוכות מאוד. הקרב היה עז אבל אף אחד לא ניצח",
          "Dragonfly Doji — פתילה תחתונה ארוכה בלבד. המוכרים דחפו למטה אבל הקונים החזירו הכל",
          "Gravestone Doji — פתילה עליונה ארוכה בלבד. הקונים דחפו למעלה אבל המוכרים החזירו הכל",
        ],
      },
      {
        type: "highlight",
        content:
          "דוג'י לבד לא אומר כלום. הוא חשוב רק בהקשר — אם הוא מופיע אחרי מגמת ירידה ארוכה, זה רמז שהמוכרים מתעייפים ואולי תהיה היפוך כיוון.",
      },
      {
        type: "term",
        content:
          "אישור — אחרי דוג'י, תמיד חכה לנר הבא. אם הנר הבא ירוק וחזק, זה מאשר שהשוק מתהפך למעלה. אם הנר הבא אדום — ההיסוס לא הוביל לשינוי.",
        termEnglish: "Confirmation Candle",
      },
      {
        type: "warning",
        content:
          "אל תיכנס לעסקה רק בגלל שראית דוג'י. חכה תמיד לנר אישור. דוג'י בלי אישור הוא כמו רמזור צהוב — תהיה מוכן, אבל אל תזוז עדיין.",
      },
      {
        type: "tip",
        content:
          "דוג'י הכי חזק כשהוא מופיע על רמת Support או Resistance. זה כמו שני סימנים שמצביעים לאותו כיוון — ההסתברות להיפוך עולה.",
      },
    ],
    chartDemo: {
      title: "דוג'י אחרי מגמת ירידה",
      description:
        "הגרף מראה מגמת ירידה, ואז מופיע נר דוג'י — הגוף קטן מאוד עם פתילות למעלה ולמטה. שים לב איך אחרי הדוג'י המחיר מתחיל לעלות.",
      chartData: generateDojiPattern(),
      annotations: [
        { type: "range-highlight", fromIndex: 18, toIndex: 22, color: "rgba(255,235,59,0.15)" },
        { type: "label", fromIndex: 20, priceLevel: 174, label: "דוג'י — חוסר החלטיות" },
        { type: "arrow-down", fromIndex: 10, priceLevel: 177, label: "מגמת ירידה" },
        { type: "arrow-up", fromIndex: 25, priceLevel: 170, label: "היפוך כיוון" },
        { type: "label", fromIndex: 21, priceLevel: 167, label: "נר אישור ירוק" },
      ],
    },
    exercise: {
      id: "ex-11",
      instructions:
        "מצא את נר הדוג'י בגרף (הנר עם הגוף הקטן ביותר). סמן נקודת כניסה בנר שאחריו (נר האישור), ו-Take Profit 2% למעלה.",
      chartData: generateDojiPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 21, priceLevel: 170, tolerance: 3, indexTolerance: 2 },
        { type: "take-profit", candleIndex: 26, priceLevel: 173, tolerance: 3, indexTolerance: 4 },
      ],
      hints: [
        "חפש את הנר עם הגוף הכי קטן — כמעט קו אופקי. הוא יופיע אחרי סדרה של נרות אדומים.",
        "נקודת הכניסה היא לא בדוג'י עצמו, אלא בנר הירוק שאחריו — נר האישור.",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 11,
  },

  // ─── Lesson 12: Hammer & Shooting Star ────────────────────────────
  {
    id: "les-12",
    stageId: "stage-03",
    number: 12,
    title: "פטיש וכוכב נופל",
    titleEnglish: "Hammer & Shooting Star",
    estimatedMinutes: 14,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין מישהו שנופל לבור עמוק, אבל מצליח לטפס החוצה בחזרה. זה מה שנר הפטיש מראה — המחיר ירד חזק אבל הקונים החזירו אותו למעלה. הפתילה התחתונה הארוכה היא ה'בור' שהמחיר נפל אליו וחזר ממנו.",
      },
      {
        type: "term",
        content:
          "פטיש — נר עם גוף קטן בחלק העליון ופתילה תחתונה ארוכה (לפחות פי 2 מהגוף). מופיע בתחתית מגמת ירידה ומסמן היפוך כיוון פוטנציאלי למעלה.",
        termEnglish: "Hammer",
      },
      {
        type: "term",
        content:
          "כוכב נופל — ההפך מפטיש. גוף קטן בחלק התחתון ופתילה עליונה ארוכה. מופיע בראש מגמת עלייה ומסמן היפוך כיוון פוטנציאלי למטה. כמו כוכב שיורה למעלה ונופל.",
        termEnglish: "Shooting Star",
      },
      {
        type: "list",
        content: "כללים לזיהוי פטיש אמיתי:",
        items: [
          "הפתילה התחתונה ארוכה לפחות פי 2 מגוף הנר",
          "הגוף קטן ונמצא בחלק העליון של הנר",
          "הפתילה העליונה קצרה מאוד או לא קיימת",
          "חייב להופיע אחרי מגמת ירידה — פטיש באמצע תנועה צידית לא שווה כלום",
          "צבע הגוף (ירוק/אדום) פחות חשוב, אבל ירוק קצת יותר חזק",
        ],
      },
      {
        type: "highlight",
        content:
          "הפטיש מספר סיפור: המוכרים דחפו את המחיר חזק למטה, אבל הקונים נכנסו בכוח והחזירו הכל. זה סימן שהכוח עובר מהמוכרים לקונים.",
      },
      {
        type: "term",
        content:
          "Inverted Hammer — פטיש הפוך. גוף קטן למטה עם פתילה עליונה ארוכה, מופיע בתחתית ירידה. הקונים ניסו לדחוף למעלה — חלש יותר מפטיש רגיל אבל עדיין סימן חיובי.",
        termEnglish: "Inverted Hammer",
      },
      {
        type: "tip",
        content:
          "כלל זהב: ככל שהפתילה של הפטיש ארוכה יותר, כך הסיגנל חזק יותר. פתילה ענקית אומרת שהקונים באמת נלחמו קשה כדי להחזיר את המחיר.",
      },
      {
        type: "warning",
        content:
          "כוכב נופל אמיתי חייב להופיע אחרי מגמת עלייה. אם אתה רואה נר עם פתילה עליונה ארוכה באמצע ירידה — זה לא כוכב נופל, זה סתם רעש.",
      },
    ],
    chartDemo: {
      title: "פטיש בתחתית מגמת ירידה",
      description:
        "שים לב לנר עם הפתילה התחתונה הארוכה מאוד. המחיר ירד חזק אבל חזר למעלה — זה הפטיש. אחריו המגמה מתהפכת לעלייה.",
      chartData: generateHammerPattern(),
      annotations: [
        { type: "range-highlight", fromIndex: 16, toIndex: 20, color: "rgba(255,235,59,0.15)" },
        { type: "label", fromIndex: 18, priceLevel: 175, label: "פטיש — היפוך כיוון" },
        { type: "arrow-down", fromIndex: 8, priceLevel: 179, label: "מגמת ירידה" },
        { type: "arrow-up", fromIndex: 18, priceLevel: 168, label: "פתילה ארוכה = קונים חזקים" },
        { type: "entry-marker", fromIndex: 19, priceLevel: 172, label: "כניסה אחרי אישור" },
      ],
    },
    exercise: {
      id: "ex-12",
      instructions:
        "מצא את נר הפטיש בגרף — הנר עם הפתילה התחתונה הכי ארוכה. סמן כניסה בנר שאחריו, ו-Stop Loss מתחת לפתילה התחתונה של הפטיש.",
      chartData: generateHammerPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 19, priceLevel: 172, tolerance: 3, indexTolerance: 2 },
        { type: "stop-loss", candleIndex: 18, priceLevel: 167, tolerance: 2, indexTolerance: 2 },
      ],
      hints: [
        "הפטיש הוא הנר עם הזנב הכי ארוך למטה — הוא בולט כמו מסמר בגרף.",
        "ה-Stop Loss תמיד מתחת לקצה הפתילה התחתונה של הפטיש — אם המחיר יורד לשם, הסיגנל נכשל.",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 12,
  },

  // ─── Lesson 13: Engulfing Patterns ────────────────────────────────
  {
    id: "les-13",
    stageId: "stage-03",
    number: 13,
    title: "דפוסי בליעה",
    titleEnglish: "Engulfing Patterns",
    estimatedMinutes: 13,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין מתאבק קטן שמפסיד כל הזמן, ופתאום מגיע מתאבק ענק שבולע אותו בבת אחת. זה בדיוק מה שקורה בדפוס בליעה — נר גדול 'בולע' את הנר הקודם, כלומר הגוף שלו גדול יותר ומכסה את הנר הקודם לגמרי.",
      },
      {
        type: "term",
        content:
          "בליעה שורית — נר ירוק גדול שבולע לגמרי נר אדום קטן שלפניו. מופיע בתחתית ירידה ומסמן שהקונים לקחו שליטה בכוח.",
        termEnglish: "Bullish Engulfing",
      },
      {
        type: "term",
        content:
          "בליעה דובית — נר אדום גדול שבולע לגמרי נר ירוק קטן שלפניו. מופיע בראש עלייה ומסמן שהמוכרים השתלטו.",
        termEnglish: "Bearish Engulfing",
      },
      {
        type: "list",
        content: "תנאים לבליעה אמיתית:",
        items: [
          "הנר השני חייב לבלוע לגמרי את הגוף של הנר הראשון (לא רק את הפתילות)",
          "הנר הראשון קטן והנר השני גדול — זה מראה שינוי כוח דרמטי",
          "חייב להופיע בקצה מגמה — בליעה שורית בתחתית, בליעה דובית בראש",
          "ווליום גבוה בנר הבולע מחזק את הסיגנל — יותר אנשים משתתפים בשינוי",
        ],
      },
      {
        type: "highlight",
        content:
          "בליעה היא אחד הסיגנלים הכי חזקים בניתוח נרות. היא מראה שינוי כוח מיידי — צד אחד היה חלש ופתאום הצד השני נכנס בכוח מלא ומוחק את כל מה שהיה.",
      },
      {
        type: "tip",
        content:
          "כלל פשוט — ככל שהנר הבולע גדול יותר ביחס לנר הנבלע, כך הסיגנל חזק יותר. נר שבולע שלושה נרות קודמים הוא אפילו יותר חזק.",
      },
      {
        type: "warning",
        content:
          "בליעה שורית בלי ווליום גבוה היא חשודה. אם אין ווליום — יכול להיות שזה סתם תיקון זמני ולא היפוך אמיתי.",
      },
    ],
    chartDemo: {
      title: "בליעה שורית אחרי ירידה",
      description:
        "הנר האדום הקטן מייצג את המוכרים שנחלשים. הנר הירוק הגדול שאחריו בולע אותו לגמרי — הקונים נכנסו בכוח. שים לב איך הגוף הירוק מכסה לגמרי את הגוף האדום.",
      chartData: generateEngulfingPattern(),
      annotations: [
        { type: "range-highlight", fromIndex: 17, toIndex: 20, color: "rgba(255,235,59,0.15)" },
        { type: "label", fromIndex: 17, priceLevel: 175, label: "נר קטן — מוכרים נחלשים" },
        { type: "label", fromIndex: 18, priceLevel: 168, label: "נר בולע — קונים בכוח!" },
        { type: "arrow-up", fromIndex: 18, priceLevel: 170, label: "בליעה שורית" },
        { type: "arrow-down", fromIndex: 10, priceLevel: 178, label: "מגמת ירידה" },
      ],
    },
    exercise: {
      id: "ex-13",
      instructions:
        "מצא את דפוס הבליעה השורית — נר ירוק גדול שבולע נר אדום קטן. סמן כניסה בסגירת הנר הבולע, ו-Stop Loss מתחת ל-Low של הנר הבולע.",
      chartData: generateEngulfingPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 18, priceLevel: 172, tolerance: 3, indexTolerance: 2 },
        { type: "stop-loss", candleIndex: 18, priceLevel: 168, tolerance: 2, indexTolerance: 3 },
      ],
      hints: [
        "חפש מקום שבו נר ירוק גדול מכסה לגמרי את הנר האדום שלפניו — הגוף הירוק חייב להיות גדול מהגוף האדום.",
        "ה-Stop Loss הולך מתחת לנקודה הנמוכה ביותר של הנר הבולע.",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 13,
  },

  // ─── Lesson 14: Morning Star & Evening Star ───────────────────────
  {
    id: "les-14",
    stageId: "stage-03",
    number: 14,
    title: "כוכב בוקר וכוכב ערב",
    titleEnglish: "Morning Star & Evening Star",
    estimatedMinutes: 15,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין לילה חשוך (מגמת ירידה). לפני הזריחה, כוכב אחד מופיע בשמיים (נר קטן של היסוס). ואז השמש זורחת (נר ירוק גדול). זה כוכב הבוקר — שלושה נרות שמספרים את סיפור המעבר מחושך לאור, מירידה לעלייה.",
      },
      {
        type: "term",
        content:
          "כוכב בוקר — תבנית של שלושה נרות: (1) נר אדום גדול, (2) נר קטן (הכוכב) עם Gap למטה, (3) נר ירוק גדול שסוגר מעל אמצע הנר האדום הראשון. סיגנל היפוך חזק מירידה לעלייה.",
        termEnglish: "Morning Star",
      },
      {
        type: "term",
        content:
          "כוכב ערב — ההפך מכוכב בוקר: (1) נר ירוק גדול, (2) נר קטן (הכוכב) עם Gap למעלה, (3) נר אדום גדול שסוגר מתחת לאמצע הנר הירוק הראשון. סיגנל היפוך מעלייה לירידה.",
        termEnglish: "Evening Star",
      },
      {
        type: "list",
        content: "שלושת השלבים של כוכב בוקר:",
        items: [
          "נר ראשון (אדום גדול) — המוכרים שולטים, הכל נראה רע",
          "נר שני (קטן, כל צבע) — הכוכב. ההיסוס. אף צד לא מנצח. לפעמים זה דוג'י",
          "נר שלישי (ירוק גדול) — הקונים חוזרים בכוח ומחזירים את המחיר למעלה",
          "ה-Gap (פער) בין הנרות מחזק את הסיגנל, אבל לא חובה במסחר יומי",
        ],
      },
      {
        type: "highlight",
        content:
          "כוכב בוקר נחשב לאחד הסיגנלים הכי אמינים להיפוך כיוון. שלושה נרות מספרים סיפור שלם — שליטת מוכרים, היסוס, ותפיסת שליטה על ידי קונים.",
      },
      {
        type: "tip",
        content:
          "הנר השלישי הוא המפתח. ככל שהוא סוגר גבוה יותר (קרוב לפתיחה של הנר האדום הראשון), כך הסיגנל חזק יותר. אם הוא סוגר מעל הנר הראשון — זה סיגנל מצוין.",
      },
      {
        type: "warning",
        content:
          "אל תבלבל כוכב בוקר עם שלושה נרות רנדומליים. חובה שהנר הראשון יהיה אדום גדול, הנר השני קטן משמעותית, והנר השלישי ירוק גדול. בלי שלושת התנאים — זה לא כוכב בוקר.",
      },
    ],
    chartDemo: {
      title: "כוכב בוקר — היפוך מירידה לעלייה",
      description:
        "שלושת הנרות המסומנים יוצרים תבנית כוכב בוקר: נר אדום גדול, נר קטן (הכוכב), ונר ירוק גדול. אחריהם המגמה מתהפכת לעלייה.",
      chartData: generateMorningStarPattern(),
      annotations: [
        { type: "range-highlight", fromIndex: 15, toIndex: 18, color: "rgba(255,235,59,0.15)" },
        { type: "label", fromIndex: 15, priceLevel: 165, label: "1. נר אדום גדול" },
        { type: "label", fromIndex: 16, priceLevel: 159, label: "2. כוכב — היסוס" },
        { type: "label", fromIndex: 17, priceLevel: 165, label: "3. נר ירוק גדול" },
        { type: "arrow-down", fromIndex: 8, priceLevel: 169, label: "מגמת ירידה" },
        { type: "arrow-up", fromIndex: 22, priceLevel: 163, label: "היפוך — עלייה" },
      ],
    },
    exercise: {
      id: "ex-14",
      instructions:
        "מצא את תבנית כוכב הבוקר (שלושה נרות: אדום גדול, קטן, ירוק גדול). סמן כניסה בסגירת הנר הירוק השלישי, ו-Stop Loss מתחת לנקודה הנמוכה של הכוכב (הנר השני).",
      chartData: generateMorningStarPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 17, priceLevel: 164, tolerance: 3, indexTolerance: 2 },
        { type: "stop-loss", candleIndex: 16, priceLevel: 159, tolerance: 2, indexTolerance: 2 },
      ],
      hints: [
        "חפש רצף של שלושה נרות: הראשון אדום וגדול, השני קטן מאוד (הכוכב), והשלישי ירוק וגדול.",
        "ה-Stop Loss הולך מתחת לנקודה הנמוכה ביותר של הנר הקטן (הכוכב) — אם המחיר מגיע לשם, התבנית נכשלה.",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 14,
  },

  // ─── Lesson 15: Continuation Patterns ─────────────────────────────
  {
    id: "les-15",
    stageId: "stage-03",
    number: 15,
    title: "תבניות המשך",
    titleEnglish: "Continuation Patterns — Three White Soldiers & Three Black Crows",
    estimatedMinutes: 13,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין צבא שצועד קדימה — שלושה חיילים בזה אחר זה, כל אחד מתקדם יותר מהקודם. זה בדיוק מה ש-Three White Soldiers מראה: שלושה נרות ירוקים ברצף, כל אחד נפתח בתוך הגוף של הקודם וסוגר גבוה יותר. זה סיגנל שהקונים שולטים ולא מתכוונים לעצור.",
      },
      {
        type: "term",
        content:
          "שלושה חיילים לבנים — שלושה נרות ירוקים ברצף עם גופים גדולים. כל נר נפתח בתוך הגוף של הנר הקודם וסוגר גבוה ממנו. מסמן עלייה חזקה שצפויה להימשך.",
        termEnglish: "Three White Soldiers",
      },
      {
        type: "term",
        content:
          "שלושה עורבים שחורים — ההפך: שלושה נרות אדומים ברצף עם גופים גדולים. כל נר נפתח בתוך הגוף הקודם וסוגר נמוך ממנו. מסמן ירידה חזקה שצפויה להימשך.",
        termEnglish: "Three Black Crows",
      },
      {
        type: "list",
        content: "תנאים לזיהוי אמיתי:",
        items: [
          "שלושה נרות ברצף באותו צבע עם גופים גדולים",
          "כל נר נפתח בתוך הגוף של הנר שלפניו — לא למעלה ממנו",
          "כל נר סוגר גבוה יותר (חיילים) או נמוך יותר (עורבים) מהקודם",
          "הפתילות קצרות — זה מראה שליטה מוחלטת של צד אחד",
          "ווליום עולה מנר לנר מחזק את הסיגנל",
        ],
      },
      {
        type: "highlight",
        content:
          "ההבדל בין תבנית המשך לנרות רנדומליים: בתבנית אמיתית כל נר בונה על הקודם בצורה מסודרת. הפתילות קצרות, הגופים דומים בגודל, והמומנטום ברור.",
      },
      {
        type: "warning",
        content:
          "אם הנר השלישי קטן משמעותית מהשניים הראשונים — זה סימן שהכוח נגמר. תבנית שנחלשת בנר השלישי עלולה להיות מלכודת.",
      },
      {
        type: "tip",
        content:
          "Three White Soldiers הכי אמין כשהוא מופיע אחרי תקופת ירידה או תנועה צידית. זה מראה שהקונים חזרו בכוח. אם הוא מופיע אחרי עלייה ארוכה — ייתכן שזה הסוף ולא ההתחלה.",
      },
    ],
    chartDemo: {
      title: "Three White Soldiers — שלושה חיילים לבנים",
      description:
        "אחרי תקופת ירידה קלה, מופיעים שלושה נרות ירוקים חזקים ברצף. כל אחד סוגר גבוה יותר מהקודם. אחריהם העלייה ממשיכה.",
      chartData: generateThreeWhiteSoldiersPattern(),
      annotations: [
        { type: "range-highlight", fromIndex: 15, toIndex: 18, color: "rgba(255,235,59,0.15)" },
        { type: "label", fromIndex: 15, priceLevel: 132, label: "חייל ראשון" },
        { type: "label", fromIndex: 16, priceLevel: 134, label: "חייל שני" },
        { type: "label", fromIndex: 17, priceLevel: 136, label: "חייל שלישי" },
        { type: "arrow-up", fromIndex: 15, priceLevel: 128, label: "שלושה חיילים — עלייה חזקה" },
        { type: "entry-marker", fromIndex: 18, priceLevel: 137, label: "כניסה אחרי התבנית" },
      ],
    },
    exercise: {
      id: "ex-15",
      instructions:
        "מצא את שלושת הנרות הירוקים החזקים ברצף (Three White Soldiers). סמן כניסה בנר שאחרי שלושת החיילים, ו-Stop Loss מתחת ל-Low של החייל הראשון.",
      chartData: generateThreeWhiteSoldiersPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 18, priceLevel: 137, tolerance: 3, indexTolerance: 2 },
        { type: "stop-loss", candleIndex: 15, priceLevel: 128, tolerance: 2, indexTolerance: 3 },
      ],
      hints: [
        "חפש שלושה נרות ירוקים ברצף עם גופים גדולים — הם יבלטו כמו מדרגות עולות.",
        "הכניסה היא מיד אחרי החייל השלישי. ה-Stop Loss מתחת לתחתית החייל הראשון — כי אם המחיר חוזר לשם, התבנית נכשלה.",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 15,
  },
];
