import type { Lesson } from "@/types/curriculum";
import {
  generateBasicCandleData,
  generateUptrendData,
  generateDowntrendData,
  generateSidewaysData,
  generateSupportBounceData,
} from "@/lib/chart-data-gen";

export const stage01Lessons: Lesson[] = [
  {
    id: "les-01",
    stageId: "stage-01",
    number: 1,
    title: "מה זה שוק ההון",
    titleEnglish: "What is the Stock Market",
    estimatedMinutes: 10,
    difficulty: "easy",
    theory: [
      {
        type: "text",
        content:
          "דמיין שוק גדול — כמו שוק הכרמל, אבל במקום עגבניות ומלפפונים, כאן קונים ומוכרים חלקים קטנים מחברות. כשאתה קונה מניה, אתה קונה חתיכה קטנה מהחברה.",
      },
      {
        type: "term",
        content: "מניה — חלק בבעלות של חברה. אם קנית מניה של אפל, אתה שותף זעיר באפל.",
        termEnglish: "Stock / Share",
      },
      {
        type: "term",
        content: "בורסה — המקום (הדיגיטלי) שבו קונים ומוכרים מניות. כמו eBay למניות.",
        termEnglish: "Stock Exchange",
      },
      {
        type: "term",
        content:
          "ברוקר — חברה שמאפשרת לך לקנות ולמכור מניות. כמו שליח שעושה בשבילך את העסקאות.",
        termEnglish: "Broker",
      },
      {
        type: "list",
        content: "איך עסקה עובדת?",
        items: [
          "1. אתה מחליט שאתה רוצה לקנות מניה של חברה מסוימת",
          "2. אתה אומר לברוקר שלך (דרך אפליקציה) — תקנה לי",
          "3. הברוקר מוצא מישהו שרוצה למכור, ומבצע את העסקה",
          "4. המניה עכשיו שלך — אם המחיר עולה, אתה מרוויח. אם יורד — מפסיד",
        ],
      },
      {
        type: "highlight",
        content:
          "ב-Day Trading אנחנו קונים ומוכרים באותו יום. לא מחזיקים מניות בלילה. זה כמו לקנות בזול בבוקר ולמכור ביוקר אחר הצהריים.",
      },
      {
        type: "tip",
        content:
          "הבורסה האמריקאית פתוחה בין 9:30 ל-16:00 שעון ניו יורק (16:30-23:00 שעון ישראל). זה הזמן שבו הפעולה קורית.",
      },
    ],
    chartDemo: {
      title: "גרף מחיר בסיסי",
      description:
        "זה גרף של מניה לאורך כמה שעות. כל עמודה (נר) מייצגת 5 דקות של מסחר. ירוק = המחיר עלה, אדום = המחיר ירד.",
      chartData: generateBasicCandleData(30),
      annotations: [
        { type: "label", fromIndex: 5, priceLevel: 103, label: "נר ירוק — מחיר עלה" },
        { type: "label", fromIndex: 15, priceLevel: 98, label: "נר אדום — מחיר ירד" },
        { type: "arrow-up", fromIndex: 5, priceLevel: 101, label: "עליה" },
        { type: "arrow-down", fromIndex: 15, priceLevel: 100, label: "ירידה" },
      ],
    },
    exercise: {
      id: "ex-01",
      instructions: "הסתכל על הגרף וסמן נקודת כניסה (קנייה) במחיר הנמוך ביותר, ונקודת יציאה (מכירה) במחיר הגבוה ביותר.",
      chartData: generateBasicCandleData(25),
      expectedMarks: [
        { type: "entry", candleIndex: 8, priceLevel: 99, tolerance: 2, indexTolerance: 3 },
        { type: "exit", candleIndex: 20, priceLevel: 105, tolerance: 2, indexTolerance: 3 },
      ],
      hints: ["חפש את הנר הנמוך ביותר (הכי למטה) — שם היית רוצה לקנות. חפש את הנר הגבוה ביותר — שם היית רוצה למכור."],
      passingScore: 5,
    },
    xpReward: 20,
    order: 1,
  },
  {
    id: "les-02",
    stageId: "stage-01",
    number: 2,
    title: "קריאת גרף בסיסית",
    titleEnglish: "Basic Chart Reading",
    estimatedMinutes: 12,
    difficulty: "easy",
    theory: [
      {
        type: "text",
        content:
          "גרף הוא כמו מפה שמראה מה קרה עם המחיר של מניה לאורך זמן. הציר האנכי (למעלה-למטה) מראה את המחיר, והציר האופקי (שמאל-ימין) מראה את הזמן.",
      },
      {
        type: "term",
        content: "Timeframe — טווח הזמן שכל נר מייצג. נר של 5 דקות, 15 דקות, שעה, או יום.",
        termEnglish: "Timeframe",
      },
      {
        type: "list",
        content: "Timeframes נפוצים ב-Day Trading:",
        items: [
          "1 דקה — לסקאלפינג מהיר מאוד",
          "5 דקות — הפופולרי ביותר ל-Day Trading",
          "15 דקות — לראות את התמונה הרחבה יותר",
          "שעה — לזהות מגמות גדולות",
        ],
      },
      {
        type: "highlight",
        content: "ככל ש-Timeframe יותר קטן, כך רואים יותר פרטים אבל גם יותר רעש. ככל שהוא יותר גדול, התמונה יותר ברורה.",
      },
      {
        type: "term",
        content: "Volume — כמות המניות שנסחרו. ככל שהווליום גבוה יותר, כך יותר אנשים קונים ומוכרים — יש יותר עניין במניה.",
        termEnglish: "Volume",
      },
      {
        type: "tip",
        content:
          "ב-TradingView: לחץ על התיבה בפינה השמאלית העליונה כדי לשנות Timeframe. הגדרות מומלצות להתחלה: גרף של 5 דקות.",
      },
    ],
    chartDemo: {
      title: "מרכיבי הגרף",
      description:
        "בגרף הזה אפשר לראות: נרות (ירוקים ואדומים), עמודות Volume בתחתית (כמות מסחר), ציר מחיר בצד ימין, וציר זמן בתחתית.",
      chartData: generateBasicCandleData(40),
      annotations: [
        { type: "label", fromIndex: 35, priceLevel: 108, label: "ציר מחיר →" },
        { type: "label", fromIndex: 20, priceLevel: 95, label: "↓ Volume — כמות מסחר" },
      ],
    },
    exercise: {
      id: "ex-02",
      instructions: "סמן נקודת כניסה (קנייה) כשהווליום הכי גבוה ויש נר ירוק.",
      chartData: generateBasicCandleData(35),
      expectedMarks: [
        { type: "entry", candleIndex: 15, priceLevel: 103, tolerance: 3, indexTolerance: 5 },
      ],
      hints: ["הסתכל על העמודות בתחתית הגרף — חפש את העמודה הירוקה הכי גבוהה"],
      passingScore: 4,
    },
    xpReward: 20,
    order: 2,
  },
  {
    id: "les-03",
    stageId: "stage-01",
    number: 3,
    title: "נרות יפניים",
    titleEnglish: "Japanese Candlesticks",
    estimatedMinutes: 15,
    difficulty: "easy",
    theory: [
      {
        type: "text",
        content:
          "נר יפני מספר את כל הסיפור של מה שקרה במחיר בתקופת זמן מסוימת (למשל 5 דקות). כל נר מורכב מ-4 מספרים — זה כל מה שצריך לדעת.",
      },
      {
        type: "term",
        content: "Open — מחיר הפתיחה. המחיר בתחילת התקופה.",
        termEnglish: "Open",
      },
      {
        type: "term",
        content: "Close — מחיר הסגירה. המחיר בסוף התקופה.",
        termEnglish: "Close",
      },
      {
        type: "term",
        content: "High — המחיר הגבוה ביותר שהמניה הגיעה אליו בתקופה.",
        termEnglish: "High",
      },
      {
        type: "term",
        content: "Low — המחיר הנמוך ביותר שהמניה הגיעה אליו בתקופה.",
        termEnglish: "Low",
      },
      {
        type: "list",
        content: "מבנה הנר:",
        items: [
          "הגוף (Body) — החלק הרחב. מראה את המרחק בין Open ל-Close",
          "הפתילה העליונה (Upper Wick) — הקו הדק למעלה. מראה כמה המחיר עלה מעבר לגוף",
          "הפתילה התחתונה (Lower Wick) — הקו הדק למטה. מראה כמה המחיר ירד מתחת לגוף",
          "נר ירוק = Close > Open = המחיר עלה",
          "נר אדום = Close < Open = המחיר ירד",
        ],
      },
      {
        type: "highlight",
        content: "נר גדול עם פתילות קצרות = תנועה חזקה ובטוחה. נר קטן עם פתילות ארוכות = חוסר החלטיות, השוק מתלבט.",
      },
      {
        type: "tip",
        content: "כשרואים נר ירוק גדול בלי פתילות — זה סימן שהקונים שולטים לגמרי. זה נקרא Marubozu.",
      },
    ],
    chartDemo: {
      title: "נרות ירוקים ואדומים",
      description: "שים לב לגודל הגוף ולאורך הפתילות. נרות עם גוף גדול מראים תנועה חזקה. פתילות ארוכות מראות שהשוק ניסה ללכת לכיוון מסוים אבל חזר.",
      chartData: generateBasicCandleData(30),
      annotations: [
        { type: "label", fromIndex: 3, priceLevel: 103, label: "גוף (Body)" },
        { type: "label", fromIndex: 10, priceLevel: 106, label: "← פתילה עליונה (Wick)" },
        { type: "label", fromIndex: 10, priceLevel: 97, label: "← פתילה תחתונה" },
      ],
    },
    exercise: {
      id: "ex-03",
      instructions: "מצא את הנר הירוק הגדול ביותר (גוף הכי רחב) וסמן אותו כנקודת כניסה. מצא את הנר האדום הגדול ביותר וסמן אותו כנקודת יציאה.",
      chartData: generateBasicCandleData(30),
      expectedMarks: [
        { type: "entry", candleIndex: 12, priceLevel: 102, tolerance: 3, indexTolerance: 5 },
        { type: "exit", candleIndex: 22, priceLevel: 104, tolerance: 3, indexTolerance: 5 },
      ],
      hints: ["חפש את הנר עם הגוף הכי גדול — לא הפתילות, הגוף עצמו"],
      passingScore: 4,
    },
    xpReward: 25,
    order: 3,
  },
  {
    id: "les-04",
    stageId: "stage-01",
    number: 4,
    title: "תמיכה והתנגדות",
    titleEnglish: "Support & Resistance",
    estimatedMinutes: 15,
    difficulty: "easy",
    theory: [
      {
        type: "text",
        content:
          "דמיין כדור שמקפץ על הרצפה. הרצפה היא ה-Support — המחיר לא מצליח לרדת מתחת אליה. התקרה היא ה-Resistance — המחיר לא מצליח לעלות מעליה.",
      },
      {
        type: "term",
        content: "Support — רמת מחיר שהמניה \"מקפצת\" ממנה למעלה. הרצפה.",
        termEnglish: "Support",
      },
      {
        type: "term",
        content: "Resistance — רמת מחיר שהמניה \"נדחפת\" ממנה למטה. התקרה.",
        termEnglish: "Resistance",
      },
      {
        type: "list",
        content: "למה Support ו-Resistance עובדים?",
        items: [
          "ב-Support — הרבה קונים מחכים שם, הם חושבים שזה מחיר טוב לקנות",
          "ב-Resistance — הרבה מוכרים מחכים שם, הם חושבים שזה מחיר טוב למכור",
          "ככל שהמחיר נוגע ברמה יותר פעמים — הרמה חזקה יותר",
          "כש-Support נשבר, הוא הופך ל-Resistance (ולהפך)",
        ],
      },
      {
        type: "highlight",
        content: "זיהוי Support ו-Resistance הוא הכלי הכי חשוב של סוחר יומי. כל אסטרטגיה מבוססת על זה.",
      },
      {
        type: "warning",
        content: "Support ו-Resistance הם לא מחיר מדויק — הם אזור. אל תצפה שהמחיר ייגע בדיוק ברמה.",
      },
    ],
    chartDemo: {
      title: "Support ו-Resistance על הגרף",
      description: "הקווים האופקיים מסמנים אזורי Support (כחול, למטה) ו-Resistance (כתום, למעלה). שים לב איך המחיר מקפץ מהם.",
      chartData: generateSupportBounceData(),
      annotations: [
        { type: "support-line", priceLevel: 148, label: "Support — $148" },
        { type: "resistance-line", priceLevel: 157, label: "Resistance — $157" },
      ],
    },
    exercise: {
      id: "ex-04",
      instructions: "סמן נקודת כניסה (קנייה) כשהמחיר נוגע ב-Support ומתחיל לעלות, וסמן Take Profit ליד ה-Resistance.",
      chartData: generateSupportBounceData(),
      expectedMarks: [
        { type: "entry", candleIndex: 15, priceLevel: 148.5, tolerance: 1.5, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 30, priceLevel: 156, tolerance: 2, indexTolerance: 5 },
      ],
      hints: ["חפש מקום שבו המחיר יורד לאזור 148$ ואז מתחיל לעלות — שם נכנסים"],
      passingScore: 5,
    },
    xpReward: 25,
    order: 4,
  },
  {
    id: "les-05",
    stageId: "stage-01",
    number: 5,
    title: "מגמות",
    titleEnglish: "Trends",
    estimatedMinutes: 12,
    difficulty: "easy",
    theory: [
      {
        type: "text",
        content:
          "מגמה היא הכיוון הכללי שהמחיר נע בו. כמו נהר שזורם — יש לו כיוון כללי, למרות שהמים מפתלים ימינה ושמאלה.",
      },
      {
        type: "term",
        content: "Uptrend — מגמת עלייה. המחיר עושה שיאים גבוהים יותר ושפלים גבוהים יותר. Higher Highs, Higher Lows.",
        termEnglish: "Uptrend",
      },
      {
        type: "term",
        content: "Downtrend — מגמת ירידה. המחיר עושה שיאים נמוכים יותר ושפלים נמוכים יותר. Lower Highs, Lower Lows.",
        termEnglish: "Downtrend",
      },
      {
        type: "term",
        content: "Sideways / Range — תנועה צידית. המחיר נע בטווח צר בין Support ל-Resistance.",
        termEnglish: "Sideways / Range",
      },
      {
        type: "highlight",
        content: "הכלל הזהב: \"The trend is your friend\" — תמיד עדיף לסחור בכיוון המגמה. אל תנסה לסחור נגד הזרם.",
      },
      {
        type: "list",
        content: "איך מזהים מגמה?",
        items: [
          "מחברים את הנקודות הנמוכות (Low) בקו — אם הקו עולה, זו מגמת עלייה",
          "מחברים את הנקודות הגבוהות (High) בקו — אם הקו יורד, זו מגמת ירידה",
          "אם שני הקווים אופקיים — זו תנועה צידית",
        ],
      },
      {
        type: "tip",
        content: "ב-Day Trading אנחנו קונים (Long) ב-Uptrend. מוכרים (Short) ב-Downtrend. ב-Sideways — מחכים או סוחרים בטווח.",
      },
    ],
    chartDemo: {
      title: "שלוש סוגי מגמות",
      description: "הגרף מראה מגמת עלייה ברורה — שים לב לקו המגמה שמחבר את הנקודות הנמוכות. כל Low גבוה מה-Low הקודם.",
      chartData: generateUptrendData(40),
      annotations: [
        { type: "trend-line", fromIndex: 3, fromPrice: 150, toIndex: 35, toPrice: 162, label: "קו מגמה עולה" },
        { type: "label", fromIndex: 10, priceLevel: 153, label: "Higher Low" },
        { type: "label", fromIndex: 25, priceLevel: 158, label: "Higher Low" },
      ],
    },
    exercise: {
      id: "ex-05",
      instructions: "זוהי מגמת עלייה. סמן נקודת כניסה (Entry) כשהמחיר חוזר לגעת בקו המגמה (Pullback), ו-Stop Loss מתחת לנקודה הנמוכה האחרונה.",
      chartData: generateUptrendData(40),
      expectedMarks: [
        { type: "entry", candleIndex: 20, priceLevel: 155, tolerance: 2, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 20, priceLevel: 151, tolerance: 2, indexTolerance: 8 },
      ],
      hints: ["חפש מקום שהמחיר ירד זמנית (Pullback) במגמת עלייה — שם נכנסים. ה-Stop Loss תמיד מתחת לנקודה הנמוכה האחרונה."],
      passingScore: 5,
    },
    xpReward: 25,
    order: 5,
  },
];
