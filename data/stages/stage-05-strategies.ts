import type { Lesson } from "@/types/curriculum";
import {
  generateORBData,
  generateVWAPBounceData,
  generateRedToGreenData,
  generateBullFlagPattern,
  generateGapUpPattern,
  generateMomentumScalpData,
  generateReversalData,
  generateABCDPattern,
  generateSupportBounceData,
  generateMultiTimeframeData,
} from "@/lib/chart-data-gen";

export const stage05Lessons: Lesson[] = [
  {
    id: "les-21",
    stageId: "stage-05",
    number: 21,
    title: "אסטרטגיית פריצת טווח הפתיחה",
    titleEnglish: "Opening Range Breakout (ORB)",
    estimatedMinutes: 18,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "אסטרטגיית פריצת טווח הפתיחה היא אחת האסטרטגיות הפופולריות ביותר במסחר יומי. הרעיון פשוט: ב-5 עד 15 הדקות הראשונות של יום המסחר, המחיר יוצר טווח — נקודה גבוהה ונקודה נמוכה. כשהמחיר פורץ מעל הנקודה הגבוהה או מתחת לנקודה הנמוכה — נכנסים לעסקה בכיוון הפריצה.",
      },
      {
        type: "term",
        content:
          "טווח הפתיחה — הטווח בין הנקודה הגבוהה ביותר לנקודה הנמוכה ביותר ב-5 עד 15 הדקות הראשונות של יום המסחר. זה כמו שתי חומות: אחת למעלה ואחת למטה.",
        termEnglish: "Opening Range",
      },
      {
        type: "highlight",
        content:
          "למה זה עובד? ב-15 הדקות הראשונות, המוסדיים (קרנות גדולות, בנקים) מתחילים לפעול ולהגדיר את כיוון היום. כשהמחיר פורץ את הטווח הזה — זה סימן שיש כוח אמיתי מאחורי התנועה.",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "ימים עם חדשות חזקות או דוחות כספיים (ווליום גבוה)",
          "מניות שזז בהן ווליום גבוה ב-5 הדקות הראשונות",
          "לא מתאים לימים שקטים עם טווח צר מאוד",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. טווח הפתיחה של 5-15 דקות הוגדר בבירור",
          "2. הנר שובר את הגבול העליון (לונג) או התחתון (שורט) עם סגירה מעבר לטווח",
          "3. הווליום בנר הפריצה גבוה מהממוצע (לפחות פי 1.5)",
          "4. המחיר מעל VWAP לעסקת לונג, או מתחת ל-VWAP לעסקת שורט",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: מיד כשנר שלם נסגר מעבר לגבול הטווח. לא נכנסים באמצע הנר — חייבים לחכות לסגירה מלאה מעבר לגבול.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: בצד השני של טווח הפתיחה. אם קנית בפריצה למעלה — הסטופ בתחתית הטווח. אם הטווח רחב מדי (יותר מ-2% מהמחיר), אל תיכנס — הסיכון גבוה מדי.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: גובה טווח הפתיחה כפול 1.5 עד 2 מנקודת הפריצה. לדוגמה: טווח של $2 → יעד $3-$4 מעל נקודת הפריצה. יחס סיכון/סיכוי מינימלי: 1:2.",
      },
      {
        type: "term",
        content:
          "טיימפריים מומלץ: גרף 5 דקות לזיהוי הטווח, גרף דקה אחת לתזמון הכניסה המדויק.",
        termEnglish: "Recommended Timeframe",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "כניסה לפני שהנר נסגר מעבר לטווח (פריצת שווא)",
          "מסחר בימים שקטים ללא ווליום — הפריצה לא תחזיק",
          "טווח פתיחה רחב מדי — הסטופ הופך לגדול מדי",
          "התעלמות מ-VWAP — פריצה נגד ה-VWAP נוטה להיכשל",
        ],
      },
    ],
    chartDemo: {
      title: "פריצת טווח פתיחה למעלה",
      description:
        "שים לב ל-6 הנרות הראשונים שיוצרים טווח צר (הקווים האופקיים). כשהמחיר פורץ למעלה עם ווליום — זו נקודת הכניסה. הסטופ בתחתית הטווח.",
      chartData: generateORBData(),
      annotations: [
        { type: "resistance-line", priceLevel: 153.5, label: "גבול עליון — טווח פתיחה" },
        { type: "support-line", priceLevel: 150.5, label: "גבול תחתון — טווח פתיחה" },
        { type: "label", fromIndex: 3, priceLevel: 152, label: "טווח הפתיחה (15 דקות)" },
        { type: "entry-marker", fromIndex: 8, priceLevel: 154, label: "כניסה — פריצה למעלה" },
        { type: "label", fromIndex: 8, priceLevel: 150, label: "סטופ לוס — תחתית הטווח" },
        { type: "exit-marker", fromIndex: 20, priceLevel: 159, label: "יעד רווח (1:2)" },
      ],
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
      ],
    },
    exercise: {
      id: "ex-21",
      instructions:
        "הגרף מציג את 15 הדקות הראשונות של יום המסחר ואת הנרות שאחריהן. זהה את טווח הפתיחה, סמן נקודת כניסה (קנייה) בפריצה למעלה, סטופ לוס בתחתית הטווח, ויעד רווח ביחס 1:2.",
      chartData: generateORBData(),
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 8, priceLevel: 154, tolerance: 1.5, indexTolerance: 3 },
        { type: "stop-loss", candleIndex: 8, priceLevel: 150.5, tolerance: 1.5, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 20, priceLevel: 160, tolerance: 3, indexTolerance: 6 },
      ],
      hints: [
        "6 הנרות הראשונים יוצרים טווח בין $150.5 ל-$153.5 בערך. חפש את הנר הראשון שנסגר מעל $153.5 — זו נקודת הכניסה.",
        "הסטופ לוס תמיד בתחתית טווח הפתיחה — בערך $150.5.",
        "הטווח כ-$3, אז היעד הוא $6 מעל הכניסה (יחס 1:2).",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 21,
  },
  {
    id: "les-22",
    stageId: "stage-05",
    number: 22,
    title: "אסטרטגיית קפיצה מ-VWAP",
    titleEnglish: "VWAP Bounce Strategy",
    estimatedMinutes: 18,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "VWAP הוא קיצור של Volume Weighted Average Price — מחיר ממוצע משוקלל נפח. זהו קו שמייצג את המחיר ההוגן של המניה באותו יום. כשמחיר המניה יורד אל ה-VWAP וקופץ ממנו — זו הזדמנות קנייה. תחשוב על VWAP כמו רשת ביטחון: המחיר נופל אליה, קופץ ממנה, וממשיך למעלה.",
      },
      {
        type: "term",
        content:
          "VWAP — מחיר ממוצע משוקלל לפי נפח. הוא מחשב את המחיר הממוצע שבו נסחרה המניה באותו יום, תוך מתן משקל גבוה יותר לנקודות עם ווליום גדול. מוסדיים משתמשים ב-VWAP כדי להעריך אם קנו במחיר טוב.",
        termEnglish: "Volume Weighted Average Price",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "מניה במגמת עלייה (מעל VWAP ברוב היום)",
          "נפילה קלה חזרה ל-VWAP — לא שבירה חדה",
          "ווליום סביר — לא יום מת עם מחזור נמוך מאוד",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. המניה נסחרת מעל VWAP ברוב הבוקר (מגמת עלייה יומית)",
          "2. המחיר יורד חזרה ונוגע ב-VWAP (או מגיע קרוב מאוד)",
          "3. נר ירוק (בולישי) נוצר על ה-VWAP — סימן לקפיצה",
          "4. הווליום בנר הקפיצה גבוה מהנרות הקודמים",
          "5. EMA 9 עדיין מעל VWAP (המגמה לא נשברה)",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: כשנר ירוק נסגר מעל VWAP אחרי שנגע בו. לא קונים בזמן הנפילה — חייבים לראות קפיצה ברורה קודם.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: $0.20-$0.50 מתחת ל-VWAP (תלוי במחיר המניה). אם המחיר שובר את ה-VWAP ונשאר מתחתיו — האסטרטגיה נכשלה, צא מיד.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: חזרה לשיא הקודם של היום, או לפחות יחס סיכון/סיכוי של 1:2. אם הסטופ $0.30 מתחת ל-VWAP — היעד לפחות $0.60 מעל נקודת הכניסה.",
      },
      {
        type: "term",
        content:
          "טיימפריים מומלץ: גרף 5 דקות לזיהוי הקפיצה, גרף דקה לתזמון מדויק.",
        termEnglish: "Recommended Timeframe",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "קנייה בזמן הנפילה ל-VWAP במקום לחכות לקפיצה",
          "ניסיון לקנות קפיצה מ-VWAP כשהמניה במגמת ירידה (מתחת ל-VWAP כל היום)",
          "התעלמות מ-EMA 9 — אם הוא כבר מתחת ל-VWAP, המגמה נשברה",
          "סטופ רחב מדי — אם המניה שוברת VWAP, תצא מהר",
        ],
      },
    ],
    chartDemo: {
      title: "קפיצה מ-VWAP — כניסה מושלמת",
      description:
        "הקו הסגול הוא VWAP. שים לב איך המחיר עולה, יורד חזרה ל-VWAP, נוגע בו, ואז קופץ חזרה למעלה. זו נקודת הכניסה המושלמת.",
      chartData: generateVWAPBounceData(),
      annotations: [
        { type: "label", fromIndex: 10, priceLevel: 161, label: "שיא קודם" },
        { type: "label", fromIndex: 18, priceLevel: 158.5, label: "נגיעה ב-VWAP" },
        { type: "entry-marker", fromIndex: 20, priceLevel: 158.5, label: "כניסה — קפיצה מ-VWAP" },
        { type: "label", fromIndex: 20, priceLevel: 157.5, label: "סטופ לוס מתחת ל-VWAP" },
        { type: "exit-marker", fromIndex: 30, priceLevel: 161, label: "יעד — חזרה לשיא" },
      ],
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
    },
    exercise: {
      id: "ex-22",
      instructions:
        "הגרף מציג מניה שנסחרת סביב ה-VWAP (קו סגול). זהה את הנקודה שבה המחיר נוגע ב-VWAP וקופץ. סמן נקודת כניסה (קנייה), סטופ לוס מתחת ל-VWAP, ויעד רווח.",
      chartData: generateVWAPBounceData(),
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 20, priceLevel: 158.5, tolerance: 1.5, indexTolerance: 4 },
        { type: "stop-loss", candleIndex: 20, priceLevel: 157, tolerance: 1, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 30, priceLevel: 161, tolerance: 2, indexTolerance: 6 },
      ],
      hints: [
        "ה-VWAP נמצא באזור $158. חפש נקודה שבה המחיר יורד אליו ואז מתחיל לעלות.",
        "סטופ לוס — כ-$1 מתחת ל-VWAP, באזור $157.",
        "יעד רווח — חזרה לשיא של כ-$161 (יחס 1:2 לפחות).",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 22,
  },
  {
    id: "les-23",
    stageId: "stage-05",
    number: 23,
    title: "אסטרטגיית מעבר צבע — אדום לירוק",
    titleEnglish: "Red-to-Green / Green-to-Red",
    estimatedMinutes: 16,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "מעבר צבע הוא רגע קריטי ביום המסחר. כשמניה נפתחת באדום (מתחת למחיר הסגירה של אתמול) ואז עולה וחוצה את מחיר הסגירה — זה נקרא מעבר מאדום לירוק. זה כמו מכונית שנוסעת לאחור, עוצרת, ואז מתחילה לנסוע קדימה בכוח — זה רגע של מומנטום חזק.",
      },
      {
        type: "term",
        content:
          "מעבר אדום לירוק — המניה נפתחה במינוס (אדום) ביחס לסגירה של אתמול, אבל במהלך היום עולה וחוצה את מחיר הסגירה (הופכת לירוק). השינוי בכיוון מסמן שקונים חזקים נכנסים.",
        termEnglish: "Red-to-Green Move",
      },
      {
        type: "term",
        content:
          "מעבר ירוק לאדום — ההפך: המניה נפתחה בפלוס (ירוק) אבל יורדת וחוצה את מחיר הסגירה כלפי מטה. סימן שמוכרים השתלטו.",
        termEnglish: "Green-to-Red Move",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "מניה שנפתחה במינוס של 2%-5% (לא יותר — ירידה חזקה מדי מסוכנת)",
          "יש סיבה בסיסית לעלייה (חדשות, דוח טוב, שדרוג אנליסט)",
          "הווליום בבוקר גבוה מהממוצע",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. המניה נפתחה באדום (מתחת לסגירה של אתמול)",
          "2. המחיר עולה בהדרגה לכיוון מחיר הסגירה",
          "3. הווליום גדל ככל שהמחיר מתקרב לנקודת המעבר",
          "4. נר ירוק חזק חוצה את מחיר הסגירה של אתמול",
          "5. המחיר מעל EMA 9 ברגע המעבר",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: מיד כשנר שלם נסגר מעל מחיר הסגירה של אתמול (המעבר מאדום לירוק). חלק מהסוחרים נכנסים כשהמחיר מתקרב למעבר — אבל זה מסוכן יותר.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: השפל של היום (לואו של הבוקר). אם המניה חוזרת ליפול מתחת לשפל הבוקר — המעבר נכשל.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: 2%-4% מעל מחיר הסגירה של אתמול, או ביחס סיכון/סיכוי של 1:2 לפחות. טיימפריים מומלץ: גרף 5 דקות.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "כניסה לפני שהמעבר קרה בפועל — המחיר יכול לחזור למטה",
          "מניה שנפתחה במינוס עמוק מדי (מעל 5%) — לרוב ממשיכה לרדת",
          "התעלמות מסיבת הנפילה — אם יש חדשות רעות אמיתיות, המעבר לירוק לא יחזיק",
          "אין ווליום גבוה ברגע המעבר — סימן לחולשה",
        ],
      },
    ],
    chartDemo: {
      title: "מעבר מאדום לירוק — מומנטום חזק",
      description:
        "שים לב: המניה נפתחה מתחת לסגירה של אתמול (הקו האופקי), ירדה בהתחלה, ואז עלתה בכוח וחצתה את הקו. הנקודה הירוקה מסמנת את רגע המעבר — שם נכנסים.",
      chartData: generateRedToGreenData(),
      annotations: [
        { type: "resistance-line", priceLevel: 100, label: "סגירה של אתמול" },
        { type: "label", fromIndex: 4, priceLevel: 97, label: "מניה באדום — מתחת לסגירה" },
        { type: "label", fromIndex: 10, priceLevel: 95.5, label: "שפל הבוקר (סטופ לוס)" },
        { type: "entry-marker", fromIndex: 17, priceLevel: 100.5, label: "כניסה — מעבר לירוק!" },
        { type: "exit-marker", fromIndex: 25, priceLevel: 104, label: "יעד רווח" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
    },
    exercise: {
      id: "ex-23",
      instructions:
        "הגרף מציג מניה שנפתחה באדום. הקו האופקי הוא מחיר הסגירה של אתמול ($100). זהה את רגע המעבר מאדום לירוק, סמן נקודת כניסה, סטופ לוס (שפל הבוקר), ויעד רווח.",
      chartData: generateRedToGreenData(),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 17, priceLevel: 100.5, tolerance: 1.5, indexTolerance: 4 },
        { type: "stop-loss", candleIndex: 10, priceLevel: 95, tolerance: 2, indexTolerance: 5 },
        { type: "take-profit", candleIndex: 25, priceLevel: 104, tolerance: 2, indexTolerance: 5 },
      ],
      hints: [
        "מחיר הסגירה של אתמול הוא $100. חפש את הנר הראשון שנסגר מעל $100.",
        "סטופ לוס — השפל הנמוך ביותר של הבוקר, בערך $95.",
        "יעד רווח — בערך $104-$105 (יחס 1:2).",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 23,
  },
  {
    id: "les-24",
    stageId: "stage-05",
    number: 24,
    title: "אסטרטגיית פריצת דגל שורי",
    titleEnglish: "Bull Flag Breakout",
    estimatedMinutes: 17,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "דגל שורי הוא תבנית המשך — המחיר עולה חזק (המוט של הדגל), ואז נח קצת בירידה קלה (הדגל עצמו), ואחרי המנוחה ממשיך למעלה. תחשוב על ספורטאי שרץ ספרינט, עוצר לנשום 10 שניות, ואז ממשיך לרוץ באותו כיוון. הירידה הקלה היא לא סימן חולשה — היא הפסקה לפני ההמשך.",
      },
      {
        type: "term",
        content:
          "המוט — העלייה החדה שקדמה לדגל. ככל שהמוט חזק וארוך יותר, הפריצה שאחריה צפויה להיות חזקה יותר.",
        termEnglish: "Flagpole",
      },
      {
        type: "term",
        content:
          "הדגל — תנועת הנפש (קונסולידציה) אחרי המוט. הדגל הוא ערוץ יורד קלות או תנועה צידית. הווליום יורד בתוך הדגל — סימן שאין מוכרים אגרסיביים.",
        termEnglish: "Flag / Consolidation",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "מניה שעלתה לפחות 5%-10% בתנועה חדה (מוט ברור)",
          "הירידה אחרי העלייה היא קלה — 20%-40% מהמוט בלבד",
          "הווליום יורד בתוך הדגל (אין לחץ מכירה חזק)",
          "השוק הכללי לא בנפילה חדה",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. מוט ברור — עלייה חדה עם ווליום גבוה",
          "2. דגל — 3 עד 10 נרות של ירידה/תנועה צידית עם ווליום יורד",
          "3. נר פריצה — נר ירוק שובר את הגבול העליון של הדגל",
          "4. הווליום בנר הפריצה חוזר לעלות (כמו בזמן המוט)",
          "5. המחיר מעל EMA 9 ומעל VWAP",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: כשנר ירוק שובר את הגבול העליון של ערוץ הדגל (קו המגמה העליון). לא קודם.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: מתחת לנקודה הנמוכה ביותר של הדגל. אם המחיר חוזר לתוך הדגל ויורד מתחת לשפל שלו — התבנית נכשלה.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: גובה המוט מנקודת הפריצה. אם המוט היה $8 — היעד $8 מעל נקודת הפריצה. יחס סיכון/סיכוי: לפחות 1:2. טיימפריים מומלץ: גרף 5 דקות.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "בלבול בין דגל שורי לירידה אמיתית — אם הדגל יורד יותר מ-50% מהמוט, זה כבר לא דגל",
          "כניסה בתוך הדגל לפני הפריצה — המחיר יכול להמשיך לרדת",
          "התעלמות מווליום — דגל אמיתי מלווה בירידה בווליום, ופריצה אמיתית מלווה בעלייה בווליום",
          "יעד רווח צנוע מדי — תבנית הדגל נותנת תנועה גדולה, אל תצא מוקדם מדי",
        ],
      },
    ],
    chartDemo: {
      title: "דגל שורי עם פריצה חזקה",
      description:
        "שים לב: 8 הנרות הראשונים עולים חזק (המוט). אחריהם 10 נרות של ירידה קלה (הדגל). ואז פריצה חזקה כלפי מעלה. שים לב לירידה בווליום בתוך הדגל.",
      chartData: generateBullFlagPattern(),
      annotations: [
        { type: "trend-line", fromIndex: 0, fromPrice: 140, toIndex: 7, toPrice: 152, label: "המוט — עלייה חדה" },
        { type: "label", fromIndex: 12, priceLevel: 151, label: "הדגל — מנוחה" },
        { type: "trend-line", fromIndex: 8, fromPrice: 152, toIndex: 17, toPrice: 150, label: "גבול עליון של הדגל" },
        { type: "entry-marker", fromIndex: 19, priceLevel: 151, label: "כניסה — פריצת הדגל" },
        { type: "label", fromIndex: 15, priceLevel: 149, label: "סטופ — שפל הדגל" },
        { type: "exit-marker", fromIndex: 24, priceLevel: 160, label: "יעד — גובה המוט" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "vwap", color: "#E040FB", label: "VWAP" },
      ],
    },
    exercise: {
      id: "ex-24",
      instructions:
        "הגרף מציג תבנית דגל שורי. זהה את המוט, את הדגל, ואת נקודת הפריצה. סמן נקודת כניסה, סטופ לוס (מתחת לשפל הדגל), ויעד רווח (גובה המוט מנקודת הפריצה).",
      chartData: generateBullFlagPattern(),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 19, priceLevel: 151, tolerance: 2, indexTolerance: 3 },
        { type: "stop-loss", candleIndex: 15, priceLevel: 149, tolerance: 2, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 24, priceLevel: 160, tolerance: 3, indexTolerance: 5 },
      ],
      hints: [
        "המוט: נרות 1-8, עלייה מ-$140 ל-$152 (כ-$12).",
        "הדגל: נרות 9-18, ירידה קלה ל-$150 בערך.",
        "פריצה: נר 19 בערך. סטופ ב-$149. יעד: $151 + $12 = $163 (או קרוב לכך).",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 24,
  },
  {
    id: "les-25",
    stageId: "stage-05",
    number: 25,
    title: "סקאלפינג על מומנטום",
    titleEnglish: "Momentum Scalping",
    estimatedMinutes: 15,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "סקאלפינג הוא סגנון מסחר שבו נכנסים ויוצאים מעסקאות תוך דקות ספורות, עם רווח קטן בכל עסקה. סקאלפינג על מומנטום אומר שאנחנו מחפשים רגעים של תנועה חזקה וחדה — כמו גלישה על גל: תופסים את הגל ברגע שהוא מתחיל, רוכבים עליו, ויוצאים לפני שהוא נשבר.",
      },
      {
        type: "term",
        content:
          "סקאלפינג — סגנון מסחר עם עסקאות קצרות מאוד (שניות עד דקות). המטרה היא רווח קטן (0.2%-0.5%) בכל עסקה, אבל הרבה עסקאות ביום.",
        termEnglish: "Scalping",
      },
      {
        type: "term",
        content:
          "מומנטום ספייק — תנועה חדה וחזקה במחיר, בדרך כלל מלווה בעלייה פתאומית בווליום. זה הרגע שבו הרבה סוחרים נכנסים באותו זמן.",
        termEnglish: "Momentum Spike",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "מניה עם ווליום גבוה מאוד (מעל מיליון מניות ביום)",
          "מניה ששם קורה משהו: חדשות, דוח, או תנועה חריגה",
          "ספרד צר (ההפרש בין ביד לאסק קטן) — חשוב לסקאלפינג",
          "לא מתאים למניות שקטות ויציבות",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. ווליום עולה פתאומי — לפחות כפול מהממוצע של הנרות הקודמים",
          "2. נר ירוק גדול עם גוף מלא (אין זנב ארוך למעלה)",
          "3. המחיר מעל EMA 9 ו-VWAP",
          "4. אין התנגדות משמעותית קרובה (שיא קודם, מספר עגול)",
          "5. הספרד צר — לא יותר מ-$0.05 במניה עד $50",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: ברגע שאתה רואה את נר המומנטום הראשון — הנר השני הוא הכניסה. לא בנר הראשון (כבר פספסת חלק) ולא בנר הרביעי (כבר מאוחר).",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: צמוד מאוד — מתחת לשפל של נר הכניסה. בסקאלפינג, אם העסקה לא עובדת מיד — יוצאים. לא מחכים. כל שנייה שאתה מהסס, אתה מפסיד.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: 0.3%-0.5% מהמחיר, או יחס סיכון/סיכוי של 1:2. אם הסטופ $0.15 — היעד $0.30 לפחות. טיימפריים מומלץ: גרף דקה אחת.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "חמדנות — רצון להחזיק יותר מדי זמן. בסקאלפינג יוצאים מהר",
          "כניסה באיחור — אחרי 3-4 נרות ירוקים כבר מאוחר מדי",
          "סקאלפינג בלי ספרד צר — העמלות והספרד אוכלים את הרווח",
          "יותר מדי עסקאות ביום — עייפות מובילה לטעויות",
        ],
      },
    ],
    chartDemo: {
      title: "סקאלפ על מומנטום ספייק",
      description:
        "שים לב: 10 הנרות הראשונים שקטים. ואז פתאום מתחיל ספייק — נרות ירוקים גדולים עם ווליום גבוה. הכניסה היא בנר השני של הספייק, והיציאה אחרי 3-4 נרות.",
      chartData: generateMomentumScalpData(),
      annotations: [
        { type: "label", fromIndex: 5, priceLevel: 50.5, label: "שקט — אין תנועה" },
        { type: "label", fromIndex: 12, priceLevel: 53, label: "ספייק! ווליום גבוה" },
        { type: "entry-marker", fromIndex: 12, priceLevel: 52, label: "כניסה — נר שני של ספייק" },
        { type: "label", fromIndex: 12, priceLevel: 51.2, label: "סטופ — שפל נר הכניסה" },
        { type: "exit-marker", fromIndex: 16, priceLevel: 55, label: "יעד רווח — יציאה מהירה" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "vwap", color: "#E040FB", label: "VWAP" },
      ],
    },
    exercise: {
      id: "ex-25",
      instructions:
        "הגרף מציג מניה שקטה שפתאום מתחילה לנוע בחדות. זהה את תחילת ספייק המומנטום, סמן נקודת כניסה (בנר השני של הספייק), סטופ לוס (מתחת לשפל נר הכניסה), ויעד רווח.",
      chartData: generateMomentumScalpData(),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 12, priceLevel: 52, tolerance: 1.5, indexTolerance: 3 },
        { type: "stop-loss", candleIndex: 12, priceLevel: 51, tolerance: 1, indexTolerance: 3 },
        { type: "take-profit", candleIndex: 16, priceLevel: 55, tolerance: 2, indexTolerance: 4 },
      ],
      hints: [
        "חפש את המקום שבו הנרות משתנים משקטים/קטנים לגדולים וירוקים — זה תחילת הספייק.",
        "הכניסה בנר השני של הספייק — בערך נר 12.",
        "היעד הוא $3-$4 מעל הכניסה — יציאה מהירה!",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 25,
  },
  {
    id: "les-26",
    stageId: "stage-05",
    number: 26,
    title: "אסטרטגיית גאפ אנד גו",
    titleEnglish: "Gap & Go Strategy",
    estimatedMinutes: 18,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "גאפ אנד גו היא אסטרטגיה שמנצלת מניות שנפתחות עם פער (גאפ) משמעותי כלפי מעלה. כשמניה נפתחת 5% מעל הסגירה של אתמול — זה אומר שמשהו קרה בלילה (חדשות, דוח, שדרוג) שגרם לביקוש גבוה. תחשוב על חנות שמפתיעה עם מבצע — כולם רצים לשם וההמון דוחף את התור קדימה.",
      },
      {
        type: "term",
        content:
          "גאפ (פער) — ההפרש בין מחיר הסגירה של אתמול למחיר הפתיחה של היום. גאפ למעלה אומר שהמניה נפתחה גבוה יותר. גאפ של 3% ומעלה נחשב משמעותי.",
        termEnglish: "Gap Up",
      },
      {
        type: "term",
        content:
          "גאפ אנד גו — המניה נפתחת עם גאפ למעלה, מתקנת קצת (פולבק קטן), ואז ממשיכה לעלות. ה-'גו' הוא ההמשך אחרי הגאפ.",
        termEnglish: "Gap & Go",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "גאפ של לפחות 3%-5% למעלה",
          "קטליסט ברור: חדשות חיוביות, דוח כספי טוב, שדרוג אנליסט, או חוזה חדש",
          "ווליום מוגבר בפרי-מרקט (לפני הפתיחה)",
          "המניה עם פלואט (כמות מניות סחירה) לא ענקי — מניות עם פלואט קטן זזות יותר",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. גאפ של 3% ומעלה עם סיבה ברורה",
          "2. ב-5 הדקות הראשונות — המחיר נשאר מעל מחיר הפתיחה (לא סוגר את הגאפ)",
          "3. פולבק קל לאזור VWAP או ל-EMA 9 — ואז חזרה למעלה",
          "4. ווליום גבוה בנר הפריצה מעל שיא הדקות הראשונות",
          "5. אין התנגדות טכנית משמעותית קרובה",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: שני מסלולים — (1) פריצת שיא 5 הדקות הראשונות, או (2) קפיצה מ-VWAP אחרי פולבק קל. האפשרות השנייה מאפשרת סטופ צמוד יותר.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: מתחת ל-VWAP או מתחת לשפל של 5 הדקות הראשונות. אם הגאפ נסגר (המחיר חוזר למחיר הסגירה של אתמול) — צא מיד, ללא שאלות.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: 50%-100% מגודל הגאפ מנקודת הכניסה. גאפ של $5 → יעד $2.50-$5 נוספים. יחס סיכון/סיכוי: 1:2 לפחות. טיימפריים מומלץ: גרף 5 דקות.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "רדיפה אחרי הגאפ בלי פולבק — כניסה ישר בפתיחה היא מסוכנת מאוד",
          "גאפ בלי קטליסט — 'גאפים סתם' נוטים להיסגר",
          "אי-בדיקה של רמות התנגדות — המחיר יכול להיתקע בשיא ישן",
          "סטופ לוס רחוק מדי — סוגר את הגאפ ומפסיד הרבה",
        ],
      },
    ],
    chartDemo: {
      title: "גאפ אנד גו — פתיחה חזקה והמשך",
      description:
        "שים לב לגאפ הברור: המחיר קפץ מ-$105 ל-$110 בין הנרות (הפער). אחרי פולבק קצר, המחיר ממשיך לעלות. הכניסה היא אחרי הפולבק.",
      chartData: generateGapUpPattern(),
      annotations: [
        { type: "label", fromIndex: 8, priceLevel: 101, label: "סגירה אתמול" },
        { type: "label", fromIndex: 11, priceLevel: 106, label: "הגאפ! פתיחה גבוהה" },
        { type: "support-line", priceLevel: 105, label: "VWAP / תחתית הגאפ" },
        { type: "entry-marker", fromIndex: 14, priceLevel: 106.5, label: "כניסה — פריצת שיא 5 דקות" },
        { type: "label", fromIndex: 14, priceLevel: 104.5, label: "סטופ — מתחת ל-VWAP" },
        { type: "exit-marker", fromIndex: 25, priceLevel: 112, label: "יעד רווח" },
      ],
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
    },
    exercise: {
      id: "ex-26",
      instructions:
        "הגרף מציג מניה שנפתחה עם גאפ למעלה (קפיצה של כ-5%). זהה את הגאפ, חכה לפולבק, וסמן נקודת כניסה, סטופ לוס (מתחת ל-VWAP), ויעד רווח.",
      chartData: generateGapUpPattern(),
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 14, priceLevel: 106.5, tolerance: 2, indexTolerance: 4 },
        { type: "stop-loss", candleIndex: 14, priceLevel: 104, tolerance: 2, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 25, priceLevel: 112, tolerance: 3, indexTolerance: 6 },
      ],
      hints: [
        "הגאפ נמצא בין נר 10 ל-11 — קפיצה פתאומית במחיר.",
        "חפש פולבק קל אחרי הפתיחה. הכניסה כשהמחיר שוב עולה.",
        "סטופ מתחת ל-VWAP (כ-$104-$105). יעד — $112 בערך.",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 26,
  },
  {
    id: "les-27",
    stageId: "stage-05",
    number: 27,
    title: "אסטרטגיית היפוך מגמה",
    titleEnglish: "Reversal Strategy",
    estimatedMinutes: 20,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "אסטרטגיית היפוך מגמה מחפשת את הרגע שבו מגמה חזקה מתהפכת. זו אסטרטגיה מתקדמת כי אתה הולך נגד הזרם — ובדיוק בגלל זה, כשהיא עובדת, הרווח גדול. תחשוב על גומייה מתוחה: ככל שמותחים אותה יותר, כשהיא חוזרת — היא חוזרת בכוח. מניה שירדה חזק מדי מהר מדי — לפעמים קופצת חזרה למעלה בצורה חזקה.",
      },
      {
        type: "term",
        content:
          "היפוך מגמה — שינוי בכיוון של המחיר. אחרי ירידה ממושכת, המחיר מפסיק לרדת ומתחיל לעלות (או להפך). זהו רגע של שינוי כוח בין קונים למוכרים.",
        termEnglish: "Trend Reversal",
      },
      {
        type: "term",
        content:
          "מכירת יתר — מצב שבו המניה ירדה יותר מדי ומהר מדי. הסימנים: RSI מתחת ל-30, מרחק גדול מ-EMA 20, ווליום מכירה יורד. כמו מכירת חיסול שהלכה רחוק מדי.",
        termEnglish: "Oversold",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "מניה שירדה 10% ומעלה בזמן קצר (ימים עד שבועות)",
          "ירידה חדה ופתאומית (לא ירידה איטית ומתמשכת)",
          "יש סימנים שהמכירה נגמרת: ווליום מכירה יורד, נרות קטנים",
          "המניה באזור תמיכה חזק (תמיכה היסטורית, מספר עגול, קו מגמה)",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. ירידה חדה (מכירת יתר ברורה)",
          "2. נר היפוך מופיע: פטיש, דוג׳י, או נר בוליעה ירוק באזור התמיכה",
          "3. ווליום גבוה בנר ההיפוך (קונים חזקים נכנסים)",
          "4. הנר השני אחרי ההיפוך גם ירוק — אישור",
          "5. המחיר שובר את EMA 9 כלפי מעלה",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: לא בנר ההיפוך עצמו (מסוכן מדי), אלא בנר האישור — הנר הירוק השני. חכה לאישור תמיד.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: מתחת לשפל של נר ההיפוך. אם המחיר שובר את השפל — ההיפוך נכשל והירידה ממשיכה. אל תנסה לתפוס סכין נופלת בלי אישור.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: 40%-60% מגודל הירידה. אם המניה ירדה $20 — היעד $8-$12 מעל השפל. יחס סיכון/סיכוי: לפחות 1:3 (ההיפוך מסוכן, אז צריך פיצוי גבוה). טיימפריים מומלץ: גרף 15 דקות.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "תפיסת סכין נופלת — כניסה בזמן שהמניה עדיין יורדת, בלי נר היפוך",
          "כניסה בנר ההיפוך במקום בנר האישור",
          "היפוך נגד מגמה ראשית — אם המגמה הגדולה (יומית) שלילית, ההיפוך פחות אמין",
          "סטופ לוס רחב מדי — בהיפוך חייב סטופ צמוד",
          "אי-הבנה שלא כל ירידה מובילה להיפוך — לפעמים המניה ממשיכה לרדת",
        ],
      },
    ],
    chartDemo: {
      title: "היפוך מגמה אחרי ירידה חדה",
      description:
        "שים לב: המניה ירדה חזק מ-$175 ל-$157. בתחתית נוצר נר עם זנב תחתון ארוך (פטיש). הנר הבא ירוק — אישור. משם המניה עולה חזרה.",
      chartData: generateReversalData(),
      annotations: [
        { type: "trend-line", fromIndex: 0, fromPrice: 175, toIndex: 20, toPrice: 163, label: "מגמת ירידה" },
        { type: "label", fromIndex: 22, priceLevel: 157, label: "שפל — מכירת יתר" },
        { type: "label", fromIndex: 23, priceLevel: 158, label: "נר היפוך (פטיש)" },
        { type: "entry-marker", fromIndex: 25, priceLevel: 159, label: "כניסה — נר אישור" },
        { type: "label", fromIndex: 25, priceLevel: 155.5, label: "סטופ — מתחת לשפל" },
        { type: "exit-marker", fromIndex: 34, priceLevel: 167, label: "יעד רווח (1:3)" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
      ],
    },
    exercise: {
      id: "ex-27",
      instructions:
        "הגרף מציג מניה שירדה חזק ואז התהפכה. זהה את נר ההיפוך, סמן נקודת כניסה (נר אישור), סטופ לוס (מתחת לשפל), ויעד רווח (40%-60% מגודל הירידה).",
      chartData: generateReversalData(),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 25, priceLevel: 159, tolerance: 2, indexTolerance: 4 },
        { type: "stop-loss", candleIndex: 23, priceLevel: 155, tolerance: 2, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 34, priceLevel: 167, tolerance: 3, indexTolerance: 5 },
      ],
      hints: [
        "חפש את הנר עם הזנב התחתון הארוך באזור $157 — זה נר ההיפוך.",
        "הכניסה היא בנר הירוק שאחריו — האישור. בערך $159.",
        "הירידה היתה מ-$175 ל-$157 (כ-$18). יעד: 50% = $9 מעל השפל = $166.",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 27,
  },
  {
    id: "les-28",
    stageId: "stage-05",
    number: 28,
    title: "תבנית ABCD",
    titleEnglish: "ABCD Pattern",
    estimatedMinutes: 20,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "תבנית ABCD היא אחת התבניות הבסיסיות והחזקות ביותר במסחר. היא מורכבת מארבע נקודות: A (תחילת עלייה), B (סוף עלייה ראשונה), C (סוף תיקון), D (סוף עלייה שנייה). התבנית אומרת: עלייה → ירידה → עלייה באותו גובה. תחשוב על מדרגות: עולים מדרגה, יורדים חצי מדרגה, עולים עוד מדרגה.",
      },
      {
        type: "term",
        content:
          "נקודה A — תחילת התנועה. הנקודה הנמוכה שממנה מתחילה העלייה הראשונה.",
        termEnglish: "Point A",
      },
      {
        type: "term",
        content:
          "נקודה B — סוף העלייה הראשונה. המחיר מגיע לפסגה ומתחיל לרדת.",
        termEnglish: "Point B",
      },
      {
        type: "term",
        content:
          "נקודה C — סוף התיקון. המחיר ירד 38.2%-61.8% מהעלייה AB (רמות פיבונאצ׳י) ומתחיל שוב לעלות. C חייבת להיות מעל A.",
        termEnglish: "Point C",
      },
      {
        type: "term",
        content:
          "נקודה D — סוף העלייה השנייה ויעד הרווח. רגל CD שווה באורכה לרגל AB. כאן יוצאים מהעסקה.",
        termEnglish: "Point D",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "שוק פעיל עם מגמות ברורות (לא שוק צידי שקט)",
          "מניה שכבר הראתה עלייה ותיקון (רגל AB ו-BC קיימות)",
          "ווליום סביר — יש עניין במניה",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. רגל AB ברורה — עלייה חדה עם ווליום",
          "2. רגל BC — תיקון של 38.2%-61.8% מ-AB (לא יותר)",
          "3. נקודה C מעל נקודה A",
          "4. המחיר מתחיל לעלות מנקודה C — נר ירוק עם ווליום",
          "5. כניסה כשהמחיר שובר את שיא הנר הקודם בדרך מ-C ל-D",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: בנקודה C כשהמחיר מתחיל לעלות, או אחרי שנר ירוק נסגר מעל שיא הנר הקודם. הכניסה ב-C נותנת יחס סיכון/סיכוי טוב יותר.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: מתחת לנקודה C. אם המחיר שובר את C כלפי מטה — התבנית נכשלה. אם C קרובה ל-A — הסטופ גדול מדי, אל תיכנס.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: נקודה D — שבה רגל CD שווה לרגל AB. אם AB היתה $8 — D נמצאת $8 מעל C. יחס סיכון/סיכוי: לפחות 1:2. טיימפריים מומלץ: גרף 5-15 דקות.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "התעלמות מפיבונאצ׳י — אם C תיקנה יותר מ-61.8% מ-AB, זה לא ABCD תקני",
          "חמדנות — ניסיון להחזיק מעבר ל-D. D הוא היעד, שם יוצאים",
          "בלבול בין ABCD לתבנית אחרת — לוודא שכל ארבע הנקודות ברורות",
          "כניסה לפני אישור — חכה לנר ירוק ב-C, לא רק נגיעה ברמה",
        ],
      },
    ],
    chartDemo: {
      title: "תבנית ABCD מושלמת",
      description:
        "שים לב: נקודה A (תחילת עלייה), B (פסגה ראשונה), C (סוף תיקון — מעל A), D (פסגה שנייה). רגל CD שווה בגובהה לרגל AB. הכניסה היא בנקודה C.",
      chartData: generateABCDPattern(),
      annotations: [
        { type: "label", fromIndex: 0, priceLevel: 140, label: "נקודה A" },
        { type: "label", fromIndex: 7, priceLevel: 149, label: "נקודה B" },
        { type: "label", fromIndex: 13, priceLevel: 145, label: "נקודה C" },
        { type: "label", fromIndex: 21, priceLevel: 153, label: "נקודה D (יעד)" },
        { type: "trend-line", fromIndex: 0, fromPrice: 140, toIndex: 7, toPrice: 149, label: "רגל AB" },
        { type: "trend-line", fromIndex: 7, fromPrice: 149, toIndex: 13, toPrice: 145, label: "רגל BC (תיקון)" },
        { type: "trend-line", fromIndex: 13, fromPrice: 145, toIndex: 21, toPrice: 153, label: "רגל CD = AB" },
        { type: "entry-marker", fromIndex: 14, priceLevel: 145.5, label: "כניסה — נקודה C" },
        { type: "label", fromIndex: 14, priceLevel: 143.5, label: "סטופ — מתחת ל-C" },
        { type: "exit-marker", fromIndex: 21, priceLevel: 153, label: "יעד — נקודה D" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
    },
    exercise: {
      id: "ex-28",
      instructions:
        "הגרף מציג תבנית ABCD. זהה את ארבע הנקודות (A, B, C, D). סמן נקודת כניסה (ב-C כשהמחיר מתחיל לעלות), סטופ לוס (מתחת ל-C), ויעד רווח (נקודה D — CD = AB).",
      chartData: generateABCDPattern(),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 14, priceLevel: 145.5, tolerance: 2, indexTolerance: 3 },
        { type: "stop-loss", candleIndex: 13, priceLevel: 143, tolerance: 2, indexTolerance: 3 },
        { type: "take-profit", candleIndex: 21, priceLevel: 153, tolerance: 3, indexTolerance: 5 },
      ],
      hints: [
        "A נמצאת בתחילת הגרף (כ-$140), B בפסגה הראשונה (כ-$148-$149).",
        "C נמצאת בסוף התיקון (כ-$145). כניסה כש-C מתחילה לעלות.",
        "AB = כ-$9. אז D = C + $9 = $145 + $9 = $154 בערך.",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 28,
  },
  {
    id: "les-29",
    stageId: "stage-05",
    number: 29,
    title: "אסטרטגיית קפיצה מתמיכה",
    titleEnglish: "Support Bounce",
    estimatedMinutes: 17,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "תמיכה היא רמת מחיר שבה קונים חזקים מחכים. כל פעם שהמחיר יורד לרמה הזו — קונים נכנסים ודוחפים אותו חזרה למעלה. תחשוב על רצפה: הכדור נופל, פוגע ברצפה, וקופץ חזרה. ככל שהכדור פגע ברצפה יותר פעמים בלי לשבור אותה — הרצפה חזקה יותר.",
      },
      {
        type: "term",
        content:
          "רמת תמיכה — מחיר שבו הביקוש (קנייה) חזק מספיק כדי לעצור ירידה. ככל שהמחיר נגע ברמה הזו יותר פעמים וקפץ — התמיכה חזקה יותר.",
        termEnglish: "Support Level",
      },
      {
        type: "term",
        content:
          "בדיקת תמיכה — כשהמחיר יורד שוב לרמת התמיכה ובודק אם היא עדיין חזקה. אם הוא קופץ — התמיכה מאושרת. אם הוא שובר — התמיכה נכשלה.",
        termEnglish: "Support Test",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "רמת תמיכה שנבדקה לפחות 2-3 פעמים בעבר",
          "המניה לא במגמת ירידה חדה (מגמה חזקה שוברת תמיכות)",
          "אין חדשות שליליות משמעותיות שיכולות לשבור את התמיכה",
          "ווליום סביר — יש מספיק סוחרים בשוק",
        ],
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — כל התנאים חייבים להתקיים:",
        items: [
          "1. רמת תמיכה ברורה — לפחות 2 נגיעות קודמות באותו מחיר",
          "2. המחיר יורד ונוגע בתמיכה שוב",
          "3. נר קפיצה מופיע: פטיש, דוג׳י, או נר ירוק חזק על התמיכה",
          "4. ווליום עולה בנר הקפיצה",
          "5. הנר השני גם ירוק — אישור הקפיצה",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: כשנר ירוק נסגר מעל רמת התמיכה אחרי נגיעה. עדיף לחכות לנר אישור שני. כניסה אגרסיבית: על התמיכה עצמה עם סטופ צמוד.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: $0.20-$0.50 מתחת לרמת התמיכה. אם המחיר שובר את התמיכה ונסגר מתחתיה — צא מיד. תמיכה שנשברה הופכת להתנגדות.",
      },
      {
        type: "highlight",
        content:
          "יעד רווח: ההתנגדות הקרובה ביותר, או לפחות יחס 1:2. אם הסטופ $0.50 מתחת לתמיכה — היעד $1.00 מעל הכניסה. טיימפריים מומלץ: גרף 5-15 דקות.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "קנייה על תמיכה שנבדקה רק פעם אחת — צריך לפחות 2-3 בדיקות",
          "התעלמות מהמגמה הכללית — בירידה חזקה, תמיכות נשברות",
          "סטופ לוס על התמיכה עצמה — צריך מרווח קצת מתחת",
          "אי-זיהוי שהתמיכה נחלשת — אם כל קפיצה קטנה יותר מהקודמת, התמיכה עומדת להישבר",
        ],
      },
    ],
    chartDemo: {
      title: "קפיצה מתמיכה — 3 נגיעות",
      description:
        "הקו הירוק הוא רמת התמיכה ($148). שים לב איך המחיר נוגע בה מספר פעמים וקופץ. הכניסה היא בנגיעה הבאה עם נר ירוק.",
      chartData: generateSupportBounceData(),
      annotations: [
        { type: "support-line", priceLevel: 148, label: "רמת תמיכה — $148" },
        { type: "label", fromIndex: 10, priceLevel: 148.5, label: "נגיעה ראשונה — קפיצה" },
        { type: "label", fromIndex: 22, priceLevel: 148.5, label: "נגיעה שנייה — קפיצה" },
        { type: "entry-marker", fromIndex: 30, priceLevel: 149, label: "כניסה — נגיעה שלישית" },
        { type: "label", fromIndex: 30, priceLevel: 147, label: "סטופ — מתחת לתמיכה" },
        { type: "exit-marker", fromIndex: 37, priceLevel: 154, label: "יעד רווח" },
      ],
      indicators: [
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
    },
    exercise: {
      id: "ex-29",
      instructions:
        "הגרף מציג מניה עם רמת תמיכה ברורה (קו ב-$148). המחיר נוגע בתמיכה מספר פעמים. זהה את הנגיעה הבאה, סמן נקודת כניסה (קנייה), סטופ לוס (מתחת לתמיכה), ויעד רווח.",
      chartData: generateSupportBounceData(),
      indicators: [
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 30, priceLevel: 149, tolerance: 2, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 30, priceLevel: 147, tolerance: 1.5, indexTolerance: 5 },
        { type: "take-profit", candleIndex: 37, priceLevel: 154, tolerance: 3, indexTolerance: 6 },
      ],
      hints: [
        "רמת התמיכה היא $148. חפש מקום שבו המחיר יורד ל-$148 ואז עולה.",
        "הסטופ $1 מתחת לתמיכה — $147.",
        "היעד: ההתנגדות הקרובה או $154 בערך (יחס 1:2).",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 29,
  },
  {
    id: "les-30",
    stageId: "stage-05",
    number: 30,
    title: "ניתוח רב-טיימפריים",
    titleEnglish: "Multi-Timeframe Analysis",
    estimatedMinutes: 20,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "ניתוח רב-טיימפריים אומר להסתכל על אותה מניה בכמה גרפים עם מסגרות זמן שונות: יומי, שעתי, ו-5 דקות. למה? כי כל טיימפריים מספר סיפור אחר. תחשוב על מפה: גוגל מפות ברמת מדינה מראה את המגמה הכללית, ברמת עיר מראה את השכונות, וברמת רחוב מראה בדיוק לאן ללכת. צריך את כל הרמות כדי לנווט נכון.",
      },
      {
        type: "term",
        content:
          "טיימפריים גבוה (HTF) — גרף יומי או שבועי. מראה את המגמה הראשית: האם המניה במגמת עלייה, ירידה, או צידי. זו ה-'מפה הגדולה'.",
        termEnglish: "Higher Time Frame (HTF)",
      },
      {
        type: "term",
        content:
          "טיימפריים בינוני — גרף שעתי. מראה את מבנה היום: תמיכות, התנגדויות, ואזורי ביקוש/היצע. זו הרמה של 'תכנון'.",
        termEnglish: "Medium Time Frame",
      },
      {
        type: "term",
        content:
          "טיימפריים נמוך (LTF) — גרף 5 דקות או דקה. משמש לתזמון כניסה ויציאה מדויקים. זו הרמה של 'ביצוע'.",
        termEnglish: "Lower Time Frame (LTF)",
      },
      {
        type: "list",
        content: "תנאי שוק — מתי להשתמש:",
        items: [
          "תמיד! ניתוח רב-טיימפריים הוא לא אסטרטגיה בפני עצמה — הוא משפר כל אסטרטגיה אחרת",
          "במיוחד חשוב כשיש חוסר ודאות — בדוק את הטיימפריים הגבוה",
          "לפני כל כניסה לעסקה — תבדוק לפחות 2 טיימפריימס",
        ],
      },
      {
        type: "list",
        content: "הכלל: סנכרון 3 הרמות",
        items: [
          "1. טיימפריים גבוה (יומי): בדוק מגמה ראשית — עלייה, ירידה, או צידי",
          "2. טיימפריים בינוני (שעתי): מצא אזורי תמיכה/התנגדות, כיוון המגמה המקומית",
          "3. טיימפריים נמוך (5 דקות): חפש נקודת כניסה מדויקת עם נר אישור",
          "4. הכלל: נכנסים לעסקה רק כש-3 הרמות מסכימות על הכיוון!",
        ],
      },
      {
        type: "highlight",
        content:
          "הכלל החשוב ביותר: לעולם אל תסחור נגד הטיימפריים הגבוה! אם הגרף היומי במגמת ירידה — אל תנסה לקנות בגרף 5 דקות. כמו לשחות נגד הזרם — אפשרי, אבל מסוכן ולא חכם.",
      },
      {
        type: "list",
        content: "צ׳קליסט כניסה — השיטה בפועל:",
        items: [
          "1. פתח גרף יומי: המגמה עולה? ירידה? צידי?",
          "2. פתח גרף שעתי: יש תמיכה/התנגדות קרובה? מה הכיוון?",
          "3. פתח גרף 5 דקות: יש סיגנל כניסה? נר אישור?",
          "4. הכל מסתדר? → כנס. משהו לא מסתדר? → חכה.",
          "5. סטופ לוס לפי הטיימפריים הנמוך, יעד רווח לפי הבינוני",
        ],
      },
      {
        type: "tip",
        content:
          "נקודת כניסה: תמיד בטיימפריים הנמוך (5 דקות), אבל רק כשהכיוון מתאים לטיימפריים הגבוה. אם היומי עולה והשעתי עולה — חפש כניסת לונג ב-5 דקות.",
      },
      {
        type: "warning",
        content:
          "סטופ לוס: לפי הטיימפריים הנמוך (מתחת לתמיכה הקרובה ב-5 דקות). יעד רווח: לפי הטיימפריים הבינוני (ההתנגדות הקרובה בשעתי). יחס סיכון/סיכוי: לפחות 1:2.",
      },
      {
        type: "list",
        content: "טעויות נפוצות:",
        items: [
          "מסחר רק בטיימפריים אחד — כמו לנהוג בלי מראות",
          "מסחר נגד הטיימפריים הגבוה — לונג כשהיומי יורד",
          "שיתוק ניתוח — להסתכל על יותר מ-3 טיימפריימס ולא להצליח להחליט",
          "שינוי טיימפריים באמצע עסקה — אם נכנסת לפי 5 דקות, אל תנהל לפי שעתי",
          "התעלמות מסתירות בין הרמות — אם יומי עולה אבל שעתי יורד, חכה",
        ],
      },
    ],
    chartDemo: {
      title: "ניתוח רב-טיימפריים — הכל מסתדר",
      description:
        "הגרף מציג 60 נרות שמדמים מגמת עלייה ברורה. EMA 9 (כחול) מעל SMA 20 (כתום) — סימן חיובי. בטיימפריים הזה וגם בגבוה — הכיוון למעלה. חפש כניסה בפולבק ל-EMA 9.",
      chartData: generateMultiTimeframeData(),
      annotations: [
        { type: "label", fromIndex: 5, priceLevel: 157, label: "יומי: מגמת עלייה ✓" },
        { type: "label", fromIndex: 20, priceLevel: 159, label: "שעתי: מעל EMA 9 ✓" },
        { type: "label", fromIndex: 30, priceLevel: 156, label: "פולבק ל-EMA 9" },
        { type: "entry-marker", fromIndex: 32, priceLevel: 157, label: "כניסה — קפיצה מ-EMA 9" },
        { type: "label", fromIndex: 32, priceLevel: 155, label: "סטופ — מתחת ל-SMA 20" },
        { type: "exit-marker", fromIndex: 50, priceLevel: 164, label: "יעד — התנגדות שעתית" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
        { type: "vwap", color: "#E040FB", label: "VWAP" },
      ],
    },
    exercise: {
      id: "ex-30",
      instructions:
        "הגרף מציג 60 נרות עם EMA 9 (כחול) ו-SMA 20 (כתום). נתח את הגרף: מה המגמה? האם ה-EMA מעל ה-SMA? מצא נקודת פולבק ל-EMA 9 וסמן כניסה, סטופ לוס (מתחת ל-SMA 20), ויעד רווח.",
      chartData: generateMultiTimeframeData(),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
        { type: "vwap", color: "#E040FB", label: "VWAP" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 32, priceLevel: 157, tolerance: 2, indexTolerance: 6 },
        { type: "stop-loss", candleIndex: 32, priceLevel: 155, tolerance: 2, indexTolerance: 6 },
        { type: "take-profit", candleIndex: 50, priceLevel: 164, tolerance: 3, indexTolerance: 8 },
      ],
      hints: [
        "המגמה עולה — EMA 9 מעל SMA 20 ברוב הגרף.",
        "חפש מקום שבו המחיר יורד ונוגע ב-EMA 9 ואז עולה — זו נקודת הכניסה.",
        "סטופ מתחת ל-SMA 20. יעד — הנקודה הגבוהה הבאה בגרף.",
      ],
      passingScore: 5,
    },
    xpReward: 40,
    order: 30,
  },
];
