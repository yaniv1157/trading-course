"use client";

import type { ExerciseScore } from "@/lib/exercise-validator";
import type { ChartExercise } from "@/types/curriculum";
import type { UserMark } from "@/types/chart";
import { CandlestickChart } from "@/components/chart/CandlestickChart";

interface FeedbackSectionProps {
  score: ExerciseScore;
  exercise: ChartExercise;
  userMarks: UserMark[];
  onNext: () => void;
  onRetry: () => void;
}

export function FeedbackSection({ score, exercise, userMarks, onNext, onRetry }: FeedbackSectionProps) {
  const scoreColor = score.score >= 8 ? "#008A27" : score.score >= 5 ? "#FF8C00" : "#E91C11";
  const passed = score.score >= exercise.passingScore;

  const correctAnnotations = exercise.expectedMarks.map((m) => ({
    type: m.type === "entry" ? "entry-marker" as const :
          m.type === "exit" ? "exit-marker" as const :
          m.type === "stop-loss" ? "stop-loss" as const :
          "take-profit" as const,
    fromIndex: m.candleIndex,
    priceLevel: m.priceLevel,
    label: m.type === "entry" ? "Entry (נכון)" :
           m.type === "exit" ? "Exit (נכון)" :
           m.type === "stop-loss" ? "SL (נכון)" : "TP (נכון)",
    color: "rgba(255,255,255,0.8)",
  }));

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Score display */}
      <div className="card-brutalist p-6 text-center">
        <div className="text-6xl font-bold mb-2" style={{ color: scoreColor, fontFamily: "var(--font-rubik)" }}>
          {score.score}/10
        </div>
        <p className="text-xl font-semibold mb-1">{score.summary}</p>
        <p className="text-base text-[var(--color-text-secondary)]">
          {passed ? "עברת! אפשר להמשיך לשיעור הבא" : "לא עברת את הציון המינימלי — נסה שוב"}
        </p>
      </div>

      {/* Detailed feedback */}
      <div className="space-y-3">
        <h4 className="text-lg font-bold">ניתוח מפורט:</h4>
        {score.markFeedback.map((fb, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 p-3 rounded-lg"
            style={{ backgroundColor: fb.matched ? "rgba(0,138,39,0.08)" : "rgba(233,28,17,0.08)" }}
          >
            <span className="text-xl">{fb.matched ? "✅" : "❌"}</span>
            <div>
              <p className="text-base font-semibold">{fb.feedback}</p>
              {fb.matched && (
                <p className="text-sm text-[var(--color-text-secondary)]">
                  דיוק מחיר: {fb.priceAccuracy}% | דיוק תזמון: {fb.indexAccuracy}%
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Correct answer chart */}
      <div>
        <h4 className="text-lg font-bold mb-3">הגרף עם התשובות הנכונות:</h4>
        <CandlestickChart
          candles={exercise.chartData}
          annotations={correctAnnotations}
          indicators={exercise.indicators}
        />
      </div>

      <div className="flex gap-3">
        {passed ? (
          <button onClick={onNext} className="btn-yellow text-lg">
            המשך לשיעור הבא ←
          </button>
        ) : (
          <button onClick={onRetry} className="btn-primary text-lg">
            נסה שוב
          </button>
        )}
      </div>
    </div>
  );
}
