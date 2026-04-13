import type { Lesson } from "@/types/curriculum";
import {
  generateDoubleTopPattern,
  generateDoubleBottomPattern,
  generateHeadAndShouldersPattern,
  generateTrianglePattern,
  generateBullFlagPattern,
  generateCupAndHandlePattern,
} from "@/lib/chart-data-gen";

export const stage04Lessons: Lesson[] = [
  {
    id: "les-16",
    stageId: "stage-04",
    number: 16,
    title: "דאבל טופ ודאבל בוטום",
    titleEnglish: "Double Top & Double Bottom",
    estimatedMinutes: 15,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "דאבל טופ ודאבל בוטום הם תבניות היפוך (Reversal Patterns) — הם מסמנים שהמגמה הנוכחית עומדת להתהפך. דאבל טופ נראה כמו האות M, ודאבל בוטום נראה כמו האות W. אלה מהתבניות הנפוצות והאמינות ביותר בניתוח טכני.",
      },
      {
        type: "term",
        content:
          "דאבל טופ — תבנית בצורת M. המחיר עולה לפסגה, יורד, עולה שוב לאותה פסגה (בערך), ואז יורד בחדות. זה סימן שהקונים ניסו פעמיים לדחוף למעלה ונכשלו.",
        termEnglish: "Double Top",
      },
      {
        type: "term",
        content:
          "דאבל בוטום — תבנית בצורת W. המחיר יורד לשפל, עולה, יורד שוב לאותו שפל (בערך), ואז עולה בחדות. זה סימן שהמוכרים ניסו פעמיים לדחוף למטה ונכשלו.",
        termEnglish: "Double Bottom",
      },
      {
        type: "term",
        content:
          "קו הצוואר (Neckline) — הקו האופקי שמחבר את הנקודה הנמוכה של ה-M (בדאבל טופ) או הנקודה הגבוהה של ה-W (בדאבל בוטום). כשהמחיר שובר את קו הצוואר — התבנית מאושרת.",
        termEnglish: "Neckline",
      },
      {
        type: "list",
        content: "איך מזהים דאבל טופ (M):",
        items: [
          "1. המחיר עולה ומגיע לפסגה ראשונה",
          "2. המחיר יורד ויוצר עמק (קו הצוואר)",
          "3. המחיר עולה שוב ומגיע לפסגה שנייה באותו גובה (±2%)",
          "4. המחיר יורד ושובר את קו הצוואר — זה הסימן לכניסה לשורט",
          "5. יעד הרווח: המרחק בין הפסגות לקו הצוואר, מתחת לקו הצוואר",
        ],
      },
      {
        type: "highlight",
        content:
          "ככל שהמרחק בין שתי הפסגות (או השפלים) גדול יותר, התבנית אמינה יותר. מינימום 10-15 נרות בין הפסגות. אם הפסגות צמודות מדי — זה לא דאבל טופ אמיתי.",
      },
      {
        type: "warning",
        content:
          "אל תכנס לעסקה לפני ששורת הצוואר נשברת! הרבה פעמים המחיר נוגע בפסגה השנייה ואז ממשיך לעלות. חכה לאישור — שבירת הנקליין עם ווליום גבוה.",
      },
      {
        type: "tip",
        content:
          "טיפ פרקטי: מדוד את הגובה מהפסגות לקו הצוואר. זה יעד הרווח שלך אחרי השבירה. לדוגמה: פסגות ב-$160, נקליין ב-$154 = יעד ב-$148.",
      },
    ],
    chartDemo: {
      title: "תבנית דאבל טופ (M)",
      description:
        "שים לב לצורת ה-M הברורה: שתי פסגות באותו גובה עם עמק ביניהן. הקו האדום מסמן את קו הצוואר. כשהמחיר שובר אותו — זמן לכניסה.",
      chartData: generateDoubleTopPattern(),
      annotations: [
        { type: "label", fromIndex: 10, priceLevel: 159.5, label: "פסגה ראשונה" },
        { type: "label", fromIndex: 30, priceLevel: 159.5, label: "פסגה שנייה" },
        { type: "resistance-line", priceLevel: 158.5, label: "התנגדות — קו הפסגות" },
        { type: "support-line", priceLevel: 154, label: "קו הצוואר (Neckline)" },
        { type: "label", fromIndex: 20, priceLevel: 154.5, label: "עמק — נקודת ה-Neckline" },
        { type: "trend-line", fromIndex: 10, fromPrice: 158.5, toIndex: 30, toPrice: 158.5, label: "קו התנגדות כפולה" },
        { type: "entry-marker", fromIndex: 33, priceLevel: 153.5, label: "כניסה — שבירת הנקליין" },
        { type: "exit-marker", fromIndex: 38, priceLevel: 149, label: "יעד רווח" },
      ],
    },
    exercise: {
      id: "ex-16",
      instructions:
        "הגרף מציג תבנית דאבל בוטום (W). זהה את קו הצוואר וסמן נקודת כניסה (קנייה) כשהמחיר שובר את הנקליין למעלה, ויעד רווח (Take Profit) במרחק שווה למרחק שבין השפלים לנקליין.",
      chartData: generateDoubleBottomPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 28, priceLevel: 167, tolerance: 2, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 34, priceLevel: 172, tolerance: 3, indexTolerance: 5 },
      ],
      hints: [
        "חפש שני שפלים באותו גובה (בערך $163). הנקליין הוא הנקודה הגבוהה ביניהם (בערך $167). כניסה כשהמחיר עובר את $167 למעלה.",
      ],
      passingScore: 5,
    },
    xpReward: 35,
    order: 16,
  },
  {
    id: "les-17",
    stageId: "stage-04",
    number: 17,
    title: "ראש וכתפיים",
    titleEnglish: "Head & Shoulders",
    estimatedMinutes: 15,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "ראש וכתפיים (Head & Shoulders) נחשבת לתבנית ההיפוך האמינה ביותר בניתוח טכני. היא נראית כמו אדם עם ראש ושתי כתפיים — שלוש פסגות, כשהאמצעית (הראש) הכי גבוהה. כשהתבנית מושלמת, המחיר צפוי לרדת בצורה חדה.",
      },
      {
        type: "term",
        content:
          "כתף שמאל — הפסגה הראשונה. המחיר עולה, מגיע לשיא, ואז יורד בחזרה. זו ההתרעה הראשונה שהמגמה נחלשת.",
        termEnglish: "Left Shoulder",
      },
      {
        type: "term",
        content:
          "ראש — הפסגה האמצעית והגבוהה ביותר. המחיר עולה מעל הכתף השמאלית, מגיע לשיא חדש, ואז יורד. זו הנקודה שבה הקונים עושים את המאמץ האחרון.",
        termEnglish: "Head",
      },
      {
        type: "term",
        content:
          "כתף ימין — הפסגה השלישית, שנמוכה מהראש ובערך באותו גובה כמו הכתף השמאלית. זה הסימן שהקונים כבר לא מצליחים לדחוף גבוה.",
        termEnglish: "Right Shoulder",
      },
      {
        type: "term",
        content:
          "קו הצוואר (Neckline) — הקו שמחבר את שתי הנקודות הנמוכות בין הכתפיים לראש. שבירת קו הצוואר מאשרת את התבנית ומאותתת על ירידה.",
        termEnglish: "Neckline",
      },
      {
        type: "list",
        content: "חמשת השלבים לזיהוי ראש וכתפיים:",
        items: [
          "1. כתף שמאל — פסגה ראשונה, ואז ירידה",
          "2. ראש — פסגה גבוהה יותר, ואז ירידה לאותו אזור כמו אחרי הכתף השמאלית",
          "3. כתף ימין — פסגה באותו גובה כמו הכתף השמאלית, ואז ירידה",
          "4. שבירת הנקליין — המחיר יורד מתחת לקו הצוואר. זה הטריגר לכניסה",
          "5. יעד — גובה הראש מינוס הנקליין, ממוקם מתחת לנקליין",
        ],
      },
      {
        type: "highlight",
        content:
          "הווליום מספר חלק חשוב מהסיפור: ווליום גבוה בכתף השמאלית, ווליום נמוך יותר בראש, וווליום נמוך עוד יותר בכתף הימנית. ירידה בווליום = הקונים מתעייפים.",
      },
      {
        type: "warning",
        content:
          "קיימת גם גרסה הפוכה — Inverse Head & Shoulders (ראש וכתפיים הפוך). זה אותו דבר אבל הפוך: שלושה שפלים, כשהאמצעי הכי נמוך. זו תבנית עלייה (bullish).",
      },
      {
        type: "tip",
        content:
          "החלק הקשה ביותר: לזהות את התבנית בזמן אמת. הנה הטריק — אחרי שרואים כתף שמאל וראש, מחכים לכתף ימין. אם הכתף הימנית לא מצליחה להגיע לגובה הראש, מתחילים לחפש את שבירת הנקליין.",
      },
    ],
    chartDemo: {
      title: "תבנית ראש וכתפיים",
      description:
        "שים לב לשלוש הפסגות: כתף שמאל, ראש (הכי גבוה), וכתף ימין. הקו הכחול מסמן את קו הצוואר. שבירת הקו מאשרת את התבנית.",
      chartData: generateHeadAndShouldersPattern(),
      annotations: [
        { type: "label", fromIndex: 7, priceLevel: 157, label: "כתף שמאל" },
        { type: "label", fromIndex: 19, priceLevel: 163, label: "ראש" },
        { type: "label", fromIndex: 30, priceLevel: 159, label: "כתף ימין" },
        { type: "support-line", priceLevel: 153, label: "קו הצוואר (Neckline)" },
        { type: "trend-line", fromIndex: 12, fromPrice: 153, toIndex: 26, toPrice: 155, label: "Neckline" },
        { type: "entry-marker", fromIndex: 34, priceLevel: 152.5, label: "כניסה — שבירת הנקליין" },
        { type: "exit-marker", fromIndex: 38, priceLevel: 143, label: "יעד רווח" },
        { type: "arrow-down", fromIndex: 35, priceLevel: 155, label: "שבירה למטה" },
      ],
    },
    exercise: {
      id: "ex-17",
      instructions:
        "זהה את שלושת חלקי התבנית (כתף שמאל, ראש, כתף ימין) על הגרף. סמן נקודת כניסה (Entry) מתחת לקו הצוואר, וסמן Stop Loss מעל הכתף הימנית.",
      chartData: generateHeadAndShouldersPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 34, priceLevel: 152, tolerance: 2, indexTolerance: 4 },
        { type: "stop-loss", candleIndex: 30, priceLevel: 159, tolerance: 2, indexTolerance: 5 },
      ],
      hints: [
        "הראש הוא הפסגה הגבוהה ביותר (בערך נר 19-20). קו הצוואר עובר בערך ב-$153. כניסה כשהמחיר שובר למטה את הנקליין. סטופ לוס מעל הכתף הימנית.",
      ],
      passingScore: 5,
    },
    xpReward: 35,
    order: 17,
  },
  {
    id: "les-18",
    stageId: "stage-04",
    number: 18,
    title: "משולשים",
    titleEnglish: "Triangles",
    estimatedMinutes: 15,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "משולשים הם תבניות המשך (Continuation Patterns) שנוצרות כשהמחיר מתכנס לטווח צר יותר ויותר. כמו קפיץ שנדחס — ככל שהדחיסה חזקה יותר, כך הפריצה תהיה חזקה יותר. יש שלושה סוגים עיקריים של משולשים.",
      },
      {
        type: "term",
        content:
          "משולש עולה (Ascending Triangle) — קו התנגדות אופקי למעלה, וקו תמיכה עולה למטה. השפלים הולכים ועולים, אבל המחיר לא מצליח לשבור את ההתנגדות — עד שהוא שובר. בדרך כלל פורץ למעלה.",
        termEnglish: "Ascending Triangle",
      },
      {
        type: "term",
        content:
          "משולש יורד (Descending Triangle) — קו תמיכה אופקי למטה, וקו התנגדות יורד למעלה. השיאים הולכים ויורדים, אבל המחיר לא שובר את התמיכה — עד שהוא שובר. בדרך כלל פורץ למטה.",
        termEnglish: "Descending Triangle",
      },
      {
        type: "term",
        content:
          "משולש סימטרי (Symmetric Triangle) — גם השיאים יורדים וגם השפלים עולים. המחיר מתכנס לנקודה אחת. הפריצה יכולה להיות לכל כיוון — צריך לחכות ולראות.",
        termEnglish: "Symmetric Triangle",
      },
      {
        type: "list",
        content: "כללים למסחר עם משולשים:",
        items: [
          "1. מזהים את סוג המשולש — עולה, יורד, או סימטרי",
          "2. מציירים את שני קווי המגמה שיוצרים את המשולש",
          "3. מחכים לפריצה (Breakout) — לא נכנסים בתוך המשולש!",
          "4. הפריצה חייבת להיות עם ווליום גבוה — בלי ווליום זה פייקאאוט",
          "5. יעד הרווח: גובה המשולש בנקודה הרחבה ביותר, מנקודת הפריצה",
        ],
      },
      {
        type: "highlight",
        content:
          "הסטטיסטיקה: משולש עולה פורץ למעלה ב-75% מהמקרים. משולש יורד פורץ למטה ב-70% מהמקרים. משולש סימטרי — 50/50, פורץ בכיוון המגמה הקודמת.",
      },
      {
        type: "warning",
        content:
          "ככל שהמחיר מתקרב לקודקוד (הקצה) של המשולש, הסיכוי לפריצה חלשה עולה. הפריצה האידיאלית קורית כשהמחיר נמצא בשני שלישים הראשונים של המשולש.",
      },
      {
        type: "tip",
        content:
          "טיפ מעשי: שים לב לווליום בתוך המשולש — הוא אמור לרדת ככל שהמחיר מתכנס. כשהווליום קופץ פתאום — הפריצה קרובה.",
      },
    ],
    chartDemo: {
      title: "משולש עולה — פריצה למעלה",
      description:
        "שים לב איך השפלים הולכים ועולים (קו מגמה עולה) אבל השיאים נתקעים באותה התנגדות. המחיר מתכנס עד שפורץ למעלה עם כוח.",
      chartData: generateTrianglePattern("ascending"),
      annotations: [
        { type: "resistance-line", priceLevel: 160, label: "התנגדות אופקית — $160" },
        { type: "trend-line", fromIndex: 3, fromPrice: 149, toIndex: 30, toPrice: 157, label: "קו תמיכה עולה" },
        { type: "label", fromIndex: 5, priceLevel: 149, label: "שפל 1" },
        { type: "label", fromIndex: 15, priceLevel: 153, label: "שפל 2 — גבוה יותר" },
        { type: "label", fromIndex: 25, priceLevel: 156, label: "שפל 3 — גבוה עוד יותר" },
        { type: "label", fromIndex: 17, priceLevel: 155, label: "התכנסות" },
        { type: "arrow-up", fromIndex: 36, priceLevel: 161, label: "פריצה למעלה!" },
        { type: "entry-marker", fromIndex: 36, priceLevel: 160.5, label: "כניסה — פריצת ההתנגדות" },
      ],
    },
    exercise: {
      id: "ex-18",
      instructions:
        "הגרף מציג משולש יורד. המחיר מגיע שוב ושוב לאותה תמיכה, אבל השיאים הולכים ויורדים. סמן נקודת כניסה (Entry) כשהמחיר שובר את התמיכה למטה, ויעד רווח (Take Profit) במרחק שווה לגובה המשולש.",
      chartData: generateTrianglePattern("descending"),
      expectedMarks: [
        { type: "entry", candleIndex: 36, priceLevel: 147, tolerance: 2, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 40, priceLevel: 140, tolerance: 3, indexTolerance: 5 },
      ],
      hints: [
        "התמיכה האופקית נמצאת בערך ב-$148. השיאים הולכים ויורדים מ-$160 לכיוון $152. כשהמחיר שובר את $148 למטה — זו נקודת הכניסה. יעד: גובה המשולש ($12) מתחת לנקודת השבירה.",
      ],
      passingScore: 5,
    },
    xpReward: 35,
    order: 18,
  },
  {
    id: "les-19",
    stageId: "stage-04",
    number: 19,
    title: "דגלים ומשולשונים",
    titleEnglish: "Flags & Pennants",
    estimatedMinutes: 15,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "דגלים ומשולשונים הם תבניות המשך (Continuation Patterns) שמופיעות אחרי תנועה חזקה וחדה. הם מייצגים הפוגה קצרה — כמו מנוחה באמצע ריצה — לפני שהמחיר ממשיך באותו כיוון. אלה מהתבניות הכי פופולריות בין סוחרי יום.",
      },
      {
        type: "term",
        content:
          "מוט הדגל (Flagpole) — התנועה החזקה והחדה שקורית לפני הדגל. זו עליה (או ירידה) מהירה עם ווליום גבוה. ככל שהמוט חזק יותר, הפריצה צפויה להיות חזקה יותר.",
        termEnglish: "Flagpole",
      },
      {
        type: "term",
        content:
          "דגל שורי (Bull Flag) — אחרי עליה חדה, המחיר נכנס לתעלה יורדת מתונה. זה נראה כמו דגל על מוט. המחיר נח קצת, ואז פורץ למעלה וממשיך לעלות.",
        termEnglish: "Bull Flag",
      },
      {
        type: "term",
        content:
          "משולשון (Pennant) — דומה לדגל, אבל במקום תעלה מקבילה, המחיר מתכנס לנקודה כמו משולש קטן. גם הוא מופיע אחרי תנועה חדה ומסמן המשך.",
        termEnglish: "Pennant",
      },
      {
        type: "list",
        content: "איך סוחרים דגל שורי:",
        items: [
          "1. מזהים תנועה חדה למעלה (המוט) — עליה של 5%+ עם ווליום גבוה",
          "2. המחיר נכנס לתיקון מתון — ירידה איטית בתעלה צרה (הדגל)",
          "3. הווליום יורד משמעותית במהלך הדגל — זה סימן טוב",
          "4. כשהמחיר פורץ מעל הגבול העליון של הדגל עם ווליום — נכנסים!",
          "5. יעד רווח: אורך המוט, מנקודת הפריצה",
          "6. סטופ לוס: מתחת לגבול התחתון של הדגל",
        ],
      },
      {
        type: "highlight",
        content:
          "דגלים עובדים הכי טוב כשהתיקון (הדגל עצמו) מתקן 30-50% מאורך המוט. אם התיקון עמוק מדי (מעל 60%) — זה כנראה לא דגל אלא היפוך מגמה.",
      },
      {
        type: "warning",
        content:
          "דגל אמיתי נמשך 5-15 נרות בלבד. אם ה\"דגל\" נמשך 30-40 נרות, זו כנראה לא תבנית דגל — זה פשוט תנועה צידית. אל תכריח את התבנית.",
      },
      {
        type: "tip",
        content:
          "טריק מעשי: חפש דגלים בשעה הראשונה של המסחר. כשמניה פותחת עם גאפ גדול למעלה (המוט), נכנסת לתיקון קצר (הדגל), ואז פורצת — זה סטאפ מנצח.",
      },
    ],
    chartDemo: {
      title: "דגל שורי — Bull Flag",
      description:
        "שים לב למבנה: מוט חזק למעלה (8 נרות ראשונים), ואז תעלה יורדת מתונה (הדגל). כשהמחיר פורץ מהדגל למעלה — הוא ממשיך באותו כיוון.",
      chartData: generateBullFlagPattern(),
      annotations: [
        { type: "trend-line", fromIndex: 0, fromPrice: 140, toIndex: 7, toPrice: 152, label: "מוט הדגל (Flagpole)" },
        { type: "label", fromIndex: 4, priceLevel: 147, label: "מוט — עליה חדה" },
        { type: "trend-line", fromIndex: 8, fromPrice: 153, toIndex: 17, toPrice: 150, label: "גבול עליון של הדגל" },
        { type: "trend-line", fromIndex: 8, fromPrice: 151, toIndex: 17, toPrice: 149, label: "גבול תחתון של הדגל" },
        { type: "label", fromIndex: 13, priceLevel: 151, label: "הדגל — תיקון מתון" },
        { type: "arrow-up", fromIndex: 19, priceLevel: 153, label: "פריצה!" },
        { type: "entry-marker", fromIndex: 18, priceLevel: 151, label: "כניסה — פריצת הדגל" },
        { type: "exit-marker", fromIndex: 24, priceLevel: 162, label: "יעד — אורך המוט" },
      ],
    },
    exercise: {
      id: "ex-19",
      instructions:
        "הגרף מציג דגל שורי (Bull Flag). זהה את המוט ואת הדגל. סמן נקודת כניסה (Entry) כשהמחיר פורץ מהדגל למעלה, וסמן Stop Loss מתחת לגבול התחתון של הדגל.",
      chartData: generateBullFlagPattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 18, priceLevel: 151, tolerance: 2, indexTolerance: 3 },
        { type: "stop-loss", candleIndex: 15, priceLevel: 148.5, tolerance: 2, indexTolerance: 5 },
      ],
      hints: [
        "המוט הוא 8 הנרות הראשונים (עליה חדה מ-$140 ל-$152). הדגל הוא התעלה היורדת המתונה (נרות 8-17). כניסה כשהמחיר פורץ מעל $151. סטופ לוס מתחת לנקודה הנמוכה של הדגל.",
      ],
      passingScore: 5,
    },
    xpReward: 35,
    order: 19,
  },
  {
    id: "les-20",
    stageId: "stage-04",
    number: 20,
    title: "כוס וידית",
    titleEnglish: "Cup & Handle",
    estimatedMinutes: 15,
    difficulty: "advanced",
    theory: [
      {
        type: "text",
        content:
          "כוס וידית (Cup & Handle) היא תבנית המשך שורית (bullish continuation) שנראית בדיוק כמו כוס תה עם ידית. היא מסמנת שהמחיר עבר תיקון מעוגל ועכשיו מוכן להמשיך לעלות. התבנית הזו פותחה על ידי וויליאם אוניל, מייסד IBD.",
      },
      {
        type: "term",
        content:
          "הכוס (Cup) — צורה מעוגלת כמו U (לא V!). המחיר יורד בהדרגה, מגיע לתחתית, ועולה בהדרגה חזרה לגובה ההתחלה. הצדדים צריכים להיות בערך באותו גובה.",
        termEnglish: "Cup",
      },
      {
        type: "term",
        content:
          "הידית (Handle) — תיקון קטן שקורה אחרי שהמחיר עולה חזרה לגובה ההתחלה. הידית היא ירידה מתונה וקצרה — כמו דגל קטן. היא לא צריכה לרדת יותר מ-50% מעומק הכוס.",
        termEnglish: "Handle",
      },
      {
        type: "term",
        content:
          "שפת הכוס (Rim) — הגובה שממנו הכוס התחילה וסיימה. זו רמת ההתנגדות שהמחיר צריך לשבור. כשהידית מסתיימת והמחיר פורץ מעל שפת הכוס — זו נקודת הכניסה.",
        termEnglish: "Rim / Lip",
      },
      {
        type: "list",
        content: "מאפיינים של כוס וידית איכותית:",
        items: [
          "1. הכוס בצורת U — לא V חד. עומק של 12-35% מהמחיר",
          "2. שני צידי הכוס בערך באותו גובה (שפה ימנית יכולה להיות קצת נמוכה יותר)",
          "3. הידית קצרה — 5-10 נרות מקסימום",
          "4. הידית לא יורדת מתחת למחצית עומק הכוס",
          "5. הווליום יורד בידית ועולה בפריצה",
          "6. יעד הרווח: עומק הכוס, מנקודת הפריצה",
        ],
      },
      {
        type: "highlight",
        content:
          "כוס וידית היא אחת התבניות עם שיעור ההצלחה הגבוה ביותר — כ-65% אחוזי הצלחה. היא עובדת הכי טוב כשהשוק הכללי במגמת עלייה ויש ווליום גבוה בפריצה.",
      },
      {
        type: "warning",
        content:
          "היזהר מכוס בצורת V — תיקון חד מדי ועליה חדה מדי. כוס אמיתית היא מעוגלת ולוקחת זמן. גם ידית שיורדת יותר מ-50% מעומק הכוס — סימן חולשה.",
      },
      {
        type: "tip",
        content:
          "שיטה פרקטית: כשאתה מזהה כוס שהושלמה (המחיר חזר לגובה ההתחלה), שים התראה מעל שפת הכוס. כשהידית נוצרת והמחיר פורץ — אתה מוכן.",
      },
    ],
    chartDemo: {
      title: "תבנית כוס וידית",
      description:
        "שים לב לצורת ה-U: ירידה הדרגתית, תחתית מעוגלת, ועליה חזרה. אחרי שהמחיר חזר לשפת הכוס, הוא נכנס לתיקון קטן (הידית), ואז פורץ למעלה.",
      chartData: generateCupAndHandlePattern(),
      annotations: [
        { type: "resistance-line", priceLevel: 165, label: "שפת הכוס (Rim) — $165" },
        { type: "label", fromIndex: 3, priceLevel: 166, label: "שפה שמאלית" },
        { type: "label", fromIndex: 19, priceLevel: 158.5, label: "תחתית הכוס" },
        { type: "label", fromIndex: 32, priceLevel: 166, label: "שפה ימנית" },
        { type: "trend-line", fromIndex: 6, fromPrice: 165, toIndex: 19, toPrice: 158, label: "צד שמאל של הכוס" },
        { type: "trend-line", fromIndex: 19, fromPrice: 158, toIndex: 32, toPrice: 165, label: "צד ימין של הכוס" },
        { type: "label", fromIndex: 36, priceLevel: 164, label: "הידית" },
        { type: "entry-marker", fromIndex: 39, priceLevel: 165.5, label: "כניסה — פריצת שפת הכוס" },
        { type: "exit-marker", fromIndex: 43, priceLevel: 172, label: "יעד — עומק הכוס ($7)" },
      ],
    },
    exercise: {
      id: "ex-20",
      instructions:
        "הגרף מציג תבנית כוס וידית. זהה את שפת הכוס, את הידית, ואת נקודת הפריצה. סמן נקודת כניסה (Entry) כשהמחיר פורץ מעל שפת הכוס, ויעד רווח (Take Profit) במרחק שווה לעומק הכוס.",
      chartData: generateCupAndHandlePattern(),
      expectedMarks: [
        { type: "entry", candleIndex: 39, priceLevel: 165.5, tolerance: 2, indexTolerance: 4 },
        { type: "take-profit", candleIndex: 43, priceLevel: 172, tolerance: 3, indexTolerance: 5 },
      ],
      hints: [
        "שפת הכוס נמצאת ב-$165. תחתית הכוס בערך ב-$158 (עומק של $7). הידית היא התיקון הקצר אחרי נר 32. כניסה מעל $165. יעד: $165 + $7 = $172.",
      ],
      passingScore: 5,
    },
    xpReward: 35,
    order: 20,
  },
];
