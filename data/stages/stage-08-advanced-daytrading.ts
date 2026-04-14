import type { Lesson } from "@/types/curriculum";
import {
  generateFlatTopBreakoutData,
  generateHODBreakData,
  generatePremarketHighBreakData,
  generateVolumeSurgeData,
  generatePowerHourData,
  generateParabolicFadeData,
} from "@/lib/chart-data-gen";

export const stage08Lessons: Lesson[] = [
  {
    id: "les-44",
    stageId: "stage-08",
    number: 44,
    title: "Flat Top Breakout",
    titleEnglish: "Flat Top Breakout",
    estimatedMinutes: 22,
    difficulty: "advanced",
    xpReward: 45,
    order: 44,
    simulatorScenario: "flat-top-breakout",
    theory: [
      {
        type: "text",
        content: "Flat Top Breakout היא אחת האסטרטגיות הברורות ביותר ב-Day Trading. המניה עולה, מתגבשת ויוצרת גבול עליון ישר (Flat Top), ואז פורצת מעלה עם ווליום.",
      },
      {
        type: "term",
        content: "Flat Top — כשמניה נוגעת שוב ושוב באותה רמה עליונה בדיוק, ולא עוברת אותה. זה מראה שיש מוכרים בנקודה זו — כשהם ייגמרו, המניה תפרוץ.",
        termEnglish: "Flat Top",
      },
      {
        type: "highlight",
        content:
          "למה זה עובד? המוכרים שישבו ב-Flat Top מכרו את כל מה שרצו. ברגע שאין יותר מוכרים — כל קנייה חדשה מעלה את המחיר מהר.",
      },
      {
        type: "list",
        content: "צ'קליסט כניסה — כל התנאים:",
        items: [
          "1. לפחות 3 נגיעות באותה רמה עליונה (Flat Top ברורה)",
          "2. נר סגירה מעל ה-Flat Top עם ווליום גבוה (לפחות פי 2 מהממוצע)",
          "3. המחיר מעל VWAP",
          "4. קטליסט ביום (חדשות, Earnings)",
          "5. Float נמוך מ-50M",
        ],
      },
      {
        type: "list",
        content: "ביצוע מדויק:",
        items: [
          "כניסה: נר ראשון שסוגר מעל ה-Flat Top",
          "Stop Loss: 0.10-0.20$ מתחת לרמת ה-Flat Top",
          "Take Profit: גובה ה-Flat Top Pattern × 1.5 מעל הפריצה",
          "ניהול: הזז Stop Loss ל-Break Even ברגע שהמניה עולה ב-0.30$",
        ],
      },
      {
        type: "warning",
        content:
          "False Breakout — מניה פורצת ואז חוזרת למטה. לא נכנסים בנר שעלה כבר 3%+ — עלינו להיות בפריצה הראשונה.",
      },
    ],
    chartDemo: {
      title: "Flat Top Breakout מושלם",
      description:
        "3 נגיעות ב-Flat Top, ואז פריצה עם ווליום גבוה. שים לב: נר הפריצה גדול ועם ווליום פי 3 מהרגיל.",
      chartData: generateFlatTopBreakoutData(),
      annotations: [
        {
          type: "resistance-line",
          priceLevel: 59,
          label: "Flat Top — 3 נגיעות",
        },
        {
          type: "label",
          fromIndex: 10,
          priceLevel: 57,
          label: "נגיעה 1",
        },
        {
          type: "label",
          fromIndex: 13,
          priceLevel: 57,
          label: "נגיעה 2",
        },
        {
          type: "label",
          fromIndex: 16,
          priceLevel: 57,
          label: "נגיעה 3",
        },
        {
          type: "arrow-up",
          fromIndex: 21,
          priceLevel: 59.2,
          label: "פריצה! ווליום גבוה",
        },
      ],
    },
    exercise: {
      id: "ex-44",
      instructions:
        "שלוש נגיעות ב-Flat Top. סמן כניסה (Entry) בנר הפריצה הראשון, Stop Loss מתחת ל-Flat Top, ו-Take Profit ב-+5% מהפריצה.",
      chartData: generateFlatTopBreakoutData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 21,
          priceLevel: 59.5,
          tolerance: 1,
          indexTolerance: 3,
        },
        {
          type: "stop-loss",
          candleIndex: 21,
          priceLevel: 57.8,
          tolerance: 1,
          indexTolerance: 6,
        },
        {
          type: "take-profit",
          candleIndex: 27,
          priceLevel: 62.5,
          tolerance: 2,
          indexTolerance: 5,
        },
      ],
      hints: [
        "חפש 3 נגיעות באותה רמה. נר הפריצה = נר ירוק גדול עם ווליום פי 3. ה-Stop Loss מתחת ל-Flat Top.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-45",
    stageId: "stage-08",
    number: 45,
    title: "פריצת High of Day",
    titleEnglish: "High of Day (HOD) Breakout",
    estimatedMinutes: 20,
    difficulty: "advanced",
    xpReward: 45,
    order: 45,
    simulatorScenario: "hod-momentum",
    theory: [
      {
        type: "text",
        content: "High of Day (HOD) — הנקודה הגבוהה ביותר שהמניה הגיעה אליה ביום המסחר. פריצה מעל ה-HOD היא אחד הסימנים החזקים ביותר להמשך עלייה.",
      },
      {
        type: "term",
        content: "HOD — High of Day. רמת ההתנגדות הפנימית החשובה ביותר ביום. כשפורצים אותה — פתאום אין מוכרים מעל, והמחיר עולה מהר.",
        termEnglish: "HOD – High of Day",
      },
      {
        type: "highlight",
        content:
          "למה HOD כל כך חשוב? כי כולם רואים אותו. כשמניה שוברת HOD — כל הסוחרים רואים זאת ורוצים להיכנס. זה מואץ את התנועה.",
      },
      {
        type: "list",
        content: "אסטרטגיה מפורטת:",
        items: [
          "שלב 1: זהה את ה-HOD של הבוקר (שעה ראשונה)",
          "שלב 2: אם המניה עושה Pullback וחוזרת ל-HOD — הכן את עצמך",
          "שלב 3: כניסה כשנר סוגר מעל ה-HOD עם ווליום",
          "שלב 4: Stop Loss מתחת ל-High of ה-Candle שלפני הפריצה",
          "שלב 5: יעד ראשון = HOD + טווח הפתיחה × 1",
        ],
      },
      {
        type: "tip",
        content: "הפריצה הכי חזקה מגיעה כשה-HOD הוא גם Resistance יומי ישן. כפולה = חזקה יותר.",
      },
      {
        type: "warning",
        content:
          "אל תקנה HOD Break בשעה האחרונה של המסחר (15:00-16:00) — לעתים קרובות False Breakout. הזמן הטוב ביותר: 10:00-12:00.",
      },
    ],
    chartDemo: {
      title: "HOD Breakout בפעולה",
      description:
        "המניה עלתה בבוקר, עשתה Pullback, ואז פרצה את ה-HOD בעוצמה. שים לב לווליום הגבוה בנר הפריצה.",
      chartData: generateHODBreakData(),
      annotations: [
        {
          type: "resistance-line",
          priceLevel: 85,
          label: "HOD — $85",
        },
        {
          type: "label",
          fromIndex: 8,
          priceLevel: 83,
          label: "Pullback — חכים",
        },
        {
          type: "arrow-up",
          fromIndex: 18,
          priceLevel: 85.5,
          label: "פריצת HOD!",
        },
        {
          type: "label",
          fromIndex: 22,
          priceLevel: 88,
          label: "Take Profit",
        },
      ],
    },
    exercise: {
      id: "ex-45",
      instructions:
        "מניה עם HOD ברור. סמן כניסה בפריצת ה-HOD, Stop Loss מתחת ל-HOD, ו-Take Profit +3$ מה-HOD.",
      chartData: generateHODBreakData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 19,
          priceLevel: 85.5,
          tolerance: 1.5,
          indexTolerance: 3,
        },
        {
          type: "stop-loss",
          candleIndex: 19,
          priceLevel: 83.5,
          tolerance: 1.5,
          indexTolerance: 6,
        },
        {
          type: "take-profit",
          candleIndex: 25,
          priceLevel: 88.5,
          tolerance: 2,
          indexTolerance: 5,
        },
      ],
      hints: [
        "HOD = הנקודה הגבוהה ביותר של הבוקר. כניסה בנר שסוגר מעלה.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-46",
    stageId: "stage-08",
    number: 46,
    title: "פריצת גאפ פרה-מארקט",
    titleEnglish: "Pre-Market High Breakout",
    estimatedMinutes: 22,
    difficulty: "advanced",
    xpReward: 45,
    order: 46,
    simulatorScenario: "premarket-gap",
    theory: [
      {
        type: "text",
        content: "מניה שגאפה עם חדשות חזקות בפרה-מארקט יוצרת רמות חשובות: Pre-Market High ו-Pre-Market Low. אלו הרמות הקריטיות לשעה הראשונה של המסחר.",
      },
      {
        type: "term",
        content: "Pre-Market High (PMH) — הנקודה הגבוהה ביותר שהמניה הגיעה אליה בפרה-מארקט (לפני 9:30). פריצה שלה בשעה הראשונה = כניסה.",
        termEnglish: "Pre-Market High (PMH)",
      },
      {
        type: "highlight",
        content:
          "אסטרטגיה: מניה פותחת מעל PMH → ירידה ל-PMH בפתיחה (Retest) → קפיצה חזרה למעלה. זוהי אחת הכניסות הכי נקיות ב-Day Trading.",
      },
      {
        type: "list",
        content: "סדר ביצוע:",
        items: [
          "1. זהה PMH בפרה-מארקט",
          "2. בפתיחה — חכה לראות האם המניה עושה Pullback ל-PMH",
          "3. ב-PMH — חפש נר Hammer או Engulfing ירוק",
          "4. כניסה עם ווליום — Stop Loss מתחת ל-PMH ב-0.15-0.30$",
          "5. יעד: Pre-Market High + 2% ראשון, ואז נהל בהמשך",
        ],
      },
      {
        type: "list",
        content: "מה מחזק את הכניסה:",
        items: [
          "VWAP ב-PMH — כפולה חזקה מאוד",
          "ווליום גבוה ב-Pullback (אבל לא מוכרים — נרות קטנים)",
          "3+ קטליסטים: Earnings + News + Short Interest גבוה",
        ],
      },
      {
        type: "warning",
        content:
          "אל תקנה אם PMH נשבר מלמטה ביום הפתיחה (מחיר ירד מתחת ל-PMH ולא חזר). זה סימן שהמוכרים שולטים.",
      },
    ],
    chartDemo: {
      title: "פריצת Pre-Market High",
      description:
        "המניה גאפה לפני הפתיחה. בפתיחה ירדה ל-PMH, עשתה Retest, ופרצה למעלה. שים לב לנר הירוק הגדול בנקודת הכניסה.",
      chartData: generatePremarketHighBreakData(),
      annotations: [
        {
          type: "support-line",
          priceLevel: 44,
          label: "Pre-Market High (PMH)",
        },
        {
          type: "label",
          fromIndex: 9,
          priceLevel: 43.5,
          label: "Retest של PMH",
        },
        {
          type: "arrow-up",
          fromIndex: 15,
          priceLevel: 44.5,
          label: "פריצה! כניסה",
        },
      ],
    },
    exercise: {
      id: "ex-46",
      instructions:
        "זוהי מניה שגאפה עם קטליסט. Pre-Market High ברור. סמן כניסה ב-Retest של ה-PMH, ו-Stop Loss מתחת ל-PMH.",
      chartData: generatePremarketHighBreakData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 15,
          priceLevel: 44.5,
          tolerance: 1,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 15,
          priceLevel: 42.8,
          tolerance: 1,
          indexTolerance: 6,
        },
      ],
      hints: [
        "PMH = הגבוה מהפרה-מארקט. חכה שהמחיר ייגע בו ויקפץ — שם הכניסה.",
      ],
      passingScore: 5,
    },
  },
  {
    id: "les-47",
    stageId: "stage-08",
    number: 47,
    title: "Volume Surge Strategy",
    titleEnglish: "Volume Surge Strategy",
    estimatedMinutes: 20,
    difficulty: "advanced",
    xpReward: 45,
    order: 47,
    simulatorScenario: "volume-surge",
    theory: [
      {
        type: "text",
        content: "Volume Surge — עלייה פתאומית בווליום המסחר שאינה מוסברת. כשמיליון מניות נסחרות תוך 5 דקות במניה ששוחרת בדרך כלל 50,000 — משהו קורה. זה לא מקרה.",
      },
      {
        type: "term",
        content: "Volume Surge — ווליום שעולה פי 3 או יותר בתוך נר בודד. מסמן כניסת כסף גדול (מוסדיים, קרנות גידור) או פאניקת מכירה.",
        termEnglish: "Volume Surge",
      },
      {
        type: "highlight",
        content:
          "הכסף הגדול לא יכול להסתיר את עצמו. כשקרן גידור קונה 5 מיליון מניות — הווליום יקפוץ. אם אתה רואה Volume Surge לפני תנועת מחיר גדולה — זהו המוקדם מאוד.",
      },
      {
        type: "list",
        content: "כיצד לסחור Volume Surge:",
        items: [
          "1. הגדר Baseline: ממוצע ווליום של 20 נרות אחרונים",
          "2. Alert כשווליום עולה פי 3 מה-Baseline",
          "3. בדוק כיוון: נר ירוק עם Volume Surge = קנייה. נר אדום = מכירה/פאניקה",
          "4. כניסה: בנר הבא אחרי ה-Surge אם הכיוון ברור",
          "5. Stop Loss: מתחת ל-Low של נר ה-Surge",
        ],
      },
      {
        type: "list",
        content: "Volume Surge + תנאים מחזקים:",
        items: [
          "מניה עם Float נמוך — תנועה חזקה יותר",
          "Volume Surge ב-Open של הבוקר — כוח גדול מאוד",
          "Volume Surge בפריצת Resistance — אישור חזק לפריצה",
          "Volume Surge בלי תנועת מחיר — Accumulation (כסף נכנס בשקט)",
        ],
      },
      {
        type: "tip",
        content: "ב-TradingView: הוסף Alert על ווליום גבוה — 'Volume > 500000' לדוגמה. תקבל התראה בזמן אמת.",
      },
    ],
    chartDemo: {
      title: "Volume Surge — כסף גדול נכנס",
      description:
        "שים לב: הווליום קפץ פי 5 בנר אחד. זה סימן שמשהו גדול קורה. הנר הבא אישר כיוון עלייה.",
      chartData: generateVolumeSurgeData(),
      annotations: [
        {
          type: "label",
          fromIndex: 5,
          priceLevel: 23,
          label: "ווליום רגיל",
        },
        {
          type: "label",
          fromIndex: 14,
          priceLevel: 27,
          label: "Volume Surge × 5!",
        },
        {
          type: "arrow-up",
          fromIndex: 15,
          priceLevel: 26,
          label: "כניסה אחרי Surge",
        },
        {
          type: "label",
          fromIndex: 20,
          priceLevel: 30,
          label: "Take Profit",
        },
      ],
    },
    exercise: {
      id: "ex-47",
      instructions:
        "ה-Volume Surge קורה ב-2/3 מהגרף. סמן כניסה בנר שאחרי ה-Surge, Stop Loss מתחת ל-Low של נר ה-Surge, ו-Take Profit ב-+10%.",
      chartData: generateVolumeSurgeData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 14,
          priceLevel: 26,
          tolerance: 2,
          indexTolerance: 3,
        },
        {
          type: "stop-loss",
          candleIndex: 14,
          priceLevel: 23.5,
          tolerance: 2,
          indexTolerance: 6,
        },
        {
          type: "take-profit",
          candleIndex: 20,
          priceLevel: 28.5,
          tolerance: 2,
          indexTolerance: 5,
        },
      ],
      hints: [
        "חפש את העמודת ווליום הכי גבוהה. כניסה בנר שאחריה.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-48",
    stageId: "stage-08",
    number: 48,
    title: "Power Hour Strategy",
    titleEnglish: "Power Hour Strategy",
    estimatedMinutes: 18,
    difficulty: "advanced",
    xpReward: 40,
    order: 48,
    simulatorScenario: "power-hour",
    theory: [
      {
        type: "text",
        content: "Power Hour — השעה האחרונה של המסחר (15:00-16:00 שעון ניו יורק, 22:00-23:00 ישראל). זוהי השעה הכי תנועתית של היום — המוסדיים מבצעים מחצית מנפח העסקאות שלהם בשעה זו.",
      },
      {
        type: "highlight",
        content:
          "למה Power Hour חזקה? ריבאלנס של קרנות — בסוף יום קרנות גידור מבצעות עסקאות גדולות. Momentum plays — מניות שעלו ביום ממשיכות לעלות. Stop hunts — עוצרים ואז ממשיכים.",
      },
      {
        type: "list",
        content: "אסטרטגיית Power Hour:",
        items: [
          "15:00 — בדוק מניות עם Momentum ביום: +5% ומעלה עם ווליום גבוה",
          "בדוק SPY/QQQ: האם השוק עולה לקראת הסגירה? (Risk-on)",
          "כניסה: Pullback קצר ב-VWAP או בתמיכה ב-15:00-15:15",
          "Target: סגירה בכניסה קודמת ביום (HOD) או סגירה בשוק",
          "Exit: לא מחזיקים אחרי 15:55 — יציאה לפני הפעמון",
        ],
      },
      {
        type: "list",
        content: "מה להימנע ב-Power Hour:",
        items: [
          "אל תיכנס לעסקות חדשות אחרי 15:45",
          "אל תסחר מניות שירדו כל היום ב-Power Hour (עלולות לרדת עוד)",
          "אל תחכה לסגירה — יציאה 5 דקות לפני תמנע Slippage בסגירה",
        ],
      },
      {
        type: "tip",
        content: "הסטטיסטיקה: ביום שוק חיובי (SPY עולה), 70% מהמניות עם Momentum ממשיכות לעלות ב-Power Hour.",
      },
      {
        type: "warning",
        content:
          "Power Hour יכולה להיות גם הפוכה — Sell-off בסגירה. תמיד בדוק כיוון SPY לפני הכניסה.",
      },
    ],
    chartDemo: {
      title: "Power Hour — מומנטום בסגירה",
      description:
        "שים לב: חלק ראשון שקט, ואז ב-Power Hour הווליום קופץ והמניה מתנועה מהר. המוסדיים נכנסים לפני הסגירה.",
      chartData: generatePowerHourData(),
      annotations: [
        {
          type: "label",
          fromIndex: 5,
          priceLevel: 151,
          label: "9:30-14:00 — שקט יחסית",
        },
        {
          type: "label",
          fromIndex: 35,
          priceLevel: 153,
          label: "15:00 — Power Hour מתחיל",
        },
        {
          type: "arrow-up",
          fromIndex: 38,
          priceLevel: 154,
          label: "כניסה ב-Power Hour",
        },
      ],
    },
    exercise: {
      id: "ex-48",
      instructions:
        "Power Hour מתחיל ב-2/3 מהגרף עם ווליום עולה. סמן כניסה בתחילת Power Hour, Stop Loss מתחת ל-Low הקרוב, ו-Take Profit ב-+2%.",
      chartData: generatePowerHourData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 38,
          priceLevel: 154,
          tolerance: 2,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 38,
          priceLevel: 151.5,
          tolerance: 2,
          indexTolerance: 6,
        },
        {
          type: "take-profit",
          candleIndex: 44,
          priceLevel: 157,
          tolerance: 2,
          indexTolerance: 5,
        },
      ],
      hints: [
        "Power Hour = חלק הסוף של הגרף עם ווליום גבוה. שם הכניסה.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-49",
    stageId: "stage-08",
    number: 49,
    title: "Parabolic Fade — מכירה על תשישות",
    titleEnglish: "Parabolic Fade Strategy",
    estimatedMinutes: 20,
    difficulty: "professional",
    xpReward: 50,
    order: 49,
    simulatorScenario: "parabolic-fade",
    theory: [
      {
        type: "text",
        content: "מניה שעולה בצורה פרבולית (כל נר יותר גדול מהקודם) בסופו של דבר תתרסק. Parabolic Fade = זיהוי שיא הפרבולה ומכירה (Long) לפני שהיא מתרסקת — או קנייה ב-Bounce אחרי הנפילה.",
      },
      {
        type: "highlight",
        content:
          "חשוב: אנחנו לא עושים Short. אנחנו קונים ב-Bounce אחרי הנפילה מהשיא הפרבולי. המניה נפלה חזק — עכשיו נקנה ב-Recovery הראשון.",
      },
      {
        type: "list",
        content: "זיהוי Parabolic Move:",
        items: [
          "3+ נרות ירוקים גדולים ברצף, כל אחד גדול מהקודם",
          "ווליום גדל בכל נר",
          "RSI מעל 80 (Overbought מאוד)",
          "מניה עלתה 30%+ תוך שעה",
          "אין תיקון — עולה ישר ללא Pullback",
        ],
      },
      {
        type: "list",
        content: "אסטרטגיה — קנייה ב-Bounce:",
        items: [
          "1. זהה שיא הפרבולה (נר קטן אחרי גדולים — 'Exhaustion candle')",
          "2. חכה לנפילה של לפחות 30% מהשיא",
          "3. בחר רמת קנייה: Pre-Market High, Support, VWAP",
          "4. כניסה בנר ירוק הראשון שסוגר חיובי אחרי הנפילה",
          "5. Stop Loss: מתחת ל-Low של הנפילה",
        ],
      },
      {
        type: "tip",
        content: "Exhaustion Candle — נר שיש לו פתילה עליונה ארוכה ביחס לגוף. המחיר 'ניסה' ללכת למעלה — ונכשל. זהו סימן לשינוי כיוון.",
      },
      {
        type: "warning",
        content:
          "זוהי אסטרטגיה מתקדמת. דורשת ניסיון לזהות מתי הפרבולה נגמרת. תתחיל לצפות בה בגרפים לפני שתסחר אותה.",
      },
    ],
    chartDemo: {
      title: "Parabolic Move ובאונס",
      description:
        "המניה עלתה פרבולית, ואז ירדה חזק. שים לב ל-Exhaustion Candle בשיא (נר עם פתילה ארוכה) ולאזור הקנייה ב-Bounce.",
      chartData: generateParabolicFadeData(),
      annotations: [
        {
          type: "label",
          fromIndex: 12,
          priceLevel: 80,
          label: "Parabolic Move",
        },
        {
          type: "label",
          fromIndex: 15,
          priceLevel: 95,
          label: "Exhaustion Candle — פתילה ארוכה",
        },
        {
          type: "arrow-down",
          fromIndex: 16,
          priceLevel: 90,
          label: "נפילה מהשיא",
        },
        {
          type: "arrow-up",
          fromIndex: 22,
          priceLevel: 60,
          label: "Bounce — כניסה!",
        },
      ],
    },
    exercise: {
      id: "ex-49",
      instructions:
        "מניה עלתה פרבולית ואז נפלה. סמן כניסה ב-Bounce הראשון (Recovery) אחרי הנפילה, ו-Stop Loss מתחת ל-Low של הנפילה.",
      chartData: generateParabolicFadeData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 22,
          priceLevel: 60,
          tolerance: 5,
          indexTolerance: 5,
        },
        {
          type: "stop-loss",
          candleIndex: 22,
          priceLevel: 50,
          tolerance: 5,
          indexTolerance: 8,
        },
      ],
      hints: [
        'חכה שהמניה תיפול קודם — אל תקנה בשיא. קנה ב-Bounce הראשון ע"י נר ירוק אחרי הנפילה.',
      ],
      passingScore: 5,
    },
  },
];
