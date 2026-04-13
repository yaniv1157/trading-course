import type { UserMark } from "./chart";

export interface LessonCompletion {
  lessonId: string;
  completedAt: string;
  theoryRead: boolean;
  chartDemoViewed: boolean;
  exerciseScore: number;
  exerciseAttempts: number;
  feedbackViewed: boolean;
  xpEarned: number;
}

export interface ExerciseResult {
  lessonId: string;
  marks: UserMark[];
  score: number;
  completedAt: string;
}

export interface UserPreferences {
  theme: "light" | "dark";
}

export interface QuizResult {
  score: number;
  total: number;
  completedAt: string;
  attempts: number;
}

export interface UserProgress {
  userId: string;
  displayName: string;
  xp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;
  completedLessons: Record<string, LessonCompletion>;
  exerciseResults: Record<string, ExerciseResult>;
  quizResults: Record<string, QuizResult>;
  badges: string[];
  preferences: UserPreferences;
  createdAt: string;
  totalTimeMinutes: number;
}
