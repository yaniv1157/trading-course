"use client";

import { useState } from "react";

const TRADING_GLOSSARY: Record<string, string> = {
  // Indicators
  "RSI": "מדד עוצמה יחסית (0-100). מעל 70 = קנוי יתר, מתחת 30 = מכור יתר. משמש לזיהוי היפוכי מגמה.",
  "MACD": "הפרש בין שני ממוצעים נעים (EMA 12 ו-EMA 26). חצייה של הקו מעל אפס = איתות קנייה.",
  "VWAP": "מחיר ממוצע משוקלל לפי נפח המסחר. קו ייחוס מרכזי לסוחרי יום — מעל VWAP = חזק, מתחת = חלש.",
  "EMA": "ממוצע נע מעריכי — נותן משקל גדול יותר לנרות האחרונים. מגיב מהר יותר מ-SMA.",
  "SMA": "ממוצע נע פשוט — ממוצע של מחירי סגירה בתקופה. קו מגמה בסיסי.",
  "ATR": "טווח ממוצע אמיתי — מודד את תנודתיות המניה. גבוה = תנודתי, נמוך = שקט.",
  "Bollinger Bands": "שלושה קווים סביב ממוצע נע. כשהמחיר נוגע בפס העליון = קנוי יתר, בתחתון = מכור יתר.",
  "Fibonacci": "רמות חשובות (23.6%, 38.2%, 50%, 61.8%) שבהן המחיר נוטה להיעצר ולהתהפך.",

  // Patterns
  "Doji": "נר שבו מחיר הפתיחה והסגירה כמעט זהים. מסמל אי-ודאות וייתכן היפוך מגמה.",
  "Hammer": "נר עם צל תחתון ארוך וגוף קצר בחלק העליון. איתות קנייה אחרי ירידה.",
  "Engulfing": "נר שבולע את הנר הקודם לגמרי. ביעולי עלייה = איתות קנייה, ביעולי ירידה = איתות מכירה.",
  "Cup and Handle": "תבנית כוס-ידית: ירידה עגולה, עלייה חזרה, עצירה קצרה (הידית), ואז פריצה. איתות קנייה חזק.",
  "Bull Flag": "עמוד עלייה חזק ואחריו תיקון צדדי/שלילי מתון. בפריצה מהדגל — כניסה.",
  "Head and Shoulders": "ראש וכתפיים: שיא שמאל, שיא גבוה יותר (הראש), שיא ימין נמוך יותר. איתות היפוך שלילי.",

  // Strategies
  "ORB": "Opening Range Breakout — פריצת טווח 15 הדקות הראשונות. אסטרטגיית Day Trading נפוצה.",
  "Gap and Go": "מניה שנפתחת עם גאפ גדול ממשיכה באותו כיוון — אסטרטגיית כניסה בשיא ה-Pre-market.",
  "Parabolic": "עלייה מהירה מאוד בשיפוע חד. סוחרים מחפשים להיכנס לשורט כשהמניה 'שוברת' את העלייה.",
  "Power Hour": "שעת המסחר האחרונה (15:00-16:00). נפח גבוה ותנועות חדות — הזדמנויות Fade.",

  // Terms
  "Stop Loss": "פקודת הגנה שמוכרת אוטומטית אם המחיר יורד מרמה מסוימת. שומרת על ההון.",
  "Take Profit": "פקודת מכירה אוטומטית ברמת רווח מוגדרת מראש.",
  "Float": "מספר המניות הזמינות למסחר ציבורי. Float נמוך (מתחת 10M) = תנודתיות גבוהה.",
  "Short Interest": "אחוז מניות שמוחזקות בשורט. גבוה מ-20% = פוטנציאל לSqueeze.",
  "Short Squeeze": "כשמניה עולה בחדות וסוחרי שורט נאלצים לכסות — מה שמאיץ את העלייה.",
  "PDT": "Pattern Day Trader — חוק SEC: מי שעושה 4+ עסקאות בתוך 5 ימים צריך $25,000 בחשבון.",
  "Pre-market": "מסחר לפני שעות הפתיחה הרגילות (04:00-09:30 EST). נפח נמוך אך חשוב לזיהוי גאפים.",
  "Support": "רמת תמיכה — רמת מחיר שבה הקונים מתחזקים ועוצרים ירידה.",
  "Resistance": "רמת התנגדות — רמת מחיר שבה המוכרים מתחזקים ועוצרים עלייה.",
  "Breakout": "פריצה מעל רמת התנגדות חשובה עם נפח גבוה — איתות המשך עלייה.",
  "Pullback": "תיקון קטן כנגד המגמה הראשית. הזדמנות כניסה בכיוון המגמה.",
  "HOD": "High of Day — השיא היומי. פריצה מעל HOD = איתות כניסה מרכזי.",
  "R:R": "יחס סיכון-תגמול. 1:2 = על כל שקל סיכון מצפים ל-2 שקלים רווח. המינימום המומלץ.",
  "Catalyst": "חדשות או אירוע שגורם לתנועה גדולה. FDA, רווחים, הכרזה — דלק לגאפ.",
};

interface TermTooltipProps {
  term: string;
  termEnglish?: string;
}

export function TermTooltip({ term, termEnglish }: TermTooltipProps) {
  const [open, setOpen] = useState(false);

  const lookupKey = termEnglish ?? term;
  const definition = TRADING_GLOSSARY[lookupKey] ?? TRADING_GLOSSARY[term];

  return (
    <div className="relative inline-block">
      <div
        className="bg-purple-50 border border-purple-200 rounded-lg p-4 cursor-pointer transition-colors hover:bg-purple-100 select-none"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-bold text-lg text-purple-900">
            {term}
            {termEnglish && (
              <span className="ltr-inline text-purple-600 font-normal mr-2 text-base">
                ({termEnglish})
              </span>
            )}
          </p>
          <span
            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-transform"
            style={{
              background: open ? "var(--color-primary)" : "rgba(88, 28, 135, 0.12)",
              color: open ? "white" : "var(--color-primary)",
              transform: open ? "rotate(45deg)" : "rotate(0deg)",
            }}
          >
            {open ? "×" : "?"}
          </span>
        </div>

        {open && definition && (
          <div
            className="mt-3 pt-3 text-base leading-relaxed"
            style={{ borderTop: "1px solid rgba(88,28,135,0.15)", color: "#3b0764" }}
            onClick={(e) => e.stopPropagation()}
          >
            💡 {definition}
          </div>
        )}
        {open && !definition && (
          <div
            className="mt-3 pt-3 text-sm text-purple-500"
            style={{ borderTop: "1px solid rgba(88,28,135,0.15)" }}
          >
            הגדרה מפורטת זמינה במילון המונחים
          </div>
        )}
      </div>
    </div>
  );
}
