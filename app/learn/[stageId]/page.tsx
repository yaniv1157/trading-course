"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { STAGES } from "@/data/curriculum";
import { getQuizByStageId } from "@/data/quizzes";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";

export default function StagePage() {
  const params = useParams<{ stageId: string }>();
  const router = useRouter();
  const hydrated = useHydration();
  const { isLessonCompleted, getExerciseScore, getQuizResult } = useProgressStore();

  const stage = useMemo(() => STAGES.find((s) => s.id === params.stageId), [params.stageId]);

  if (!hydrated) return <div className="p-8 text-center text-lg">טוען...</div>;
  if (!stage) {
    return (
      <div className="p-8 text-center">
        <p className="text-xl">השלב לא נמצא</p>
        <button onClick={() => router.push("/learn")} className="btn-primary mt-4">חזרה לקורס</button>
      </div>
    );
  }

  const completedCount = stage.lessons.filter((l) => isLessonCompleted(l.id)).length;
  const percent = stage.lessons.length > 0 ? Math.round((completedCount / stage.lessons.length) * 100) : 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="section-dark p-6">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => router.push("/learn")} className="text-white/60 hover:text-white text-base mb-3 inline-block">
            ← חזרה לכל השלבים
          </button>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{stage.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-white">
                שלב {stage.order}: {stage.title}
              </h1>
              <p className="text-white/60 text-lg">{stage.description}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm text-white/60 mb-1">
              <span>{completedCount} מתוך {stage.lessons.length} שיעורים</span>
              <span>{percent}%</span>
            </div>
            <div className="progress-track" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
              <div className="progress-fill" style={{ width: `${percent}%`, backgroundColor: stage.color }} />
            </div>
          </div>
        </div>
      </div>

      {/* Lessons list */}
      <div className="max-w-3xl mx-auto p-6 space-y-3">
        {stage.lessons.length === 0 ? (
          <div className="card-brutalist p-8 text-center">
            <p className="text-xl font-semibold mb-2">🔒 השלב הזה עדיין בבנייה</p>
            <p className="text-base text-[var(--color-text-secondary)]">
              סיים את השלבים הקודמים בינתיים — התוכן יתווסף בקרוב!
            </p>
          </div>
        ) : (
          stage.lessons.map((lesson) => {
            const completed = isLessonCompleted(lesson.id);
            const score = getExerciseScore(lesson.id);

            return (
              <button
                key={lesson.id}
                onClick={() => router.push(`/learn/${stage.id}/${lesson.id}`)}
                className="card-brutalist w-full text-right p-5 flex items-center gap-4"
              >
                <div className={completed ? "status-completed" : "status-not-started"}>
                  {completed ? "✓" : lesson.order}
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold">
                    {lesson.title}
                    {lesson.titleEnglish && (
                      <span className="ltr-inline text-[var(--color-text-muted)] text-sm mr-2">
                        ({lesson.titleEnglish})
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {lesson.estimatedMinutes} דקות • {lesson.xpReward} XP
                  </p>
                </div>
                {score !== null && (
                  <span
                    className="text-lg font-bold"
                    style={{ color: score >= 8 ? "#008A27" : score >= 5 ? "#FF8C00" : "#E91C11" }}
                  >
                    {score}/10
                  </span>
                )}
              </button>
            );
          })
        )}

        {/* Quiz button */}
        {stage.lessons.length > 0 && (() => {
          const stageQuiz = getQuizByStageId(stage.id);
          if (!stageQuiz) return null;
          const quizResult = getQuizResult(stage.id);
          const quizPassed = quizResult ? Math.round((quizResult.score / quizResult.total) * 100) >= stageQuiz.passingScore : false;

          return (
            <button
              onClick={() => router.push(`/quiz/${stage.id}`)}
              className="card-brutalist w-full text-right p-5 flex items-center gap-4 mt-4"
              style={{
                borderColor: quizPassed ? "var(--color-success)" : "var(--color-primary)",
                borderWidth: "2px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: quizPassed ? "var(--color-success)" : "var(--color-primary)",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "16px",
                  flexShrink: 0,
                }}
              >
                {quizPassed ? "✓" : "?"}
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold">מבחן שלב</p>
                <p className="text-base text-[var(--color-text-secondary)]">
                  {stageQuiz.questions.length} שאלות • ציון עובר: {stageQuiz.passingScore}%
                </p>
              </div>
              {quizResult && (
                <span
                  className="text-lg font-bold"
                  style={{ color: quizPassed ? "var(--color-success)" : "var(--color-error)" }}
                >
                  {Math.round((quizResult.score / quizResult.total) * 100)}%
                </span>
              )}
            </button>
          );
        })()}
      </div>
    </div>
  );
}
