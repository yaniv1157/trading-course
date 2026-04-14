import type { Lesson } from "@/types/curriculum";
import {
  generateSwingBreakoutData,
  generateSwingPullbackData,
  generateWeeklyGapData,
  generateBreakoutRetestData,
  generateUptrendData,
  generateMultiTimeframeData,
} from "@/lib/chart-data-gen";

export const stage09Lessons: Lesson[] = [
  {
    id: "les-50",
    stageId: "stage-09",
    number: 50,
    title: "מבוא ל-Swing Trading",
    titleEnglish: "Introduction to Swing Trading",
    estimatedMinutes: 18,
    difficulty: "advanced",
    xpReward: 35,
    order: 50,
    theory: [
      {
        type: "text",
        content: "Swing Trading = מחזיקים מניה בין יום אחד לכמה שבועות. בניגוד ל-Day Trading (נכנסים ויוצאים ביום), ב-Swing Trading הסבלנות שלך שווה כסף.",
      },
      {
        type: "list",
        content: "ההבדלים בין Day Trading ל-Swing Trading:",
        items: [
          "זמן החזקה: Day = שעות. Swing = 1 יום עד 4 שבועות",
          "Timeframe ניתוח: Day = 5 דקות / שעה. Swing = יומי / שבועי",
          "מספר עסקאות: Day = 1-5 ביום. Swing = 2-5 בחודש",
          "Stop Loss: Day = קצר (0.5-2%). Swing = רחב (3-8%)",
          "PDT: Day = מוגבל ב-3. Swing = ללא הגבלה",
          "Stress: Day = גבוה. Swing = נמוך יחסית",
        ],
      },
      {
        type: "highlight",
        content: "Swing Trading מתאים לאנשים שאין להם זמן לעקוב אחרי השוק כל יום. מסתכלים פעם ביום אחרי הסגירה, מקבלים החלטות, ומניחים לשוק לעבוד.",
      },
      {
        type: "list",
        content: "Swing Trading — מתי זה עובד הכי טוב:",
        items: [
          "שוק ב-Uptrend ברור (SPY מעל MA200)",
          "מניות בסקטורים חזקים (Sector Rotation)",
          "Earnings Season — לפני ואחרי דוחות",
          "פריצות מבניות מתוך Consolidation ארוכה",
        ],
      },
      {
        type: "tip",
        content: "ניתוח Swing מתחיל בגרף שבועי → יומי → שעתי. תמיד מהגדול לקטן.",
      },
      {
        type: "warning",
        content: "Overnight Gap — הסיכון הכי גדול ב-Swing Trading. מניה יכולה לגאפ 10% בלילה. תמיד Position Size קטן יותר מ-Day Trading.",
      },
    ],
    chartDemo: {
      title: "Swing Trade — גרף יומי",
      description:
        "גרף יומי מראה מגמה עולה ברורה. כל Pullback הוא הזדמנות קנייה. ב-Swing Trading — הסבלנות מחכה לנקודות הנכונות.",
      chartData: generateUptrendData(60),
      annotations: [
        {
          type: "trend-line",
          fromIndex: 5,
          fromPrice: 151,
          toIndex: 55,
          toPrice: 168,
          label: "מגמה עולה — Swing Trade",
        },
        {
          type: "label",
          fromIndex: 15,
          priceLevel: 154,
          label: "Pullback 1 — כניסה",
        },
        {
          type: "label",
          fromIndex: 35,
          priceLevel: 159,
          label: "Pullback 2 — כניסה",
        },
      ],
    },
    exercise: {
      id: "ex-50",
      instructions:
        "גרף יומי עם מגמת עלייה. סמן 2 נקודות כניסה שונות ב-Pullback, ו-Stop Loss מתחת לנמוך של כל Pullback.",
      chartData: generateUptrendData(60),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 15,
          priceLevel: 154,
          tolerance: 2,
          indexTolerance: 6,
        },
        {
          type: "entry",
          candleIndex: 35,
          priceLevel: 159,
          tolerance: 2,
          indexTolerance: 7,
        },
      ],
      hints: [
        "Pullback = ירידה זמנית בתוך מגמת עלייה. כניסה אחרי נר ירוק שמאשר חזרה למעלה.",
      ],
      passingScore: 4,
    },
  },
  {
    id: "les-51",
    stageId: "stage-09",
    number: 51,
    title: "Swing — פריצת התנגדות",
    titleEnglish: "Swing Breakout Strategy",
    estimatedMinutes: 22,
    difficulty: "advanced",
    xpReward: 45,
    order: 51,
    simulatorScenario: "swing-breakout",
    theory: [
      {
        type: "text",
        content: "אסטרטגיית פריצת ה-Swing היא פשוטה: מניה שנסחרת מתחת להתנגדות ישנה לאורך שבועות/חודשים, ואז פורצת — זה Breakout מבני. הוא חזק מאוד.",
      },
      {
        type: "term",
        content: "Structural Breakout — פריצה של רמת התנגדות שהמניה ניגעה בה לפחות 3 פעמים לאורך זמן. ככל שהזמן ארוך יותר — הפריצה חזקה יותר.",
        termEnglish: "Structural Breakout",
      },
      {
        type: "highlight",
        content: "פריצה שבועית > פריצה יומית > פריצה שעתית. כשמניה פורצת רמה שעמדה מול 3 חודשים — זה אירוע גדול.",
      },
      {
        type: "list",
        content: "ביצוע:",
        items: [
          "1. זהה Resistance שחוזר ב-3+ נגיעות על גרף יומי",
          "2. חכה לנר שבועי/יומי שסוגר מעל ה-Resistance עם ווליום גבוה",
          "3. כניסה: בסגירה של יום הפריצה, או בבוקר למחרת",
          "4. Stop Loss: מתחת לרמת ה-Resistance (עכשיו Support)",
          "5. יעד ראשון: גובה ה-Base Pattern × 1 מעל הפריצה",
          "6. Trailing Stop: הזז Stop Loss להגן על רווחים כשהמניה עולה",
        ],
      },
      {
        type: "list",
        content: "מה מחזק Swing Breakout:",
        items: [
          "ווליום גבוה ביום/שבוע הפריצה (לפחות פי 2 מממוצע)",
          "Earnings חיובי לאחרונה",
          "מניה חזקה ביחס לסקטור שלה",
          "Accumulation ניכרת (עלייה בווליום ללא תנועת מחיר גדולה)",
        ],
      },
      {
        type: "warning",
        content: "Retest — לאחר פריצה, מניה לעתים חוזרת לנגוע ברמת הפריצה (שהפכה ל-Support). זה נורמלי ולא אומר שהפריצה נכשלה. דוקא הזדמנות כניסה נוספת.",
      },
    ],
    chartDemo: {
      title: "Swing Breakout — פריצה מבנית",
      description:
        "מניה שנוגעת ב-Resistance 3 פעמים ואז פורצת. שים לב לווליום הגבוה ביום הפריצה ולהמשך העלייה.",
      chartData: generateSwingBreakoutData(),
      annotations: [
        {
          type: "resistance-line",
          priceLevel: 208,
          label: "Resistance שבועי — 3 נגיעות",
        },
        {
          type: "label",
          fromIndex: 10,
          priceLevel: 205,
          label: "נגיעה 1",
        },
        {
          type: "label",
          fromIndex: 20,
          priceLevel: 205,
          label: "נגיעה 2",
        },
        {
          type: "label",
          fromIndex: 32,
          priceLevel: 205,
          label: "נגיעה 3",
        },
        {
          type: "arrow-up",
          fromIndex: 34,
          priceLevel: 208.5,
          label: "פריצה! + ווליום",
        },
      ],
    },
    exercise: {
      id: "ex-51",
      instructions:
        "שלוש נגיעות ב-Resistance. סמן כניסה בפריצה, Stop Loss מתחת ל-Resistance, ו-Take Profit ב-+5% מהפריצה.",
      chartData: generateSwingBreakoutData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 34,
          priceLevel: 209,
          tolerance: 2,
          indexTolerance: 3,
        },
        {
          type: "stop-loss",
          candleIndex: 34,
          priceLevel: 205,
          tolerance: 2,
          indexTolerance: 6,
        },
        {
          type: "take-profit",
          candleIndex: 44,
          priceLevel: 219,
          tolerance: 3,
          indexTolerance: 6,
        },
      ],
      hints: [
        "Resistance ב-Swing = קו שנמשך שבועות. פריצה שלו = כניסה. Stop מתחת לרמה.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-52",
    stageId: "stage-09",
    number: 52,
    title: "Swing — Pullback לממוצע נע",
    titleEnglish: "Swing Pullback to Moving Average",
    estimatedMinutes: 20,
    difficulty: "advanced",
    xpReward: 40,
    order: 52,
    simulatorScenario: "swing-pullback",
    theory: [
      {
        type: "text",
        content: "אחת האסטרטגיות הפשוטות והחזקות ב-Swing Trading: המניה במגמת עלייה, עושה Pullback לממוצע הנע (MA20 או MA50), ואז מקפיצה חזרה. אנחנו נכנסים ב-Pullback.",
      },
      {
        type: "term",
        content: "MA20 — ממוצע נע של 20 ימים. בשוק Bull — מניות חזקות 'קופצות' ממנו שוב ושוב.",
        termEnglish: "MA20 – 20-Day Moving Average",
      },
      {
        type: "highlight",
        content: "המוסדיים (קרנות) קונים ב-Pullback ל-MA50. הם מחכים לנקודה זו. כשתראה נר ירוק גדול ב-MA50 עם ווליום — המוסדיים נכנסים.",
      },
      {
        type: "list",
        content: "שלבי הביצוע:",
        items: [
          "1. בדוק גרף יומי: האם מגמה עולה ברורה? (Higher Highs + Higher Lows)",
          "2. זהה את ה-MA (20 או 50 — תלוי כמה חזקה המגמה)",
          "3. חכה ש-Pullback יגיע ל-MA",
          "4. כניסה: ב-MA — חפש נר Bullish (Hammer, Engulfing, Doji עם פתילה תחתונה)",
          "5. Stop Loss: מתחת ל-Low של ה-Pullback",
          "6. יעד: חזרה ל-High האחרון ומעבר",
        ],
      },
      {
        type: "list",
        content: "MA20 vs MA50:",
        items: [
          "MA20 — Pullback קצר (1-5 ימים). מניות Growth חזקות.",
          "MA50 — Pullback בינוני (1-3 שבועות). מניות בינוניות.",
          "MA200 — Pullback עמוק (2+ חודשים). Long-term investments.",
        ],
      },
      {
        type: "tip",
        content: "שלב MA עם Fibonacci: אם MA50 + 61.8% Fib = אותה רמה — כניסה חזקה מאוד (Double Confluence).",
      },
    ],
    chartDemo: {
      title: "Pullback ל-MA — הזדמנות כניסה",
      description:
        "מגמת עלייה. מניה עשתה Pullback לחזרה ל-MA (קו ממוצע). נר Hammer ב-MA אישר כניסה. ואז חזרה למגמה.",
      chartData: generateSwingPullbackData(),
      annotations: [
        {
          type: "trend-line",
          fromIndex: 5,
          fromPrice: 182,
          toIndex: 35,
          toPrice: 195,
          label: "קו מגמה / MA",
        },
        {
          type: "label",
          fromIndex: 22,
          priceLevel: 184,
          label: "Pullback ל-MA",
        },
        {
          type: "arrow-up",
          fromIndex: 28,
          priceLevel: 185,
          label: "Hammer + כניסה",
        },
      ],
    },
    exercise: {
      id: "ex-52",
      instructions:
        "מגמת Swing עולה. המניה עשתה Pullback. סמן כניסה ב-Pullback (ב-MA), Stop Loss מתחת ל-Low של הפולבק, ו-Take Profit בחזרה ל-High.",
      chartData: generateSwingPullbackData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 28,
          priceLevel: 185,
          tolerance: 2,
          indexTolerance: 5,
        },
        {
          type: "stop-loss",
          candleIndex: 28,
          priceLevel: 181,
          tolerance: 2,
          indexTolerance: 8,
        },
        {
          type: "take-profit",
          candleIndex: 40,
          priceLevel: 196,
          tolerance: 3,
          indexTolerance: 6,
        },
      ],
      hints: [
        "Pullback ל-MA = ירידה זמנית. חפש נר ירוק שמאשר חזרה. Stop מתחת ל-Low.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-53",
    stageId: "stage-09",
    number: 53,
    title: "Swing — גאפ שבועי עם קטליסט",
    titleEnglish: "Weekly Gap with Catalyst",
    estimatedMinutes: 22,
    difficulty: "professional",
    xpReward: 50,
    order: 53,
    theory: [
      {
        type: "text",
        content: "Earnings Gap — מניה שדוחה רווחים טובים פותחת עם גאפ עצום ב-Swing. זהו אירוע גדול — ומי שנכנס מוקדם מספיק, יוצא עם 20-50% בימים.",
      },
      {
        type: "highlight",
        content: "Earnings Surprise — מניה עם Earnings Beat בדרך כלל ממשיכה לעלות 3-10 ימים אחרי הדוח. זו אחת ה-Setups הכי מניבות ב-Swing Trading.",
      },
      {
        type: "list",
        content: "2 גישות ל-Earnings Swing:",
        items: [
          "Before Earnings: קנייה ימים לפני הדוח על ציפיות חיוביות (סיכון: אם הדוח מאכזב — גאפ למטה)",
          "After Earnings: קנייה אחרי גאפ חיובי (בטוח יותר, רווח קטן יותר). כניסה ב-Retest של גאפ.",
        ],
      },
      {
        type: "list",
        content: "כיצד לסחור Earnings Gap Swing:",
        items: [
          "1. סרוק Earnings Calendar — חפש חברות עם ציפיות גבוהות",
          "2. אחרי גאפ חיובי: חכה 2-3 ימים לראות consolidation",
          "3. כניסה: פריצת ה-Consolidation Range שאחרי הגאפ",
          "4. Stop Loss: מתחת ל-Gap Fill Level",
          "5. יעד: 2-3× גובה ה-Consolidation",
        ],
      },
      {
        type: "tip",
        content: "Earnings Calendars: Earnings Whispers, StockAnalysis Earnings, Yahoo Finance Earnings.",
      },
      {
        type: "warning",
        content: "אל תתאהב בסיפור. אם המניה לא זזה 3 ימים אחרי Earnings — צא. שוק לא מתרגש ממה שאתה מתרגש ממנו.",
      },
    ],
    chartDemo: {
      title: "Earnings Gap — Swing Setup",
      description:
        "מניה גאפה חזק אחרי דוח טוב. כניסה ב-Retest של ה-Gap Level אחרי 2-3 ימים.",
      chartData: generateWeeklyGapData(),
      annotations: [
        {
          type: "label",
          fromIndex: 9,
          priceLevel: 132,
          label: "Earnings Gap!",
        },
        {
          type: "support-line",
          priceLevel: 130,
          label: "Gap Level — Support חדש",
        },
        {
          type: "label",
          fromIndex: 20,
          priceLevel: 130.5,
          label: "Retest — כניסה",
        },
        {
          type: "arrow-up",
          fromIndex: 22,
          priceLevel: 131,
          label: "Swing Entry",
        },
      ],
    },
    exercise: {
      id: "ex-53",
      instructions:
        "מניה גאפה עם Earnings. סמן כניסה ב-Retest של Gap Level, Stop Loss מתחת ל-Gap, ו-Take Profit ב-+8% מהכניסה.",
      chartData: generateWeeklyGapData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 20,
          priceLevel: 131,
          tolerance: 2,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 20,
          priceLevel: 127,
          tolerance: 2,
          indexTolerance: 7,
        },
        {
          type: "take-profit",
          candleIndex: 32,
          priceLevel: 141,
          tolerance: 3,
          indexTolerance: 6,
        },
      ],
      hints: [
        "Gap Level = רמת הגאפ. אחרי הגאפ חכה ל-Retest — שם הכניסה.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-54",
    stageId: "stage-09",
    number: 54,
    title: "Swing — Breakout Retest",
    titleEnglish: "Breakout Retest Entry",
    estimatedMinutes: 20,
    difficulty: "professional",
    xpReward: 45,
    order: 54,
    theory: [
      {
        type: "text",
        content: "Retest — אחד ה-Setups הכי נקיים ב-Swing Trading. מניה פורצת Resistance, עולה, ואז חוזרת לנגוע ב-Resistance שהפך ל-Support. שם נכנסים.",
      },
      {
        type: "highlight",
        content: "למה Retest עובד? כשמניה פורצת, אנשים שפחדו לקנות בפריצה אומרים 'אם תחזור — אקנה'. כשהמניה חוזרת — הם קונים. זה יוצר Support חדש.",
      },
      {
        type: "list",
        content: "ביצוע Retest Entry:",
        items: [
          "1. מניה פורצת Resistance ומתרחקת 3-5%+",
          "2. חכה — המניה תחזור לנגוע ב-Breakout Level",
          "3. כניסה: ב-Breakout Level שהפך ל-Support, עם נר אישור ירוק",
          "4. Stop Loss: מתחת ל-Breakout Level ב-0.5%",
          "5. יעד: חזרה ל-High של הפריצה ומעבר",
        ],
      },
      {
        type: "list",
        content: "הבדל: Retest vs Breakdown:",
        items: [
          "Retest — מניה חוזרת ל-Level אבל לא שוברת אותו (סגורה מעלה)",
          "Breakdown — מניה חוזרת ל-Level ושוברת אותו למטה (סגורה מתחתיו)",
          "אם Breakdown: צא מהפוזיציה — הפריצה נכשלה",
        ],
      },
      {
        type: "tip",
        content: "עוצמת ה-Retest: נר Hammer על ה-Breakout Level = קנייה חזקה. Spinning Top (גוף קטן) = קנייה בינונית. נר אדום שוגע = לא נכנסים.",
      },
      {
        type: "warning",
        content: "ה-Retest לא תמיד קורה. לפעמים מניה פורצת וממשיכה ישר. אם לא קנית בפריצה ולא קיבלת Retest — תמשיך לרשימה הבאה.",
      },
    ],
    chartDemo: {
      title: "Breakout ואז Retest",
      description:
        "פריצה, עלייה, וחזרה ל-Breakout Level (Retest). שים לב לנר הירוק ב-Retest — אישור לכניסה.",
      chartData: generateBreakoutRetestData(),
      annotations: [
        {
          type: "support-line",
          priceLevel: 257,
          label: "Breakout Level → הפך ל-Support",
        },
        {
          type: "arrow-up",
          fromIndex: 10,
          priceLevel: 258,
          label: "פריצה!",
        },
        {
          type: "label",
          fromIndex: 22,
          priceLevel: 257.5,
          label: "Retest — חוזר ל-Level",
        },
        {
          type: "arrow-up",
          fromIndex: 25,
          priceLevel: 258,
          label: "כניסה ב-Retest!",
        },
      ],
    },
    exercise: {
      id: "ex-54",
      instructions:
        "מניה פרצה, עלתה, וחזרה ל-Retest. סמן כניסה ב-Retest (נגיעה ב-Support), Stop Loss מתחת ל-Support, ו-Take Profit +5%.",
      chartData: generateBreakoutRetestData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 25,
          priceLevel: 258,
          tolerance: 2,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 25,
          priceLevel: 254,
          tolerance: 2,
          indexTolerance: 6,
        },
        {
          type: "take-profit",
          candleIndex: 36,
          priceLevel: 271,
          tolerance: 3,
          indexTolerance: 6,
        },
      ],
      hints: [
        "Retest = חזרה ל-Breakout Level. חפש נר ירוק שמאשר. Stop מתחת לרמה.",
      ],
      passingScore: 6,
    },
  },
  {
    id: "les-55",
    stageId: "stage-09",
    number: 55,
    title: "ניהול עסקת Swing",
    titleEnglish: "Swing Trade Management",
    estimatedMinutes: 20,
    difficulty: "professional",
    xpReward: 50,
    order: 55,
    theory: [
      {
        type: "text",
        content: "כניסה לעסקת Swing היא רק 30% מהעבודה. ניהול העסקה לאחר הכניסה — 70%. איך אתה מנהל את הפוזיציה קובע אם תרוויח או תפסיד.",
      },
      {
        type: "list",
        content: "עקרונות ניהול Swing:",
        items: [
          "Trailing Stop: הזז Stop Loss למעלה כשהמניה עולה. לעולם אל תוריד Stop Loss.",
          "Partial Exits: מכור 50% ב-Target הראשון, שמור 50% לריצה ארוכה",
          "Add to Winners: כשמניה פורצת שוב — אפשר להוסיף לפוזיציה (Not to Losers!)",
          "Hold time: אם המניה לא זזה 5 ימים — שאל 'למה אני עדיין בפנים?'",
        ],
      },
      {
        type: "highlight",
        content: "כלל: אף פעם אל תוסיף לפוזיציה מפסידה. אם קנית ב-$100 ועכשיו ב-$90 — אל תקנה עוד כדי 'להוריד ממוצע'. יציאה וחיפוש Setup חדש.",
      },
      {
        type: "list",
        content: "Trailing Stop שיטות:",
        items: [
          "MA20 Trailing: Stop מתחת ל-MA20. כשמניה עולה — ה-MA20 עולה איתה.",
          "ATR Trailing: Stop = מחיר נוכחי - 2×ATR. מסתגל לתנודתיות.",
          "Higher Low Trailing: Stop מתחת לכל Low חדש שנוצר.",
        ],
      },
      {
        type: "list",
        content: "מתי לצאת מ-Swing:",
        items: [
          "יעד הרווח הושג",
          "Stop Loss הופעל",
          "קטליסט שלילי (Earnings רע, חדשות רעות)",
          "המניה שוברת MA50 מטה",
          "5-10 ימים חלפו ו-0% תנועה",
        ],
      },
      {
        type: "tip",
        content: "יומן Swing: לאחר כל עסקה — כתוב: מדוע נכנסת? מדוע יצאת? מה למדת? זה המאמן הכי טוב שיש.",
      },
    ],
    chartDemo: {
      title: "Swing Trade — כניסה, ניהול, יציאה",
      description:
        "עסקת Swing שלמה: כניסה ב-Breakout, Trailing Stop עולה עם המגמה, יציאה חלקית ב-Take Profit ראשון.",
      chartData: generateMultiTimeframeData(),
      annotations: [
        {
          type: "arrow-up",
          fromIndex: 15,
          priceLevel: 160,
          label: "כניסה ב-Breakout",
        },
        {
          type: "support-line",
          priceLevel: 158,
          label: "Trailing Stop ← מוזז למעלה",
        },
        {
          type: "label",
          fromIndex: 35,
          priceLevel: 166,
          label: "Take Profit חלקי 50%",
        },
        {
          type: "support-line",
          priceLevel: 163,
          label: "Trailing Stop — חדש",
        },
      ],
    },
    exercise: {
      id: "ex-55",
      instructions:
        "עסקת Swing פתוחה. סמן את ה-Trailing Stop הנוכחי (מתחת ל-Low האחרון), ואת Take Profit החלקי (50% ב-+5%).",
      chartData: generateMultiTimeframeData(),
      expectedMarks: [
        {
          type: "stop-loss",
          candleIndex: 30,
          priceLevel: 162,
          tolerance: 3,
          indexTolerance: 8,
        },
        {
          type: "take-profit",
          candleIndex: 35,
          priceLevel: 166,
          tolerance: 3,
          indexTolerance: 6,
        },
      ],
      hints: [
        "Trailing Stop = מתחת ל-Low האחרון הקרוב. Take Profit = 5% מעל הכניסה שלך.",
      ],
      passingScore: 4,
    },
  },
];
