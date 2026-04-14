import type { Stage } from "@/types/curriculum";
import { stage01Lessons } from "./stages/stage-01-basics";
import { stage02Lessons } from "./stages/stage-02-technical";
import { stage03Lessons } from "./stages/stage-03-candle-patterns";
import { stage04Lessons } from "./stages/stage-04-chart-patterns";
import { stage05Lessons } from "./stages/stage-05-strategies";
import { stage06Lessons } from "./stages/stage-06-risk-psychology";
import { stage07Lessons } from "./stages/stage-07-professional-prep";
import { stage08Lessons } from "./stages/stage-08-advanced-daytrading";
import { stage09Lessons } from "./stages/stage-09-swing-trading";

export const STAGES: Stage[] = [
  {
    id: "stage-01",
    title: "יסודות",
    titleEnglish: "Basics",
    description: "מניות, בורסה, גרפים, נרות יפניים, תמיכה והתנגדות, מגמות",
    icon: "📚",
    color: "#D4F0A8",
    lessons: stage01Lessons,
    order: 1,
    difficulty: "easy",
  },
  {
    id: "stage-02",
    title: "כלים טכניים",
    titleEnglish: "Technical Tools",
    description: "ממוצעים נעים, ווליום, RSI, VWAP, MACD, Bollinger Bands",
    icon: "🔧",
    color: "#C8B6FF",
    lessons: stage02Lessons,
    order: 2,
    difficulty: "medium",
  },
  {
    id: "stage-03",
    title: "דפוסי נרות",
    titleEnglish: "Candle Patterns",
    description: "Doji, Hammer, Engulfing, Morning Star, תבניות המשך",
    icon: "🕯️",
    color: "#FFB3B3",
    lessons: stage03Lessons,
    order: 3,
    difficulty: "medium",
  },
  {
    id: "stage-04",
    title: "תבניות גרפיות",
    titleEnglish: "Chart Patterns",
    description: "Double Top/Bottom, Head & Shoulders, Triangles, Flags, Cup & Handle",
    icon: "📐",
    color: "#FFD700",
    lessons: stage04Lessons,
    order: 4,
    difficulty: "advanced",
  },
  {
    id: "stage-05",
    title: "אסטרטגיות Day Trading",
    titleEnglish: "Day Trading Strategies",
    description: "ORB, VWAP Bounce, Bull Flag, Gap & Go, Reversal ועוד",
    icon: "🎯",
    color: "#FF8C00",
    lessons: stage05Lessons,
    order: 5,
    difficulty: "advanced",
  },
  {
    id: "stage-06",
    title: "ניהול סיכונים ופסיכולוגיה",
    titleEnglish: "Risk Management & Psychology",
    description: "Stop Loss, Position Sizing, פסיכולוגיה, יומן מסחר, תוכנית מסחר",
    icon: "🧠",
    color: "#E91C11",
    lessons: stage06Lessons,
    order: 6,
    difficulty: "professional",
  },
  {
    id: "stage-07",
    title: "הכנה מקצועית",
    titleEnglish: "Professional Preparation",
    description: "Pre-market, סקאנר, Float, Short Interest, SPY/QQQ, סוגי פקודות, חוק PDT",
    icon: "🎓",
    color: "#00BCD4",
    lessons: stage07Lessons,
    order: 7,
    difficulty: "advanced",
  },
  {
    id: "stage-08",
    title: "אסטרטגיות Day Trading מתקדמות",
    titleEnglish: "Advanced Day Trading Strategies",
    description: "Flat Top, HOD Break, Pre-market High, Volume Surge, Power Hour, Parabolic Fade",
    icon: "⚡",
    color: "#FF5722",
    lessons: stage08Lessons,
    order: 8,
    difficulty: "advanced",
  },
  {
    id: "stage-09",
    title: "Swing Trading שבועי",
    titleEnglish: "Weekly Swing Trading",
    description: "פריצת Resistance, Pullback ל-MA, Earnings Gap, Breakout Retest, ניהול עסקה",
    icon: "📈",
    color: "#4CAF50",
    lessons: stage09Lessons,
    order: 9,
    difficulty: "professional",
  },
];

export function getStageById(id: string): Stage | undefined {
  return STAGES.find((s) => s.id === id);
}

export function getLessonById(lessonId: string): { stage: Stage; lesson: (typeof STAGES)[0]["lessons"][0] } | undefined {
  for (const stage of STAGES) {
    const lesson = stage.lessons.find((l) => l.id === lessonId);
    if (lesson) return { stage, lesson };
  }
  return undefined;
}

export function getNextLesson(currentLessonId: string): { stageId: string; lessonId: string } | null {
  const allLessons = STAGES.flatMap((s) => s.lessons.map((l) => ({ stageId: s.id, lessonId: l.id })));
  const currentIndex = allLessons.findIndex((l) => l.lessonId === currentLessonId);
  if (currentIndex === -1 || currentIndex === allLessons.length - 1) return null;
  return allLessons[currentIndex + 1];
}

export function getTotalLessonCount(): number {
  return STAGES.reduce((sum, s) => sum + s.lessons.length, 0);
}
