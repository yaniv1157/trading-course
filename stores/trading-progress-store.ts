"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserProgress, LessonCompletion, ExerciseResult, QuizResult } from "@/types/progress";
import type { UserMark } from "@/types/chart";
import { getLevelForXP, calculateStreak, getTodayDateString } from "@/lib/xp-calculator";

function generateUserId(): string {
  return `trader_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const DEFAULT_PROGRESS: UserProgress = {
  userId: "",
  displayName: "",
  xp: 0,
  level: 1,
  currentStreak: 0,
  longestStreak: 0,
  lastActivityDate: "",
  completedLessons: {},
  exerciseResults: {},
  quizResults: {},
  badges: [],
  preferences: { theme: "dark" },
  createdAt: "",
  totalTimeMinutes: 0,
};

interface TradingProgressStore {
  progress: UserProgress;
  initialized: boolean;

  initUser: (displayName: string) => void;
  markTheoryRead: (lessonId: string) => void;
  markChartDemoViewed: (lessonId: string) => void;
  submitExercise: (lessonId: string, marks: UserMark[], score: number) => void;
  completeLesson: (lessonId: string, totalXP: number) => void;
  addXP: (amount: number) => void;
  recordActivity: () => void;
  awardBadge: (badgeId: string) => void;
  submitQuizResult: (stageId: string, score: number, total: number) => void;
  getQuizResult: (stageId: string) => QuizResult | null;
  resetProgress: () => void;

  isLessonCompleted: (lessonId: string) => boolean;
  isTheoryRead: (lessonId: string) => boolean;
  isChartDemoViewed: (lessonId: string) => boolean;
  getExerciseScore: (lessonId: string) => number | null;
  getCompletedLessonCount: () => number;
  getStageLessonProgress: (lessonIds: string[]) => number;
}

export const useProgressStore = create<TradingProgressStore>()(
  persist(
    (set, get) => ({
      progress: DEFAULT_PROGRESS,
      initialized: false,

      initUser: (displayName: string) => {
        const state = get();
        if (state.progress.userId) return;
        set({
          progress: {
            ...DEFAULT_PROGRESS,
            userId: generateUserId(),
            displayName,
            createdAt: new Date().toISOString(),
          },
          initialized: true,
        });
      },

      markTheoryRead: (lessonId: string) => {
        set((state) => {
          const existing = state.progress.completedLessons[lessonId];
          return {
            progress: {
              ...state.progress,
              completedLessons: {
                ...state.progress.completedLessons,
                [lessonId]: {
                  lessonId,
                  completedAt: existing?.completedAt ?? "",
                  theoryRead: true,
                  chartDemoViewed: existing?.chartDemoViewed ?? false,
                  exerciseScore: existing?.exerciseScore ?? 0,
                  exerciseAttempts: existing?.exerciseAttempts ?? 0,
                  feedbackViewed: existing?.feedbackViewed ?? false,
                  xpEarned: existing?.xpEarned ?? 0,
                },
              },
            },
          };
        });
      },

      markChartDemoViewed: (lessonId: string) => {
        set((state) => {
          const existing = state.progress.completedLessons[lessonId];
          return {
            progress: {
              ...state.progress,
              completedLessons: {
                ...state.progress.completedLessons,
                [lessonId]: {
                  lessonId,
                  completedAt: existing?.completedAt ?? "",
                  theoryRead: existing?.theoryRead ?? false,
                  chartDemoViewed: true,
                  exerciseScore: existing?.exerciseScore ?? 0,
                  exerciseAttempts: existing?.exerciseAttempts ?? 0,
                  feedbackViewed: existing?.feedbackViewed ?? false,
                  xpEarned: existing?.xpEarned ?? 0,
                },
              },
            },
          };
        });
      },

      submitExercise: (lessonId: string, marks: UserMark[], score: number) => {
        set((state) => {
          const existing = state.progress.completedLessons[lessonId];
          const result: ExerciseResult = {
            lessonId,
            marks,
            score,
            completedAt: new Date().toISOString(),
          };
          return {
            progress: {
              ...state.progress,
              completedLessons: {
                ...state.progress.completedLessons,
                [lessonId]: {
                  lessonId,
                  completedAt: existing?.completedAt ?? "",
                  theoryRead: existing?.theoryRead ?? false,
                  chartDemoViewed: existing?.chartDemoViewed ?? false,
                  exerciseScore: Math.max(score, existing?.exerciseScore ?? 0),
                  exerciseAttempts: (existing?.exerciseAttempts ?? 0) + 1,
                  feedbackViewed: existing?.feedbackViewed ?? false,
                  xpEarned: existing?.xpEarned ?? 0,
                },
              },
              exerciseResults: {
                ...state.progress.exerciseResults,
                [lessonId]: result,
              },
            },
          };
        });
      },

      completeLesson: (lessonId: string, totalXP: number) => {
        set((state) => {
          const existing = state.progress.completedLessons[lessonId];
          return {
            progress: {
              ...state.progress,
              completedLessons: {
                ...state.progress.completedLessons,
                [lessonId]: {
                  ...existing,
                  lessonId,
                  completedAt: new Date().toISOString(),
                  theoryRead: true,
                  chartDemoViewed: true,
                  exerciseScore: existing?.exerciseScore ?? 10,
                  exerciseAttempts: existing?.exerciseAttempts ?? 1,
                  feedbackViewed: true,
                  xpEarned: totalXP,
                },
              },
            },
          };
        });
        get().addXP(totalXP);
        get().recordActivity();
      },

      addXP: (amount: number) => {
        set((state) => {
          const newXP = state.progress.xp + amount;
          return {
            progress: {
              ...state.progress,
              xp: newXP,
              level: getLevelForXP(newXP),
            },
          };
        });
      },

      recordActivity: () => {
        set((state) => {
          const { newStreak, isNewDay } = calculateStreak(
            state.progress.lastActivityDate,
            state.progress.currentStreak
          );
          if (!isNewDay) return state;
          return {
            progress: {
              ...state.progress,
              currentStreak: newStreak,
              longestStreak: Math.max(newStreak, state.progress.longestStreak),
              lastActivityDate: getTodayDateString(),
            },
          };
        });
      },

      awardBadge: (badgeId: string) => {
        set((state) => {
          if (state.progress.badges.includes(badgeId)) return state;
          return {
            progress: {
              ...state.progress,
              badges: [...state.progress.badges, badgeId],
            },
          };
        });
      },

      submitQuizResult: (stageId: string, score: number, total: number) => {
        set((state) => {
          const existing = state.progress.quizResults[stageId];
          const newResult: QuizResult = {
            score: Math.max(score, existing?.score ?? 0),
            total,
            completedAt: new Date().toISOString(),
            attempts: (existing?.attempts ?? 0) + 1,
          };
          return {
            progress: {
              ...state.progress,
              quizResults: {
                ...state.progress.quizResults,
                [stageId]: newResult,
              },
            },
          };
        });
        const xpForQuiz = Math.round((score / total) * 50);
        get().addXP(xpForQuiz);
        get().recordActivity();
      },

      getQuizResult: (stageId: string) => {
        const result = get().progress.quizResults[stageId];
        return result ?? null;
      },

      resetProgress: () => {
        set({ progress: DEFAULT_PROGRESS, initialized: false });
      },

      isLessonCompleted: (lessonId: string) => {
        return !!get().progress.completedLessons[lessonId]?.completedAt;
      },

      isTheoryRead: (lessonId: string) => {
        return !!get().progress.completedLessons[lessonId]?.theoryRead;
      },

      isChartDemoViewed: (lessonId: string) => {
        return !!get().progress.completedLessons[lessonId]?.chartDemoViewed;
      },

      getExerciseScore: (lessonId: string) => {
        const result = get().progress.exerciseResults[lessonId];
        return result ? result.score : null;
      },

      getCompletedLessonCount: () => {
        return Object.values(get().progress.completedLessons).filter(
          (l) => !!l.completedAt
        ).length;
      },

      getStageLessonProgress: (lessonIds: string[]) => {
        const completed = get().progress.completedLessons;
        return lessonIds.filter((id) => !!completed[id]?.completedAt).length;
      },
    }),
    {
      name: "trading-course-progress",
      version: 1,
    }
  )
);
