"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STAGES, getTotalLessonCount, getLessonById } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";
import { getXPProgress } from "@/lib/xp-calculator";

export default function DashboardPage() {
  const router = useRouter();
  const hydrated = useHydration();
  const { progress, getCompletedLessonCount, getStageLessonProgress, resetProgress } =
    useProgressStore();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        טוען...
      </div>
    );
  }

  const completedCount = getCompletedLessonCount();
  const totalLessons = getTotalLessonCount();
  const xpProgress = getXPProgress(progress.xp);

  // Calculate average exercise score
  const completedLessonEntries = Object.values(progress.completedLessons).filter(
    (l) => !!l.completedAt
  );
  const exerciseScores = completedLessonEntries
    .map((l) => l.exerciseScore)
    .filter((s) => s > 0);
  const averageScore =
    exerciseScores.length > 0
      ? Math.round((exerciseScores.reduce((a, b) => a + b, 0) / exerciseScores.length) * 10) / 10
      : 0;

  // Score distribution
  const scoreDistribution = { low: 0, mid: 0, high: 0, perfect: 0 };
  for (const score of exerciseScores) {
    if (score <= 3) scoreDistribution.low++;
    else if (score <= 6) scoreDistribution.mid++;
    else if (score <= 8) scoreDistribution.high++;
    else scoreDistribution.perfect++;
  }
  const maxDistribution = Math.max(
    scoreDistribution.low,
    scoreDistribution.mid,
    scoreDistribution.high,
    scoreDistribution.perfect,
    1
  );

  // Recent activity - last 5 completed lessons sorted by date
  const recentActivity = completedLessonEntries
    .filter((l) => l.completedAt)
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 5);

  // Per-stage stats
  const stageStats = STAGES.map((stage) => {
    const lessonIds = stage.lessons.map((l) => l.id);
    const completed = getStageLessonProgress(lessonIds);
    const stageScores = stage.lessons
      .map((l) => progress.completedLessons[l.id]?.exerciseScore)
      .filter((s): s is number => s !== undefined && s > 0);
    const avgScore =
      stageScores.length > 0
        ? Math.round((stageScores.reduce((a, b) => a + b, 0) / stageScores.length) * 10) / 10
        : 0;
    const percent = stage.lessons.length > 0 ? Math.round((completed / stage.lessons.length) * 100) : 0;
    return { stage, completed, total: stage.lessons.length, percent, avgScore };
  });

  const handleReset = () => {
    resetProgress();
    setShowResetConfirm(false);
  };

  const formatDate = (isoString: string): string => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleDateString("he-IL", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="section-darkest p-8 pb-10 animate-fadeInUp">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-3">📊 לוח בקרה</h1>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <span className="badge-yellow text-base px-4 py-1">
              רמה {progress.level}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-white/60 text-base">
                {xpProgress.current} / {xpProgress.needed} XP
              </span>
              <div className="w-32 h-2 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${xpProgress.percent}%`,
                    backgroundColor: "var(--color-accent)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto w-full px-4 py-8 flex-1">
        {/* Overall Stats Grid */}
        <section className="mb-10 animate-fadeInUp stagger-1" style={{ opacity: 0 }}>
          <h2 className="text-2xl font-bold mb-5">סטטיסטיקה כללית</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <StatCard
              label="שיעורים שהושלמו"
              value={`${completedCount} / ${totalLessons}`}
              icon="📖"
            />
            <StatCard
              label="ציון ממוצע"
              value={averageScore > 0 ? `${averageScore}` : "—"}
              icon="🎯"
            />
            <StatCard
              label="רצף נוכחי"
              value={`${progress.currentStreak} ימים`}
              icon="🔥"
            />
            <StatCard
              label="רצף שיא"
              value={`${progress.longestStreak} ימים`}
              icon="🏆"
            />
            <StatCard label="סה״כ XP" value={`${progress.xp}`} icon="⚡" />
            <StatCard label="רמה נוכחית" value={`${progress.level}`} icon="📈" />
          </div>
        </section>

        {/* Per-Stage Progress */}
        <section className="mb-10 animate-fadeInUp stagger-2" style={{ opacity: 0 }}>
          <h2 className="text-2xl font-bold mb-5">התקדמות לפי שלב</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stageStats.map(({ stage, completed, total, percent, avgScore }) => (
              <div key={stage.id} className="card-catalog overflow-hidden">
                <div className="card-catalog-strip" style={{ backgroundColor: stage.color }} />
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{stage.icon}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold">{stage.title}</h3>
                      <p className="text-base" style={{ color: "var(--color-text-secondary)" }}>
                        {completed} / {total} שיעורים
                      </p>
                    </div>
                    {avgScore > 0 && (
                      <span className="badge-green text-base">ציון {avgScore}</span>
                    )}
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: stage.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Score Distribution */}
        <section className="mb-10 animate-fadeInUp stagger-3" style={{ opacity: 0 }}>
          <h2 className="text-2xl font-bold mb-5">התפלגות ציונים</h2>
          <div className="card-brutalist p-6">
            {exerciseScores.length === 0 ? (
              <p className="text-center text-base" style={{ color: "var(--color-text-muted)" }}>
                עדיין אין ציונים — התחל לתרגל!
              </p>
            ) : (
              <div className="space-y-4">
                <ScoreBar
                  label="1–3"
                  count={scoreDistribution.low}
                  max={maxDistribution}
                  color="var(--color-error)"
                />
                <ScoreBar
                  label="4–6"
                  count={scoreDistribution.mid}
                  max={maxDistribution}
                  color="var(--color-warning)"
                />
                <ScoreBar
                  label="7–8"
                  count={scoreDistribution.high}
                  max={maxDistribution}
                  color="var(--color-accent)"
                />
                <ScoreBar
                  label="9–10"
                  count={scoreDistribution.perfect}
                  max={maxDistribution}
                  color="var(--color-success)"
                />
              </div>
            )}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mb-10 animate-fadeInUp stagger-4" style={{ opacity: 0 }}>
          <h2 className="text-2xl font-bold mb-5">פעילות אחרונה</h2>
          <div className="card-brutalist p-6">
            {recentActivity.length === 0 ? (
              <p className="text-center text-base" style={{ color: "var(--color-text-muted)" }}>
                עדיין אין פעילות — התחל ללמוד!
              </p>
            ) : (
              <ul className="space-y-3">
                {recentActivity.map((lesson, index) => {
                  const info = getLessonById(lesson.lessonId);
                  return (
                    <li
                      key={lesson.lessonId}
                      className="flex items-center justify-between gap-3 py-2"
                      style={{
                        borderBottom:
                          index < recentActivity.length - 1
                            ? "1px solid var(--color-border-light)"
                            : "none",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="status-completed">✓</span>
                        <div>
                          <p className="text-base font-bold">
                            {info ? info.lesson.title : lesson.lessonId}
                          </p>
                          <p
                            className="text-base"
                            style={{ color: "var(--color-text-muted)" }}
                          >
                            {info ? info.stage.title : ""}
                          </p>
                        </div>
                      </div>
                      <div className="text-left flex-shrink-0">
                        <p
                          className="text-base ltr-inline"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {formatDate(lesson.completedAt)}
                        </p>
                        {lesson.exerciseScore > 0 && (
                          <p className="text-base font-bold" style={{ color: "var(--color-success)" }}>
                            ציון: {lesson.exerciseScore}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Badges */}
        <section className="mb-10 animate-fadeInUp stagger-5" style={{ opacity: 0 }}>
          <h2 className="text-2xl font-bold mb-5">תגים</h2>
          <div className="card-brutalist p-6">
            {progress.badges.length === 0 ? (
              <p className="text-center text-base" style={{ color: "var(--color-text-muted)" }}>
                עדיין אין תגים — המשך ללמוד!
              </p>
            ) : (
              <div className="flex flex-wrap gap-3">
                {progress.badges.map((badge) => (
                  <span key={badge} className="badge-purple text-base px-4 py-2">
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Actions */}
        <section className="mb-10 animate-fadeInUp stagger-6" style={{ opacity: 0 }}>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => router.push("/learn")}
              className="btn-primary text-lg px-8 py-3"
            >
              חזרה ללימוד
            </button>
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="btn-outline text-lg px-8 py-3"
              >
                אפס התקדמות
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-base font-bold" style={{ color: "var(--color-error)" }}>
                  בטוח?
                </span>
                <button
                  onClick={handleReset}
                  className="text-lg px-6 py-3 font-bold rounded cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-error)",
                    color: "#FFFFFF",
                    border: "none",
                  }}
                >
                  כן, אפס
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="btn-outline text-lg px-6 py-3"
                >
                  ביטול
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        className="text-center py-6 text-base"
        style={{ color: "var(--color-text-muted)" }}
      >
        © {new Date().getFullYear()} · All rights reserved
      </footer>
    </div>
  );
}

/* ─── Sub-components ─── */

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="card-brutalist p-4 text-center">
      <span className="text-2xl block mb-1">{icon}</span>
      <p className="text-2xl font-bold" style={{ color: "var(--color-navy)" }}>
        {value}
      </p>
      <p className="text-base" style={{ color: "var(--color-text-secondary)" }}>
        {label}
      </p>
    </div>
  );
}

function ScoreBar({
  label,
  count,
  max,
  color,
}: {
  label: string;
  count: number;
  max: number;
  color: string;
}) {
  const widthPercent = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div className="flex items-center gap-4">
      <span
        className="text-base font-bold w-12 text-left ltr-inline flex-shrink-0"
        style={{ color: "var(--color-text-primary)" }}
      >
        {label}
      </span>
      <div className="flex-1 h-7 rounded overflow-hidden" style={{ backgroundColor: "rgba(16,22,47,0.08)" }}>
        <div
          className="h-full rounded transition-all duration-500 flex items-center justify-end px-2"
          style={{
            width: `${Math.max(widthPercent, count > 0 ? 8 : 0)}%`,
            backgroundColor: color,
          }}
        >
          {count > 0 && (
            <span className="text-sm font-bold text-white">{count}</span>
          )}
        </div>
      </div>
    </div>
  );
}
