import {
  generateSupportBounceData,
  generateUptrendData,
  generateBasicCandleData,
  generateMultiTimeframeData,
  generateGapUpPattern,
  generateVolumeSurgeData,
} from "@/lib/chart-data-gen";
import { Lesson } from "@/types/curriculum";

export const stage07Lessons: Lesson[] = [
  {
    id: "les-38",
    stageId: "stage-07",
    number: 38,
    order: 38,
    title: "הכנה לפני הפתיחה",
    titleEnglish: "Pre-Market Preparation",
    estimatedMinutes: 20,
    difficulty: "advanced",
    xpReward: 40,
    theory: [
      {
        type: "text",
        content: "סוחר מקצועי מתחיל את יום המסחר לפחות שעה לפני הפתיחה. ב-9:30 כשהבורסה נפתחת — הוא כבר יודע בדיוק אילו מניות הוא עוקב, מדוע, ואיפה הוא נכנס ויוצא.",
      },
      {
        type: "list",
        content: "סדר ההכנה היומי — הכל לפני 9:30:",
        items: [
          "1. בדוק את SPY/QQQ — האם השוק פותח חיובי או שלילי",
          "2. גאפ סקאנר — מניות שגאפו +5% או יותר עם חדשות",
          "3. קרא את החדשות: Earnings, FDA approvals, M&A, PR releases",
          "4. סמן רמות מפתח: Pre-market High, Pre-market Low, תמיכה והתנגדות יומית",
          "5. הכן רשימת Watch List — מקסימום 3-5 מניות לאותו יום",
        ],
      },
      {
        type: "term",
        content: "קטליסט — חדשות ספציפיות שגורמות לתנועה חזקה במניה. ללא קטליסט, מניה לרוב לא תעשה 10%+ ביום.",
        termEnglish: "Catalyst",
      },
      {
        type: "highlight",
        content: "סוגי קטליסטים חזקים: Earnings Beat (+רווחים מעל צפי), FDA Approval (תרופות), Merger/Acquisition (מיזוג), Short Squeeze (מכסת שורטים), PR/News Release (הודעות חשובות).",
      },
      {
        type: "tip",
        content: "אתרים לחדשות Pre-market: Benzinga (benzinga.com), Finviz News, StockAnalysis.com. לגאפים: Trade-Ideas, Finviz Screener.",
      },
      {
        type: "warning",
        content: "מניה שזזה 15%+ בפרה-מארקט ללא קטליסט ברור — סכנה! עלולה לרדת חזק בפתיחה. תמיד חפש את ה'למה'.",
      },
    ],
    chartDemo: {
      title: "מניה עם קטליסט — גאפ בפתיחה",
      description:
        "המניה פתחה עם גאפ גדול בגלל דוח רווחים. שים לב לווליום הגבוה בפתיחה — זה מאשר שיש עניין אמיתי.",
      chartData: generateGapUpPattern(),
      annotations: [
        {
          type: "label",
          fromIndex: 10,
          priceLevel: 106,
          label: "← גאפ בפתיחה (קטליסט)",
        },
        {
          type: "label",
          fromIndex: 15,
          priceLevel: 108,
          label: "ווליום גבוה — מוסדיים נכנסים",
        },
        {
          type: "arrow-up",
          fromIndex: 18,
          priceLevel: 107,
          label: "כניסה אחרי אישור",
        },
      ],
    },
    exercise: {
      id: "ex-38",
      instructions:
        "זוהי מניה שגאפה עם קטליסט. סמן נקודת כניסה אחרי שהמחיר התייצב ראשונה ממש אחרי הפתיחה, ו-Stop Loss מתחת לנמוך הראשון.",
      chartData: generateGapUpPattern(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 13,
          priceLevel: 106,
          tolerance: 2,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 13,
          priceLevel: 103,
          tolerance: 2,
          indexTolerance: 6,
        },
      ],
      hints: [
        "חכה 2-3 נרות אחרי הפתיחה — אל תקנה מיד. חפש את ה-Pullback הראשון אחרי הגאפ ואז כנס.",
      ],
      passingScore: 5,
    },
  },
  {
    id: "les-39",
    stageId: "stage-07",
    number: 39,
    order: 39,
    title: "סקאנר — מציאת מניות לסחור",
    titleEnglish: "Stock Scanner",
    estimatedMinutes: 18,
    difficulty: "advanced",
    xpReward: 35,
    theory: [
      {
        type: "text",
        content: "הסקאנר הוא הכלי שמוצא לך את המניות שכדאי לסחור בהן היום. בלי סקאנר — אתה 'טובע' ב-8,000 מניות ולא יודע מאיפה להתחיל.",
      },
      {
        type: "list",
        content: "פרמטרים חובה בסקאנר של Day Trader:",
        items: [
          "ווליום: לפחות 500,000 מניות ביום (עדיף מיליון+)",
          "שינוי מחיר: +5% ומעלה ממחיר הסגירה של אתמול",
          "מחיר: $1 עד $100 (מניות 'זזות' טוב בטווח הזה)",
          "Float: עד 20 מיליון מניות — Float נמוך = תנועות גדולות יותר",
          "קטליסט: יש חדשות ספציפיות (Earnings, News, FDA)",
        ],
      },
      {
        type: "term",
        content: "Float — מספר המניות החופשיות לסחר (לא מוחזקות על ידי מנהלים ומוסדות). Float נמוך = כשיש ביקוש, המחיר עולה מהר יותר.",
        termEnglish: "Float / Float Shares",
      },
      {
        type: "highlight",
        content: "כלל הזהב: מניה עם Float נמוך (מתחת ל-20M) + קטליסט חזק + ווליום גבוה = פוטנציאל לתנועה גדולה. זה השילוב שמניות עולות 50%+ ביום.",
      },
      {
        type: "tip",
        content: "סקאנרים מומלצים: Finviz (finviz.com) — חינמי. Trade-Ideas — מקצועי (בתשלום). ThinkorSwim המובנה — בחינם לחשבונות TD Ameritrade.",
      },
      {
        type: "warning",
        content: "אל תסחר מניות עם ווליום נמוך מ-300,000 ביום — הפער בין מחיר קנייה למכירה גדול מדי (Wide Spread) ותפסיד כסף על הכניסה והיציאה עצמן.",
      },
    ],
    chartDemo: {
      title: "מניה עם ווליום גבוה + קטליסט",
      description:
        "שים לב לווליום הגבוה מאוד ביחס לממוצע. כשהווליום קופץ פי 3 מהרגיל עם תנועת מחיר — זה סימן לקטליסט אמיתי.",
      chartData: generateVolumeSurgeData(),
      annotations: [
        {
          type: "label",
          fromIndex: 12,
          priceLevel: 28,
          label: "ווליום רגיל",
        },
        {
          type: "label",
          fromIndex: 16,
          priceLevel: 32,
          label: "ווליום × 5 — קטליסט!",
        },
        {
          type: "arrow-up",
          fromIndex: 14,
          priceLevel: 25,
          label: "כניסה בפריצה",
        },
      ],
    },
    exercise: {
      id: "ex-39",
      instructions:
        "הווליום קפץ חזק ב-2/3 מהגרף. סמן כניסה בנר הראשון של הווליום הגבוה, ו-Take Profit ב-10% מעל הכניסה.",
      chartData: generateVolumeSurgeData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 13,
          priceLevel: 25,
          tolerance: 3,
          indexTolerance: 4,
        },
        {
          type: "take-profit",
          candleIndex: 18,
          priceLevel: 27.5,
          tolerance: 2,
          indexTolerance: 5,
        },
      ],
      hints: [
        "פוקוס על הווליום — כשהעמודות בתחתית פתאום גדולות פי 3-5, זה סימן לכניסה.",
      ],
      passingScore: 4,
    },
  },
  {
    id: "les-40",
    stageId: "stage-07",
    number: 40,
    order: 40,
    title: "Float ו-Short Interest",
    titleEnglish: "Float & Short Interest",
    estimatedMinutes: 16,
    difficulty: "advanced",
    xpReward: 35,
    theory: [
      {
        type: "text",
        content: "שני מושגים שמסבירים למה מניות קטנות עושות תנועות מטורפות של 100%+ ביום: Float נמוך ו-Short Interest גבוה.",
      },
      {
        type: "term",
        content: "Float — מספר המניות זמינות לסחר. Float 5M = רק 5 מיליון מניות. כש-1 מיליון מניות נקנות ביום — זה 20% מה-Float! לכן המחיר מזנק.",
        termEnglish: "Float",
      },
      {
        type: "term",
        content: "Short Interest — אחוז המניות שמוחזקות בשורט. אם 30% מה-Float בשורט, ומחיר המניה עולה, השורטיסטים חייבים לקנות (לכסות) — מה שמאיץ את העלייה.",
        termEnglish: "Short Interest / Short Squeeze",
      },
      {
        type: "highlight",
        content: "Short Squeeze — מצב שבו מניה עולה כל כך מהר שהשורטיסטים בפאניקה קונים בחזרה כדי לצמצם הפסדים. זה גורם לעלייה עוד יותר מהירה. GME ב-2021 — דוגמה קלאסית.",
      },
      {
        type: "list",
        content: "מה לחפש בסקאנר:",
        items: [
          "Float מתחת ל-10M — Low Float stock",
          "Short Interest מעל 20% מה-Float",
          "קטליסט חדש (Earnings, News)",
          "ווליום גבוה ביחס לנורמה (לפחות פי 3)",
        ],
      },
      {
        type: "warning",
        content: "מניות Low Float מסוכנות! הן עולות מהר — ויורדות מהר אף יותר. תמיד stop loss הדוק ויציאה מהירה.",
      },
    ],
    chartDemo: {
      title: "Short Squeeze בפעולה",
      description:
        "מניה Low Float עם Short Interest גבוה קיבלה קטליסט. שים לב לעלייה הפרבולית — ווליום עצום + תנועה מהירה.",
      chartData: generateGapUpPattern(),
      annotations: [
        {
          type: "label",
          fromIndex: 3,
          priceLevel: 106,
          label: "קטליסט — Short Squeeze מתחיל",
        },
        {
          type: "arrow-up",
          fromIndex: 5,
          priceLevel: 105,
          label: "Short sellers קונים בפאניקה",
        },
        {
          type: "label",
          fromIndex: 18,
          priceLevel: 112,
          label: "ווליום + תנועה מהירה",
        },
      ],
    },
    exercise: {
      id: "ex-40",
      instructions:
        "זוהי מניה שעוברת Short Squeeze. סמן כניסה מוקדם בגאפ, ו-Stop Loss קצר מתחת לנמוך של נר הכניסה.",
      chartData: generateGapUpPattern(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 12,
          priceLevel: 106,
          tolerance: 2,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 12,
          priceLevel: 103.5,
          tolerance: 2,
          indexTolerance: 6,
        },
      ],
      hints: [
        "ב-Short Squeeze נכנסים מוקדם — כשמתחילה הפריצה. Stop Loss קצר כי תנועה מהירה.",
      ],
      passingScore: 4,
    },
  },
  {
    id: "les-41",
    stageId: "stage-07",
    number: 41,
    order: 41,
    title: "הבנת השוק הכולל — SPY ו-QQQ",
    titleEnglish: "Market Context — SPY & QQQ",
    estimatedMinutes: 16,
    difficulty: "advanced",
    xpReward: 35,
    theory: [
      {
        type: "text",
        content: 'לפני שאתה קונה כל מניה, תסתכל ב-SPY. SPY הוא ה-ETF שעוקב אחרי S&P 500 — 500 המניות הגדולות בארה"ב. אם SPY יורד חזק — 80% מהמניות יורדות איתו.',
      },
      {
        type: "term",
        content: "SPY — ETF שעוקב אחרי S&P 500. הברומטר הכי חשוב לשוק האמריקאי.",
        termEnglish: "SPY (S&P 500 ETF)",
      },
      {
        type: "term",
        content: "QQQ — ETF שעוקב אחרי Nasdaq 100. מייצג חברות טכנולוגיה. אם QQQ חלש — נזהרים ממניות טכנולוגיה.",
        termEnglish: "QQQ (Nasdaq ETF)",
      },
      {
        type: "list",
        content: "כלל המגמה הכללית:",
        items: [
          "SPY עולה + מניה שלך עולה = כיוון הרוח עמך — עסקה חזקה יותר",
          "SPY יורד + מניה עולה = מניה חזקה יחסית לשוק — עדיין טובה אבל זהירות",
          "SPY יורד חזק = לא נכנסים ל-Long, מחכים להתייצבות",
          "SPY ב-Range צר = יום שקט — מצמצמים ציפיות",
        ],
      },
      {
        type: "highlight",
        content: 'Sector Rotation — כסף עובר בין סקטורים. כשמחירי נפט עולים — חברות אנרגיה עולות. כשריביות יורדות — נדל"ן ופיננסים עולים. זהה מאיזה סקטור \'זורם הכסף\' היום.',
      },
      {
        type: "tip",
        content: "ב-TradingView: פתח SPY בחלון נפרד ובגרף אחר את המניה שאתה רוצה לסחור. עקוב על שניהם בו-זמנית.",
      },
    ],
    chartDemo: {
      title: "שוק עולה — SPY חיובי",
      description:
        "גרף מייצג יום שבו SPY עולה. שים לב למגמה הכללית כלפי מעלה עם נפילות קטנות שמהוות הזדמנויות קנייה.",
      chartData: generateUptrendData(40),
      annotations: [
        {
          type: "trend-line",
          fromIndex: 3,
          fromPrice: 151,
          toIndex: 37,
          toPrice: 162,
          label: "SPY — מגמה עולה",
        },
        {
          type: "label",
          fromIndex: 12,
          priceLevel: 154,
          label: "Pullback — הזדמנות קנייה",
        },
        {
          type: "arrow-up",
          fromIndex: 14,
          priceLevel: 153,
          label: "נכנסים עם המגמה",
        },
      ],
    },
    exercise: {
      id: "ex-41",
      instructions:
        "SPY במגמת עלייה (גרף זה). סמן נקודת כניסה ב-Pullback הראשון (ירידה קטנה במגמה) ו-Stop Loss קצר מתחת ל-Low האחרון.",
      chartData: generateUptrendData(40),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 15,
          priceLevel: 154,
          tolerance: 2,
          indexTolerance: 5,
        },
        {
          type: "stop-loss",
          candleIndex: 15,
          priceLevel: 150,
          tolerance: 2,
          indexTolerance: 8,
        },
      ],
      hints: [
        "חפש ירידה קטנה במגמה עולה — זה Pullback. שם נכנסים. Stop Loss מתחת לנמוך האחרון.",
      ],
      passingScore: 5,
    },
  },
  {
    id: "les-42",
    stageId: "stage-07",
    number: 42,
    order: 42,
    title: "סוגי פקודות מסחר",
    titleEnglish: "Order Types",
    estimatedMinutes: 20,
    difficulty: "advanced",
    xpReward: 40,
    theory: [
      {
        type: "text",
        content: "הדרך שבה אתה נכנס ויוצא מעסקה חשובה לא פחות מהזיהוי של ההזדמנות. פקודה לא נכונה = מחיר לא נכון = הפסד.",
      },
      {
        type: "term",
        content: "Market Order — פקודה לקנות/מכור מיידית במחיר הנוכחי. הבעיה: בשוק מהיר תקבל מחיר גרוע (Slippage).",
        termEnglish: "Market Order",
      },
      {
        type: "term",
        content: "Limit Order — פקודה לקנות/מכור רק במחיר מסוים או טוב יותר. לא תתבצע אם המחיר לא מגיע אליך. זה הסוג המומלץ ל-Day Trading.",
        termEnglish: "Limit Order",
      },
      {
        type: "term",
        content: "Stop-Limit Order — פקודה שמתעוררת כש-Stop Price מוגע, ואז מבצעת Limit Order. משמשת לסטופ לוס מדויק.",
        termEnglish: "Stop-Limit Order",
      },
      {
        type: "list",
        content: "מתי להשתמש בכל פקודה:",
        items: [
          "Market Order: רק לסגירת פוזיציה דחופה (מחיר זזה בנגד, צריך לצאת מהר)",
          "Limit Order: לכניסות מתוכננות ולסטופ לוס מדויק (רוב הזמן)",
          "Stop-Limit: לסטופ לוס אוטומטי שלא יגרום Slippage",
          "OCO (One Cancels Other): פקודה כפולה — Take Profit + Stop Loss — אחת מתבצעת, מבטלת השנייה",
        ],
      },
      {
        type: "highlight",
        content: "Slippage — ההפרש בין מחיר שציפית לקבל למחיר שקיבלת בפועל. ב-Market Order על מניה תנודתית יכול להגיע ל-$0.50+ לכל מניה. עם 1000 מניות = $500 אבדו רק מהכניסה!",
      },
      {
        type: "warning",
        content: "NEVER use Market Order for entry in volatile small-cap stocks. Always use Limit Orders.",
      },
    ],
    chartDemo: {
      title: "Limit Order vs Market Order",
      description:
        "שים לב: כניסה ב-Limit Order ב-$103 (מחיר מתוכנן) לעומת Market Order ב-$103.50 (מחיר שוק). הפרש של $0.50 = $50 על 100 מניות.",
      chartData: generateBasicCandleData(30),
      annotations: [
        {
          type: "support-line",
          priceLevel: 103,
          label: "Limit Order — מחיר מתוכנן",
        },
        {
          type: "label",
          fromIndex: 15,
          priceLevel: 104,
          label: "Market Order — מחיר שוק (גבוה יותר)",
        },
        {
          type: "arrow-up",
          fromIndex: 12,
          priceLevel: 103,
          label: "הכניסה הטובה",
        },
      ],
    },
    exercise: {
      id: "ex-42",
      instructions:
        "סמן נקודת כניסה (Entry) עם Limit Order ב-Support, ו-Stop Loss מתחת ל-Support.",
      chartData: generateSupportBounceData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 15,
          priceLevel: 148.5,
          tolerance: 1.5,
          indexTolerance: 4,
        },
        {
          type: "stop-loss",
          candleIndex: 15,
          priceLevel: 146.5,
          tolerance: 1.5,
          indexTolerance: 8,
        },
      ],
      hints: [
        "Limit Order = מחכים שהמחיר יגיע אליך. שים את הכניסה בדיוק על ה-Support ולא קצת מעליו.",
      ],
      passingScore: 5,
    },
  },
  {
    id: "les-43",
    stageId: "stage-07",
    number: 43,
    order: 43,
    title: "חוק PDT — Pattern Day Trader",
    titleEnglish: "PDT Rule",
    estimatedMinutes: 14,
    difficulty: "professional",
    xpReward: 30,
    theory: [
      {
        type: "text",
        content: "אם אתה סוחר מניות אמריקאיות — חוק ה-PDT הוא אחד הדברים הכי חשובים שצריך להבין לפני שמתחילים.",
      },
      {
        type: "term",
        content: "PDT — Pattern Day Trader. כל מי שמבצע 4 Day Trades (קנייה ומכירה ביום) או יותר ב-5 ימי מסחר, בחשבון מתחת ל-$25,000.",
        termEnglish: "PDT – Pattern Day Trader",
      },
      {
        type: "highlight",
        content: "הכלל: אם לחשבון שלך פחות מ-$25,000, אתה מוגבל ל-3 Day Trades ב-5 ימי מסחר רצופים. עברת את הגבול — הברוקר חוסם אותך ל-90 יום!",
      },
      {
        type: "list",
        content: "איך לעבוד עם הגבלת PDT:",
        items: [
          "שמור את 3 ה-Day Trades לעסקאות הכי חזקות שלך",
          "בחר עסקאות בעלות יחס סיכון-סיכוי של 1:3 לפחות",
          "שקול לסחור דרך ברוקר זר (Interactive Brokers, CMEG) שאין להם PDT",
          "חשבונות מעל $25,000 פטורים מחוק PDT לחלוטין",
        ],
      },
      {
        type: "tip",
        content: "ברוקרים ידועים ב-Day Trading: Webull (PDT אבל ממשק טוב), Interactive Brokers (גמיש), TD Ameritrade (ThinkorSwim מצוין). ישראלים — בדוק CMEG ו-TradeZero שמציעים עקיפה חוקית של PDT.",
      },
      {
        type: "warning",
        content: "אל תגיע לגבול ה-PDT בסוף חודש ואז תיקח Trade מיואש. תכנן את מספר העסקאות בתחילת השבוע.",
      },
    ],
    chartDemo: {
      title: "תכנון עסקאות בשבוע",
      description:
        "הגרף מייצג שבוע מסחר. עם 3 Day Trades בלבד — צריך לבחור בחוכמה. עסקה 1 ב-Breakout, עסקה 2 ב-Support, עסקה 3 ב-VWAP.",
      chartData: generateMultiTimeframeData(),
      annotations: [
        {
          type: "arrow-up",
          fromIndex: 10,
          priceLevel: 158,
          label: "Day Trade 1 — Breakout",
        },
        {
          type: "arrow-up",
          fromIndex: 25,
          priceLevel: 160,
          label: "Day Trade 2 — Support Bounce",
        },
        {
          type: "arrow-up",
          fromIndex: 45,
          priceLevel: 163,
          label: "Day Trade 3 — VWAP",
        },
      ],
    },
    exercise: {
      id: "ex-43",
      instructions:
        "יש לך 2 Day Trades שנותרו השבוע. בחר רק 2 כניסות מתוך 3 הזדמנויות — סמן Entry ו-Stop Loss לשתי העסקאות החזקות ביותר.",
      chartData: generateMultiTimeframeData(),
      expectedMarks: [
        {
          type: "entry",
          candleIndex: 10,
          priceLevel: 158,
          tolerance: 2,
          indexTolerance: 5,
        },
        {
          type: "entry",
          candleIndex: 45,
          priceLevel: 163,
          tolerance: 2,
          indexTolerance: 6,
        },
      ],
      hints: [
        "בחר רק 2 עסקאות. התמקד בפריצה ובקפיצה מה-VWAP — הן בעלות יחס סיכוי-סיכון טוב יותר.",
      ],
      passingScore: 4,
    },
  },
];
