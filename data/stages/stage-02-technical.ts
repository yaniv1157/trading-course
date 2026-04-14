import type { Lesson } from "@/types/curriculum";
import {
  generateUptrendData,
  generateDowntrendData,
  generateSidewaysData,
  generateBasicCandleData,
  generateVWAPBounceData,
  generateSupportBounceData,
  generateFibonacciRetracementData,
  generateATRData,
} from "@/lib/chart-data-gen";

export const stage02Lessons: Lesson[] = [
  {
    id: "les-06",
    stageId: "stage-02",
    number: 6,
    title: "ממוצעים נעים",
    titleEnglish: "Moving Averages",
    estimatedMinutes: 14,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין שאתה רוצה לדעת מה הציון הממוצע שלך במתמטיקה. אתה לוקח את כל הציונים האחרונים, מחבר אותם, ומחלק במספר המבחנים. ממוצע נע עושה בדיוק את אותו הדבר — אבל עם מחירים של מניה. הוא לוקח את מחירי הסגירה של X הנרות האחרונים, מחבר אותם, ומחלק ב-X. כל פעם שנר חדש נוצר, הממוצע מתעדכן — הוא 'נע' קדימה.",
      },
      {
        type: "term",
        content:
          "SMA — ממוצע נע פשוט. לוקח את ממוצע מחירי הסגירה של X נרות אחרונים. כל הנרות מקבלים משקל שווה — הנר מלפני 20 דקות שווה בדיוק כמו הנר של עכשיו.",
        termEnglish: "SMA – Simple Moving Average",
      },
      {
        type: "term",
        content:
          "EMA — ממוצע נע מעריכי. גם הוא מחשב ממוצע, אבל נותן משקל גדול יותר לנרות האחרונים. כמו מורה שנותן יותר חשיבות למבחנים האחרונים שלך — כי הם מייצגים את הרמה שלך היום.",
        termEnglish: "EMA – Exponential Moving Average",
      },
      {
        type: "list",
        content: "ממוצעים נפוצים שכל סוחר חייב להכיר:",
        items: [
          "EMA 9 — ממוצע מהיר, עוקב צמוד אחרי המחיר. טוב לכניסות מהירות",
          "SMA 20 / EMA 20 — ממוצע בינוני. הכי פופולרי ל-Day Trading",
          "SMA 50 — ממוצע איטי. מראה את המגמה הכללית",
          "SMA 200 — ממוצע ארוך טווח. כשהמחיר מעליו, המגמה חיובית",
        ],
      },
      {
        type: "term",
        content:
          "Crossover — הצלבה. כשממוצע מהיר (כמו EMA 9) חוצה ממוצע איטי (כמו SMA 20) כלפי מעלה — זה סימן קנייה. כשהוא חוצה כלפי מטה — סימן מכירה. זה כמו כשרכב מהיר עוקף רכב איטי — הכיוון השתנה.",
        termEnglish: "Crossover",
      },
      {
        type: "highlight",
        content:
          "ממוצעים נעים לא חוזים את העתיד — הם מסננים רעש ומראים את הכיוון. כשהמחיר מעל הממוצע, המגמה עולה. כשמתחת — המגמה יורדת. זה הכלי הראשון שכל סוחר שם על הגרף.",
      },
      {
        type: "warning",
        content:
          "בשוק צידי (Sideways) ממוצעים נעים נותנים הרבה איתותי שווא. הם עובדים הכי טוב כשיש מגמה ברורה. אם הממוצעים שטוחים ומתפתלים — אל תסחור על פיהם.",
      },
      {
        type: "tip",
        content:
          "שים על הגרף EMA 9 (כחול) ו-SMA 20 (כתום). כשה-EMA 9 חוצה את ה-SMA 20 כלפי מעלה והנר ירוק — זה איתות כניסה טוב. ב-TradingView: הקלד 'MA' בתפריט האינדיקטורים והוסף שניים.",
      },
    ],
    chartDemo: {
      title: "ממוצעים נעים על גרף עולה",
      description:
        "הגרף מראה מגמת עלייה עם שני ממוצעים נעים. הקו הכחול (EMA 9) עוקב צמוד אחרי המחיר, הקו הכתום (SMA 20) יותר חלק ואיטי. שים לב איך EMA 9 חוצה את SMA 20 מלמטה למעלה בתחילת העלייה — זה סימן קנייה.",
      chartData: generateUptrendData(45),
      annotations: [
        { type: "label", fromIndex: 12, priceLevel: 156, label: "EMA 9 חוצה מעל SMA 20 — סימן קנייה" },
        { type: "arrow-up", fromIndex: 12, priceLevel: 153, label: "Crossover" },
        { type: "label", fromIndex: 30, priceLevel: 163, label: "המחיר מעל שני הממוצעים — מגמה חיובית" },
      ],
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
      ],
    },
    exercise: {
      id: "ex-06",
      instructions:
        "מצא את הנקודה שבה EMA 9 (כחול) חוצה מעל SMA 20 (כתום) וסמן שם נקודת כניסה. סמן Stop Loss מתחת ל-SMA 20 באותה נקודה, ו-Take Profit 3% מעל נקודת הכניסה.",
      chartData: generateUptrendData(45),
      indicators: [
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 12, priceLevel: 154, tolerance: 3, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 12, priceLevel: 151, tolerance: 2, indexTolerance: 5 },
        { type: "take-profit", candleIndex: 30, priceLevel: 159, tolerance: 3, indexTolerance: 8 },
      ],
      hints: [
        "חפש את המקום שבו הקו הכחול (EMA 9) עולה מעל הקו הכתום (SMA 20) — זו ההצלבה",
        "Stop Loss תמיד מתחת לממוצע האיטי יותר (SMA 20)",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 6,
  },
  {
    id: "les-07",
    stageId: "stage-02",
    number: 7,
    title: "ווליום",
    titleEnglish: "Volume",
    estimatedMinutes: 13,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין הפגנה ברחוב. אם 10 אנשים צועקים — אף אחד לא שם לב. אם 10,000 אנשים צועקים — כולם מקשיבים. ווליום זה בדיוק אותו דבר. הוא מראה כמה אנשים השתתפו בתנועת המחיר. תנועה עם ווליום גבוה היא אמינה. תנועה עם ווליום נמוך — חשודה.",
      },
      {
        type: "term",
        content:
          "Volume — מספר המניות שנקנו ונמכרו בתקופת זמן מסוימת. אם ה-Volume של נר 5 דקות הוא 500,000 — זה אומר שחצי מיליון מניות החליפו ידיים ב-5 דקות.",
        termEnglish: "Volume",
      },
      {
        type: "term",
        content:
          "Volume Spike — קפיצה חריגה בווליום. כשהווליום פתאום פי 3 או 5 מהממוצע — משהו קורה. חדשות, דוח רווחים, או סוחרים מוסדיים שנכנסים לפעולה.",
        termEnglish: "Volume Spike",
      },
      {
        type: "list",
        content: "הכללים של ווליום — שלוש אמיתות שחייבים לזכור:",
        items: [
          "מחיר עולה + ווליום עולה = עלייה אמיתית, יש ביקוש חזק",
          "מחיר עולה + ווליום יורד = עלייה חלשה, היזהר — יכול להתהפך",
          "מחיר יורד + ווליום גבוה = ירידה חזקה, מוכרים בכוח",
          "מחיר יורד + ווליום נמוך = ירידה חלשה, אולי רק תיקון זמני",
        ],
      },
      {
        type: "highlight",
        content:
          "Volume הוא הדלק של תנועת המחיר. בלי ווליום, אין תנועה אמיתית. סוחרים מקצועיים לא נכנסים לעסקה בלי לבדוק את הווליום קודם. זה כמו לצאת לדרך בלי לבדוק שיש דלק ברכב.",
      },
      {
        type: "term",
        content:
          "Average Volume — ממוצע הווליום היומי של מניה. אם מניה נסחרת בממוצע 2 מיליון מניות ביום ופתאום ביום אחד נסחרות 10 מיליון — יש כאן סיפור.",
        termEnglish: "Average Volume",
      },
      {
        type: "warning",
        content:
          "אל תסחור מניות עם ווליום נמוך מדי (פחות מ-500,000 ביום). כשאין ווליום, קשה להיכנס ולצאת מעסקאות — הספרד (ההפרש בין מחיר קנייה למכירה) גדול, ואתה מפסיד כסף על כל עסקה.",
      },
      {
        type: "tip",
        content:
          "חפש Volume Spike בנר הראשון של הבוקר (9:30). אם הווליום בנר הראשון גבוה פי 5 מהרגיל — המניה חמה ויש בה הזדמנויות. ב-TradingView הווליום מוצג אוטומטית בתחתית הגרף.",
      },
    ],
    chartDemo: {
      title: "ווליום מאשר תנועת מחיר",
      description:
        "הגרף מראה מגמת עלייה. שים לב לעמודות הווליום בתחתית — כשהמחיר עולה בכוח, הווליום עולה איתו (עמודות גבוהות). זה מאשר שהעלייה אמיתית ויש מאחוריה כוח קנייה.",
      chartData: generateUptrendData(40),
      annotations: [
        { type: "label", fromIndex: 8, priceLevel: 148, label: "↓ ווליום גבוה = תנועה אמיתית" },
        { type: "label", fromIndex: 25, priceLevel: 148, label: "↓ ווליום נמוך = היזהר" },
        { type: "arrow-up", fromIndex: 8, priceLevel: 153, label: "עלייה + ווליום" },
      ],
      indicators: [],
    },
    exercise: {
      id: "ex-07",
      instructions:
        "מצא את הנר שבו יש Volume Spike (עמודת ווליום הכי גבוהה) ונר ירוק — סמן שם נקודת כניסה. סמן Take Profit 2% מעל נקודת הכניסה.",
      chartData: generateBasicCandleData(35),
      indicators: [],
      expectedMarks: [
        { type: "entry", candleIndex: 15, priceLevel: 103, tolerance: 3, indexTolerance: 5 },
        { type: "take-profit", candleIndex: 25, priceLevel: 105, tolerance: 3, indexTolerance: 7 },
      ],
      hints: [
        "הסתכל על עמודות הווליום בתחתית — חפש את העמודה הירוקה הכי גבוהה",
        "כניסה על ווליום גבוה + נר ירוק = הסיכוי הכי טוב",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 7,
  },
  {
    id: "les-08",
    stageId: "stage-02",
    number: 8,
    title: "RSI — מדד חוזק יחסי",
    titleEnglish: "RSI – Relative Strength Index",
    estimatedMinutes: 15,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין מד חום. כשהטמפרטורה גבוהה מדי — אתה יודע שאתה חולה ואתה צריך לנוח. כשהיא נמוכה מדי — משהו לא בסדר. RSI הוא מד חום למניות. הוא מודד אם המניה 'חמה מדי' (עלתה מהר מדי) או 'קרה מדי' (ירדה מהר מדי). הערך נע בין 0 ל-100.",
      },
      {
        type: "term",
        content:
          "RSI — מדד חוזק יחסי. משווה את גודל העליות מול גודל הירידות ב-14 הנרות האחרונים, ונותן ציון בין 0 ל-100.",
        termEnglish: "RSI – Relative Strength Index",
      },
      {
        type: "term",
        content:
          "Overbought — קנוי ביתר. RSI מעל 70. המניה עלתה מהר מדי ויכולה לרדת. כמו מכונית שנוסעת מהר מדי — בסוף היא חייבת להאט.",
        termEnglish: "Overbought",
      },
      {
        type: "term",
        content:
          "Oversold — מכור ביתר. RSI מתחת ל-30. המניה ירדה מהר מדי ויכולה לעלות. כמו קפיץ שנלחץ חזק — בסוף הוא חוזר למעלה.",
        termEnglish: "Oversold",
      },
      {
        type: "list",
        content: "איך משתמשים ב-RSI:",
        items: [
          "RSI מעל 70 — היזהר מכניסה לקנייה, המניה אולי תתקן למטה",
          "RSI מתחת ל-30 — חפש הזדמנות קנייה, המניה אולי תקפוץ למעלה",
          "RSI חוצה מ-30 כלפי מעלה — סימן קנייה (המניה מתאוששת)",
          "RSI חוצה מ-70 כלפי מטה — סימן מכירה (המניה מתחילה להיחלש)",
          "RSI באזור 40-60 — אזור ניטרלי, אין איתות חזק",
        ],
      },
      {
        type: "term",
        content:
          "Divergence — סטייה. כשהמחיר עושה שיא חדש אבל ה-RSI לא עושה שיא חדש — זה סימן אזהרה. המחיר עולה, אבל הכוח מאחורי העלייה נחלש. זה כמו רכבת הרים שמגיעה לפסגה אבל מאטה — היא עומדת לרדת.",
        termEnglish: "Divergence",
      },
      {
        type: "highlight",
        content:
          "RSI לבד לא מספיק. אל תקנה רק כי RSI ירד מתחת ל-30 — מניה יכולה להישאר Oversold שבועות. תמיד שלב RSI עם כלים אחרים: ווליום, ממוצעים נעים, או תמיכה והתנגדות.",
      },
      {
        type: "tip",
        content:
          "ההגדרה הנפוצה ביותר היא RSI 14 (14 נרות). ב-Day Trading, סוחרים רבים משתמשים ב-RSI 9 לאיתותים מהירים יותר. ב-TradingView: חפש 'RSI' באינדיקטורים והוסף אותו.",
      },
    ],
    chartDemo: {
      title: "RSI — אזורי Overbought ו-Oversold",
      description:
        "הגרף מראה מניה שירדה חזק ואז התאוששה. כשה-RSI ירד מתחת ל-30 (אזור Oversold, מסומן באדום), המניה הייתה 'מכורה ביתר'. כשהיא התחילה לעלות חזרה, ה-RSI טיפס מעל 30 — וזה היה האיתות לכניסה.",
      chartData: generateSupportBounceData(),
      annotations: [
        { type: "label", fromIndex: 15, priceLevel: 146, label: "RSI מתחת ל-30 — Oversold" },
        { type: "arrow-up", fromIndex: 18, priceLevel: 149, label: "RSI חוזר מעל 30 — איתות קנייה" },
        { type: "label", fromIndex: 35, priceLevel: 158, label: "RSI מעל 70 — Overbought" },
      ],
      indicators: [
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
      ],
    },
    exercise: {
      id: "ex-08",
      instructions:
        "מצא את האזור שבו המניה ירדה חזק (Oversold — RSI מתחת ל-30). סמן נקודת כניסה כשהמחיר מתחיל לעלות חזרה. סמן Stop Loss מתחת לנקודה הנמוכה ביותר.",
      chartData: generateSupportBounceData(),
      indicators: [
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 18, priceLevel: 149, tolerance: 2, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 15, priceLevel: 147, tolerance: 1.5, indexTolerance: 5 },
      ],
      hints: [
        "חפש את המקום שבו המחיר הכי נמוך — שם ה-RSI מתחת ל-30",
        "לא נכנסים כשהמחיר עדיין יורד — מחכים לנר ירוק שמאשר שהירידה נעצרה",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 8,
  },
  {
    id: "les-09",
    stageId: "stage-02",
    number: 9,
    title: "VWAP — הקו הכי חשוב ל-Day Trading",
    titleEnglish: "VWAP – Volume Weighted Average Price",
    estimatedMinutes: 14,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "דמיין שקנית 10 תפוחים ב-3 שקלים ו-5 תפוחים ב-5 שקלים. המחיר הממוצע הפשוט הוא 4 שקלים. אבל מכיוון שקנית יותר תפוחים במחיר הזול, המחיר האמיתי הממוצע שלך הוא 3.67 שקלים. זה בדיוק מה ש-VWAP עושה — הוא מחשב את המחיר הממוצע של מניה, אבל נותן משקל גדול יותר למחירים שבהם נסחר ווליום גבוה יותר.",
      },
      {
        type: "term",
        content:
          "VWAP — ממוצע מחיר משוקלל לפי ווליום. מראה את המחיר ה'הוגן' של המניה באותו יום. הוא מתאפס כל בוקר כשהבורסה נפתחת.",
        termEnglish: "VWAP – Volume Weighted Average Price",
      },
      {
        type: "highlight",
        content:
          "VWAP הוא הקו הכי חשוב עבור סוחרי יום. מוסדות גדולים (בנקים, קרנות) משתמשים בו כדי להחליט אם הם קונים יקר או זול. כשהמחיר מעל VWAP — הקונים שולטים. כשמתחת — המוכרים שולטים.",
      },
      {
        type: "list",
        content: "איך סוחרים עם VWAP:",
        items: [
          "מחיר מעל VWAP = מגמה חיובית, חפש כניסות לקנייה",
          "מחיר מתחת ל-VWAP = מגמה שלילית, היזהר מקנייה",
          "VWAP Bounce — המחיר יורד ל-VWAP, נוגע בו, ומקפץ למעלה. זו כניסה מצוינת",
          "VWAP Rejection — המחיר עולה ל-VWAP, נוגע בו, ונדחה למטה. סימן חולשה",
          "הנר הראשון שסוגר מעל VWAP אחרי ירידה — איתות חזק לכניסה",
        ],
      },
      {
        type: "term",
        content:
          "VWAP Hold — כשהמחיר נוגע ב-VWAP ומחזיק מעליו בלי לרדת מתחת. זה סימן חוזק. כמו ילד שנופל אבל מיד קם — הוא חזק.",
        termEnglish: "VWAP Hold",
      },
      {
        type: "term",
        content:
          "VWAP Reclaim — כשהמחיר היה מתחת ל-VWAP, עולה מעליו, ומחזיק שם. זה כמו חייל שמחזיר שטח שנכבש — סימן חזק מאוד לכניסה.",
        termEnglish: "VWAP Reclaim",
      },
      {
        type: "warning",
        content:
          "VWAP מתאפס כל יום. הוא רלוונטי רק ליום המסחר הנוכחי — אין טעם לבדוק VWAP של אתמול. גם, VWAP שטוח לגמרי (לא עולה ולא יורד) אומר שהשוק בלי כיוון.",
      },
      {
        type: "tip",
        content:
          "הטריק של המקצוענים: חכה שהמחיר ירד ל-VWAP, יגע בו, ואז תחפש נר ירוק עם ווליום גבוה שסוגר מעל VWAP. זו אחת הכניסות הכי אמינות ב-Day Trading.",
      },
    ],
    chartDemo: {
      title: "VWAP Bounce — הקפיצה מ-VWAP",
      description:
        "הגרף מראה מניה שעולה, יורדת ל-VWAP (הקו הסגול), נוגעת בו ומקפצת למעלה. זה VWAP Bounce קלאסי — אחת הכניסות הכי טובות ל-Day Trading.",
      chartData: generateVWAPBounceData(),
      annotations: [
        { type: "label", fromIndex: 15, priceLevel: 156, label: "מחיר יורד ל-VWAP" },
        { type: "arrow-up", fromIndex: 20, priceLevel: 158.5, label: "VWAP Bounce — כניסה" },
        { type: "label", fromIndex: 30, priceLevel: 162, label: "המחיר מקפץ חזרה למעלה" },
      ],
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
    },
    exercise: {
      id: "ex-09",
      instructions:
        "מצא את ה-VWAP Bounce — הנקודה שבה המחיר יורד ל-VWAP (סגול), נוגע בו, ומתחיל לעלות. סמן נקודת כניסה שם. סמן Stop Loss מתחת ל-VWAP, ו-Take Profit 2% מעל הכניסה.",
      chartData: generateVWAPBounceData(),
      indicators: [
        { type: "vwap", color: "#E040FB", label: "VWAP" },
        { type: "ema", period: 9, color: "#2196F3", label: "EMA 9" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 20, priceLevel: 158.5, tolerance: 2, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 20, priceLevel: 156.5, tolerance: 1.5, indexTolerance: 5 },
        { type: "take-profit", candleIndex: 32, priceLevel: 161.5, tolerance: 2.5, indexTolerance: 8 },
      ],
      hints: [
        "חפש את המקום שבו המחיר נוגע בקו הסגול (VWAP) ומתחיל לעלות",
        "Stop Loss תמיד מתחת ל-VWAP — אם המחיר שובר את VWAP, העסקה נכשלה",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 9,
  },
  {
    id: "les-10",
    stageId: "stage-02",
    number: 10,
    title: "MACD ורצועות בולינגר",
    titleEnglish: "MACD & Bollinger Bands",
    estimatedMinutes: 15,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "MACD — דמיין שני ארנבות שרצות. אחת מהירה ואחת איטית. כשהמהירה עוקפת את האיטית — זה אומר שיש תאוצה חדשה. כשהאיטית מדביקה — התאוצה נגמרת. MACD מודד בדיוק את זה: את הפער בין שני ממוצעים נעים (EMA 12 ו-EMA 26), ומראה אם יש תאוצה כלפי מעלה או כלפי מטה.",
      },
      {
        type: "term",
        content:
          "MACD Line — הקו הראשי. מחושב מההפרש בין EMA 12 ל-EMA 26. כשהוא חיובי (מעל 0) — המגמה עולה. כשהוא שלילי (מתחת ל-0) — המגמה יורדת.",
        termEnglish: "MACD Line",
      },
      {
        type: "term",
        content:
          "Signal Line — קו האיתות. EMA 9 של ה-MACD Line עצמו. כשה-MACD חוצה את ה-Signal מלמטה למעלה — איתות קנייה. כשחוצה מלמעלה למטה — איתות מכירה.",
        termEnglish: "Signal Line",
      },
      {
        type: "text",
        content:
          "רצועות בולינגר — עכשיו דמיין גומייה מסביב למחיר. כשהמחיר רגוע, הגומייה צרה. כשהמחיר מתפרע, הגומייה מתרחבת. רצועות בולינגר הן שלושה קווים: קו אמצעי (SMA 20), רצועה עליונה (SMA 20 + 2 סטיות תקן), ורצועה תחתונה (SMA 20 - 2 סטיות תקן). המחיר נע בין הרצועות כמו כדור בין קירות.",
      },
      {
        type: "term",
        content:
          "Bollinger Squeeze — כשהרצועות מתכווצות ונהיות צרות מאוד. זה אומר שהמניה שקטה ומתכוננת לתנועה גדולה. כמו קפיץ שנדחס — בקרוב הוא יקפוץ, אבל לא ברור לאיזה כיוון.",
        termEnglish: "Bollinger Squeeze",
      },
      {
        type: "list",
        content: "שילוב MACD ובולינגר — כללי מסחר:",
        items: [
          "Squeeze ברצועות בולינגר + MACD חוצה Signal מעלה = כניסה לקנייה חזקה",
          "מחיר נוגע ברצועה התחתונה + MACD מתחיל לעלות = אפשרות קנייה",
          "מחיר נוגע ברצועה העליונה + MACD מתחיל לרדת = שקול מכירה",
          "MACD Histogram (העמודות) הולך וגדל = התאוצה מתחזקת",
          "MACD Histogram הולך וקטן = התאוצה נחלשת, היזהר",
        ],
      },
      {
        type: "highlight",
        content:
          "הכוח האמיתי הוא בשילוב. MACD מזהה כיוון ותאוצה, בולינגר מזהה מתיחות ותנודתיות. כשהשניים נותנים איתות באותו כיוון — הסיכוי גבוה יותר.",
      },
      {
        type: "tip",
        content:
          "הטריק ל-Day Trading: חפש Bollinger Squeeze (רצועות צרות) בגרף 5 דקות. כשהמחיר פורץ מהרצועה העליונה עם ווליום גבוה וה-MACD חוצה למעלה — זו כניסה מעולה. ב-TradingView: הוסף את 'MACD' ו-'Bollinger Bands' מתפריט האינדיקטורים.",
      },
    ],
    chartDemo: {
      title: "MACD + Bollinger Bands — שילוב כוחות",
      description:
        "הגרף מראה תנועה צידית שהופכת לעלייה. שים לב לרצועות הבולינגר (כתום) שמתכווצות (Squeeze) ואז המחיר פורץ למעלה. באותו זמן, ה-MACD נותן איתות חיובי. כשהשניים מסכימים — זו כניסה חזקה.",
      chartData: generateSidewaysData(45),
      annotations: [
        { type: "label", fromIndex: 10, priceLevel: 157, label: "Bollinger Squeeze — רצועות צרות" },
        { type: "label", fromIndex: 25, priceLevel: 157.5, label: "MACD חוצה Signal — איתות קנייה" },
        { type: "arrow-up", fromIndex: 28, priceLevel: 155, label: "פריצה מה-Squeeze" },
      ],
      indicators: [
        { type: "bollinger", period: 20, color: "#FF5722", label: "Bollinger Bands" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20 (Middle Band)" },
      ],
    },
    exercise: {
      id: "ex-10",
      instructions:
        "מצא את אזור ה-Bollinger Squeeze (הרצועות הכי צרות). סמן נקודת כניסה כשהמחיר מתחיל לפרוץ למעלה מהרצועה העליונה. סמן Stop Loss ליד ה-SMA 20 (הקו האמצעי), ו-Take Profit ליד הרצועה העליונה הבאה.",
      chartData: generateSidewaysData(45),
      indicators: [
        { type: "bollinger", period: 20, color: "#FF5722", label: "Bollinger Bands" },
        { type: "sma", period: 20, color: "#FF9800", label: "SMA 20 (Middle Band)" },
      ],
      expectedMarks: [
        { type: "entry", candleIndex: 25, priceLevel: 156, tolerance: 2, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 25, priceLevel: 154, tolerance: 1.5, indexTolerance: 5 },
        { type: "take-profit", candleIndex: 35, priceLevel: 158, tolerance: 2.5, indexTolerance: 7 },
      ],
      hints: [
        "חפש את המקום שבו הרצועות הכי קרובות זו לזו — זה ה-Squeeze",
        "הכניסה היא כשהמחיר יוצא מה-Squeeze ופורץ למעלה עם נר ירוק",
        "Stop Loss מתחת לקו האמצעי (SMA 20) — אם חוזר לשם, הפריצה נכשלה",
      ],
      passingScore: 5,
    },
    xpReward: 30,
    order: 10,
  },
  {
    id: "les-36",
    stageId: "stage-02",
    number: 36,
    title: "פיבונאצ'י",
    titleEnglish: "Fibonacci Retracement",
    estimatedMinutes: 18,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "פיבונאצ'י הוא כלי שמצייר רמות אחוז מהתנועה הגדולה האחרונה — 23.6%, 38.2%, 50%, 61.8%, 78.6%. אלו המקומות שבהם המחיר 'אוהב' לעצור ולהיפוך בזמן Pullback.",
      },
      {
        type: "term",
        content:
          "Retracement — כשהמחיר חוזר אחורה חלק מהדרך שעלה (או ירד). פיבונאצ'י מנבא איפה הוא עשוי לעצור.",
        termEnglish: "Fibonacci Retracement",
      },
      {
        type: "highlight",
        content:
          "הרמות הכי חזקות: 38.2% ו-61.8% — אלו 'מגנטים' שהמחיר נמשך אליהם. בשוק Bull חזק, Pullback לרוב עוצר ב-38.2%. בשוק חלש יותר — ב-61.8%.",
      },
      {
        type: "list",
        content: "איך מציירים פיבונאצ'י?",
        items: [
          "1. מוצאים את תחילת התנועה הגדולה (Swing Low)",
          "2. מוצאים את סוף התנועה הגדולה (Swing High)",
          "3. ב-TradingView: לוחצים על Fib Retracement ומסמנים מהנמוך לגבוה",
          "4. הכלי מצייר אוטומטית את כל הרמות",
          "5. רמות עם ווליום גבוה = חזקות יותר",
        ],
      },
      {
        type: "tip",
        content:
          "ב-Day Trading: משתמשים בפיבונאצ'י על גרף 5 דקות לזהות כניסה ב-Pullback. ב-Swing Trading: גרף יומי או שעתי לזיהוי יעדים ותמיכות.",
      },
      {
        type: "warning",
        content:
          "פיבונאצ'י הוא כלי עזר — לא ניבוי מדויק. תמיד לחכות לאישור (נר היפוך, ווליום) לפני כניסה ברמת פיבונאצ'י.",
      },
    ],
    chartDemo: {
      title: "פיבונאצ'י על Pullback",
      description:
        "המחיר עלה חזק, חזר ל-61.8% Fib ואז המשיך למעלה. שים לב איך הרמה פעלה כ-Support.",
      chartData: generateFibonacciRetracementData(),
      annotations: [
        { type: "label", fromIndex: 8, priceLevel: 115, label: "Swing High" },
        { type: "support-line", priceLevel: 107, label: "61.8% Fib" },
        { type: "label", fromIndex: 25, priceLevel: 108, label: "קפיצה מ-61.8%" },
        { type: "arrow-up", fromIndex: 28, priceLevel: 109, label: "כניסה" },
      ],
    },
    exercise: {
      id: "ex-36",
      instructions:
        "המחיר עשה Pullback. סמן נקודת כניסה (Entry) ליד רמת ה-61.8% Fib, ו-Stop Loss מתחת לרמת ה-78.6%.",
      chartData: generateFibonacciRetracementData(),
      expectedMarks: [
        { type: "entry", candleIndex: 28, priceLevel: 108, tolerance: 2, indexTolerance: 5 },
        { type: "stop-loss", candleIndex: 28, priceLevel: 105, tolerance: 2, indexTolerance: 8 },
      ],
      hints: [
        "חפש את האזור שבו המחיר ירד לאחר עלייה חזקה — שם צייר פיבונאצ'י. הכניסה היא ברמת 61.8%",
      ],
      passingScore: 5,
    },
    xpReward: 35,
    order: 36,
  },
  {
    id: "les-37",
    stageId: "stage-02",
    number: 37,
    title: "ATR — ממוצע טווח אמיתי",
    titleEnglish: "ATR – Average True Range",
    estimatedMinutes: 14,
    difficulty: "medium",
    theory: [
      {
        type: "text",
        content:
          "ATR — Average True Range — מודד כמה המניה זזה בממוצע ביום. אם ATR = $2, המניה זזה בממוצע $2 ביום. זה קריטי לחישוב Stop Loss ריאלי.",
      },
      {
        type: "term",
        content:
          "ATR — הממוצע של הטווח האמיתי של הנרות בתקופה מסוימת (בדרך כלל 14 נרות). 'טווח אמיתי' = המרחק בין High ל-Low, תוך התחשבות בגאפים.",
        termEnglish: "ATR – Average True Range",
      },
      {
        type: "highlight",
        content:
          "שימוש מרכזי: Stop Loss = כניסה מינוס 1.5 עד 2 כפול ATR. לדוגמה: קנית ב-$50, ATR = $1.5 → Stop Loss ב-$47.75 (50 - 1.5×1.5). זה עוצר אותך מלצאת מוקדם מדי מרעש שוק.",
      },
      {
        type: "list",
        content: "עוד שימושים של ATR:",
        items: [
          "Position Sizing: קנה פחות מניות כשה-ATR גבוה (תנודתיות גבוהה)",
          "יעד רווח: Take Profit = 2-3 כפול ATR מהכניסה",
          "הגדרת מניה 'חיה': ATR גבוה = מניה תנודתית = יותר הזדמנויות ויותר סיכון",
          "השוואת מניות: ATR% = ATR חלקי מחיר × 100 — נותן אחוז יחסי",
        ],
      },
      {
        type: "tip",
        content:
          "ב-TradingView: הוסף ATR דרך Indicators → Add indicator → ATR. ערך ATR של 14 תקופות הוא הסטנדרט.",
      },
      {
        type: "warning",
        content:
          "ATR גבוה מדי = סיכון גבוה מדי. כלל אצבע: אל תסחר מניה שה-ATR שלה גבוה מ-5% מהמחיר אם אתה מתחיל.",
      },
    ],
    chartDemo: {
      title: "ATR — תנודתיות נמוכה לגבוהה",
      description:
        "שים לב: בחלק הראשון נרות קטנים (ATR נמוך). בחלק האמצעי נרות גדולים (ATR גבוה). זה משפיע על היכן שמים Stop Loss.",
      chartData: generateATRData(),
      annotations: [
        { type: "label", fromIndex: 5, priceLevel: 151, label: "ATR נמוך — נרות קטנים" },
        { type: "label", fromIndex: 20, priceLevel: 155, label: "ATR גבוה — נרות גדולים" },
        { type: "support-line", priceLevel: 148, label: "Stop Loss: מחיר - 2×ATR" },
      ],
    },
    exercise: {
      id: "ex-37",
      instructions:
        "סמן נקודת כניסה בתחילת עליית הנרות הגדולים, ו-Stop Loss ב-2 כפול ה-ATR מתחת לכניסה (כ-3$ מתחת לכניסה).",
      chartData: generateATRData(),
      expectedMarks: [
        { type: "entry", candleIndex: 15, priceLevel: 153, tolerance: 2, indexTolerance: 4 },
        { type: "stop-loss", candleIndex: 15, priceLevel: 149, tolerance: 2, indexTolerance: 8 },
      ],
      hints: [
        "מצא את המקום שבו הנרות מתחילים להיות גדולים — שם כניסה. ה-Stop Loss שם 2×ATR למטה.",
      ],
      passingScore: 4,
    },
    xpReward: 30,
    order: 37,
  },
];
