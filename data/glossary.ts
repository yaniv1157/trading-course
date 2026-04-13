export interface GlossaryTerm {
  term: string;
  english: string;
  definition: string;
  relatedLesson?: number;
}

export const GLOSSARY: GlossaryTerm[] = [
  { term: "מניה", english: "Stock / Share", definition: "חלק בבעלות של חברה ציבורית", relatedLesson: 1 },
  { term: "בורסה", english: "Stock Exchange", definition: "המקום שבו קונים ומוכרים מניות", relatedLesson: 1 },
  { term: "ברוקר", english: "Broker", definition: "חברה שמאפשרת לך לסחור", relatedLesson: 1 },
  { term: "מסחר יומי", english: "Day Trading", definition: "קנייה ומכירה באותו יום", relatedLesson: 1 },
  { term: "נר יפני", english: "Candlestick", definition: "ייצוג ויזואלי של מחיר בתקופת זמן", relatedLesson: 3 },
  { term: "פתיחה", english: "Open", definition: "מחיר הפתיחה של נר", relatedLesson: 3 },
  { term: "סגירה", english: "Close", definition: "מחיר הסגירה של נר", relatedLesson: 3 },
  { term: "גבוה", english: "High", definition: "המחיר הגבוה ביותר בתקופה", relatedLesson: 3 },
  { term: "נמוך", english: "Low", definition: "המחיר הנמוך ביותר בתקופה", relatedLesson: 3 },
  { term: "גוף", english: "Body", definition: "החלק הרחב של הנר — בין Open ל-Close", relatedLesson: 3 },
  { term: "פתילה", english: "Wick / Shadow", definition: "הקווים הדקים מעל ומתחת לגוף", relatedLesson: 3 },
  { term: "תמיכה", english: "Support", definition: "רמת מחיר שהמניה נוטה לקפוץ ממנה למעלה", relatedLesson: 4 },
  { term: "התנגדות", english: "Resistance", definition: "רמת מחיר שהמניה נוטה לקפוץ ממנה למטה", relatedLesson: 4 },
  { term: "מגמה", english: "Trend", definition: "הכיוון הכללי של תנועת המחיר", relatedLesson: 5 },
  { term: "מגמת עלייה", english: "Uptrend", definition: "שיאים גבוהים יותר ושפלים גבוהים יותר", relatedLesson: 5 },
  { term: "מגמת ירידה", english: "Downtrend", definition: "שיאים נמוכים יותר ושפלים נמוכים יותר", relatedLesson: 5 },
  { term: "ווליום", english: "Volume", definition: "כמות המניות שנסחרו בתקופה", relatedLesson: 2 },
  { term: "Timeframe", english: "Timeframe", definition: "טווח הזמן שכל נר מייצג", relatedLesson: 2 },
  { term: "ממוצע נע", english: "Moving Average (MA)", definition: "קו שמחשב ממוצע מחירים", relatedLesson: 6 },
  { term: "Stop Loss", english: "Stop Loss", definition: "הוראה אוטומטית למכור כדי להגביל הפסד", relatedLesson: 31 },
  { term: "Take Profit", english: "Take Profit", definition: "הוראה אוטומטית למכור כדי לנעול רווח", relatedLesson: 31 },
  { term: "יחס סיכון/סיכוי", english: "Risk/Reward Ratio", definition: "היחס בין ההפסד הפוטנציאלי לרווח הפוטנציאלי", relatedLesson: 31 },
  { term: "VWAP", english: "Volume Weighted Average Price", definition: "ממוצע מחיר משוקלל לפי ווליום — הקו הכי חשוב ל-Day Trader", relatedLesson: 9 },
];
