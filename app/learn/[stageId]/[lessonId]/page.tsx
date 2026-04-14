"use client";

import { useState, useCallback, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { STAGES, getNextLesson, getTotalLessonCount } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";
import { TheorySection } from "@/components/lesson/TheorySection";
import { ChartDemoSection } from "@/components/lesson/ChartDemoSection";
import { ExerciseSection } from "@/components/lesson/ExerciseSection";
import { FeedbackSection } from "@/components/lesson/FeedbackSection";
import { LessonChat } from "@/components/lesson/LessonChat";
import type { UserMark } from "@/types/chart";
import type { ExerciseScore } from "@/lib/exercise-validator";
import type { TheoryBlock } from "@/types/curriculum";

type Tab = "theory" | "chart" | "exercise" | "feedback";

const TAB_CONFIG: { id: Tab; label: string; icon: string }[] = [
  { id: "theory", label: "שיעור", icon: "📖" },
  { id: "chart", label: "גרף", icon: "📊" },
  { id: "exercise", label: "תרגיל", icon: "✏️" },
  { id: "feedback", label: "פידבק", icon: "✅" },
];


export default function LessonPage() {
  const params = useParams<{ stageId: string; lessonId: string }>();
  const router = useRouter();
  const hydrated = useHydration();
  const [activeTab, setActiveTab] = useState<Tab>("theory");
  const [exerciseScore, setExerciseScore] = useState<ExerciseScore | null>(null);
  const [userMarks, setUserMarks] = useState<UserMark[]>([]);

  const { markTheoryRead, markChartDemoViewed, submitExercise, completeLesson, isLessonCompleted } =
    useProgressStore();

  const stage = useMemo(() => STAGES.find((s) => s.id === params.stageId), [params.stageId]);
  const lesson = useMemo(() => stage?.lessons.find((l) => l.id === params.lessonId), [stage, params.lessonId]);

  const handleTheoryComplete = useCallback(() => {
    if (lesson) markTheoryRead(lesson.id);
    setActiveTab("chart");
  }, [lesson, markTheoryRead]);

  const handleChartDemoComplete = useCallback(() => {
    if (lesson) markChartDemoViewed(lesson.id);
    setActiveTab("exercise");
  }, [lesson, markChartDemoViewed]);

  const handleExerciseSubmit = useCallback(
    (marks: UserMark[], score: ExerciseScore) => {
      if (!lesson) return;
      setUserMarks(marks);
      setExerciseScore(score);
      submitExercise(lesson.id, marks, score.score);
      if (score.score >= lesson.exercise.passingScore) {
        completeLesson(lesson.id, lesson.xpReward);
      }
      setActiveTab("feedback");
    },
    [lesson, submitExercise, completeLesson]
  );

  const handleNext = useCallback(() => {
    if (!lesson) return;
    const next = getNextLesson(lesson.id);
    if (next) {
      router.push(`/learn/${next.stageId}/${next.lessonId}`);
    } else {
      router.push("/learn");
    }
  }, [lesson, router]);

  const handleRetry = useCallback(() => {
    setExerciseScore(null);
    setUserMarks([]);
    setActiveTab("exercise");
  }, []);

  if (!hydrated) return <div className="p-8 text-center text-lg">טוען...</div>;
  if (!stage || !lesson) {
    return (
      <div className="p-8 text-center">
        <p className="text-xl">השיעור לא נמצא</p>
        <button onClick={() => router.push("/learn")} className="btn-primary mt-4">
          חזרה לקורס
        </button>
      </div>
    );
  }

  const completed = isLessonCompleted(lesson.id);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="section-dark p-4">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => router.push(`/learn/${stage.id}`)} className="text-white/60 hover:text-white text-base mb-2 inline-block">
            ← חזרה ל{stage.title}
          </button>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {completed && <span className="status-completed text-sm">✓</span>}
              <div>
                <p className="text-white/60 text-sm">
                  שיעור {lesson.number} מתוך {getTotalLessonCount()} • {stage.title}
                </p>
                <h1 className="text-2xl font-bold text-white">
                  {lesson.title}
                  {lesson.titleEnglish && (
                    <span className="ltr-inline text-white/50 text-lg mr-2">({lesson.titleEnglish})</span>
                  )}
                </h1>
              </div>
            </div>
            <button
              data-no-print
              onClick={() => window.print()}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)" }}
              title="ייצא כ-PDF"
            >
              <span>📄</span>
              <span className="hidden sm:inline">ייצוא PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[var(--color-border-light)] bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex">
            {TAB_CONFIG.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-5 py-3 text-base font-semibold border-b-3 transition-colors"
                style={{
                  borderBottomColor: activeTab === tab.id ? "var(--color-primary)" : "transparent",
                  color: activeTab === tab.id ? "var(--color-primary)" : "var(--color-text-secondary)",
                }}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          {lesson.simulatorScenario && (
            <button
              onClick={() => router.push(`/simulator?scenario=${lesson.simulatorScenario}`)}
              className="flex items-center gap-2 px-4 py-2 mr-3 text-sm font-semibold rounded-lg transition-colors"
              style={{ background: "var(--color-primary)", color: "white" }}
            >
              <span>🎮</span>
              <span>תרגל בסימולטור</span>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {activeTab === "theory" && (
          <TheorySection blocks={lesson.theory} onComplete={handleTheoryComplete} />
        )}
        {activeTab === "chart" && (
          <ChartDemoSection demo={lesson.chartDemo} onComplete={handleChartDemoComplete} />
        )}
        {activeTab === "exercise" && (
          <ExerciseSection exercise={lesson.exercise} onSubmit={handleExerciseSubmit} />
        )}
        {activeTab === "feedback" && exerciseScore && (
          <FeedbackSection
            score={exerciseScore}
            exercise={lesson.exercise}
            userMarks={userMarks}
            onNext={handleNext}
            onRetry={handleRetry}
            lessonTitle={lesson.title}
            stageTitle={stage.title}
            theoryContent={lesson.theory
              .map((b: TheoryBlock) => b.content + (b.items ? "\n" + b.items.join("\n") : ""))
              .join("\n\n")}
          />
        )}
      </div>

      {/* Floating AI chat — available on all tabs */}
      <LessonChat
        lessonTitle={lesson.title}
        stageTitle={stage.title}
        theoryContent={lesson.theory
          .map((b: TheoryBlock) => b.content + (b.items ? "\n" + b.items.join("\n") : ""))
          .join("\n\n")}
      />
    </div>
  );
}
