"use client";

import { useRouter } from "next/navigation";
import { STAGES, getTotalLessonCount } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";
import { getXPProgress } from "@/lib/xp-calculator";

export default function HomePage() {
  const router = useRouter();
  const hydrated = useHydration();
  const { progress, getCompletedLessonCount } = useProgressStore();

  if (!hydrated) return <div className="min-h-screen flex items-center justify-center text-xl">טוען...</div>;

  const completedLessons = getCompletedLessonCount();
  const totalLessons = getTotalLessonCount();
  const overallPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const xpProgress = getXPProgress(progress.xp);

  const nextLesson = (() => {
    for (const stage of STAGES) {
      for (const lesson of stage.lessons) {
        if (!progress.completedLessons[lesson.id]?.completedAt) {
          return { stage, lesson };
        }
      }
    }
    return null;
  })();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="section-darkest p-8 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">📈 מדריך מסחר יומי</h1>
          <p className="text-xl text-white/60 mb-8">
            למד Day Trading מאפס — 35 שיעורים עם גרפים אינטראקטיביים, תרגילים ופידבק
          </p>

          {completedLessons === 0 ? (
            <button
              onClick={() => router.push("/learn/stage-01/les-01")}
              className="btn-yellow text-xl px-8 py-4"
            >
              התחל ללמוד 🚀
            </button>
          ) : nextLesson ? (
            <button
              onClick={() => router.push(`/learn/${nextLesson.stage.id}/${nextLesson.lesson.id}`)}
              className="btn-yellow text-xl px-8 py-4"
            >
              המשך — שיעור {nextLesson.lesson.number}: {nextLesson.lesson.title}
            </button>
          ) : (
            <p className="text-2xl text-white font-bold">🎉 סיימת את כל השיעורים!</p>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-3xl mx-auto p-6 -mt-6">
        <div className="card-brutalist p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-[var(--color-primary)]">{completedLessons}</p>
              <p className="text-base text-[var(--color-text-secondary)]">שיעורים הושלמו</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--color-accent)]">{progress.xp}</p>
              <p className="text-base text-[var(--color-text-secondary)]">XP</p>
            </div>
            <div>
              <p className="text-3xl font-bold" style={{ color: "var(--color-success)" }}>
                {progress.level}
              </p>
              <p className="text-base text-[var(--color-text-secondary)]">רמה</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--color-warning)]">{progress.currentStreak}</p>
              <p className="text-base text-[var(--color-text-secondary)]">ימים ברצף</p>
            </div>
          </div>

          {/* XP bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-[var(--color-text-muted)] mb-1">
              <span>רמה {progress.level}</span>
              <span>{xpProgress.current}/{xpProgress.needed} XP</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${xpProgress.percent}%` }} />
            </div>
          </div>

          {/* Overall progress */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-[var(--color-text-muted)] mb-1">
              <span>התקדמות כללית</span>
              <span>{completedLessons}/{totalLessons} שיעורים ({overallPercent}%)</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${overallPercent}%`, backgroundColor: "var(--color-success)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Quick navigation */}
      <div className="max-w-3xl mx-auto px-6 pb-8 space-y-3">
        <h2 className="text-2xl font-bold">שלבי הקורס</h2>
        {STAGES.map((stage) => {
          const stageCompleted = stage.lessons.filter((l) =>
            progress.completedLessons[l.id]?.completedAt
          ).length;
          const stageTotal = stage.lessons.length;
          const stagePercent = stageTotal > 0 ? Math.round((stageCompleted / stageTotal) * 100) : 0;

          return (
            <button
              key={stage.id}
              onClick={() => router.push(`/learn/${stage.id}`)}
              className="card-brutalist w-full text-right p-4 flex items-center gap-4"
              style={{ opacity: stageTotal === 0 ? 0.5 : 1 }}
              disabled={stageTotal === 0}
            >
              <span className="text-2xl">{stage.icon}</span>
              <div className="flex-1">
                <p className="text-lg font-bold">
                  שלב {stage.order}: {stage.title}
                  {stagePercent === 100 && <span className="check-complete mr-2">✓</span>}
                </p>
                {stageTotal > 0 && (
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {stageCompleted}/{stageTotal} שיעורים
                  </p>
                )}
                {stageTotal === 0 && (
                  <p className="text-sm text-[var(--color-text-muted)]">בקרוב</p>
                )}
              </div>
            </button>
          );
        })}

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button onClick={() => router.push("/learn")} className="btn-outline flex-1 text-base">
            📋 סילבוס מלא
          </button>
          <button onClick={() => router.push("/dashboard")} className="btn-outline flex-1 text-base">
            📊 לוח בקרה
          </button>
          <button onClick={() => router.push("/simulator")} className="btn-outline flex-1 text-base">
            🎮 סימולטור מסחר
          </button>
          <button onClick={() => router.push("/glossary")} className="btn-outline flex-1 text-base">
            📖 מילון מונחים
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="section-dark p-6 text-center">
        <p className="text-white/40 text-sm">© {new Date().getFullYear()} · All rights reserved</p>
      </footer>
    </div>
  );
}
