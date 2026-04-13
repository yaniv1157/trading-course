"use client";

import { useState, useCallback } from "react";
import type { ChartExercise } from "@/types/curriculum";
import type { UserMark, MarkType } from "@/types/chart";
import { CandlestickChart } from "@/components/chart/CandlestickChart";
import { validateExercise } from "@/lib/exercise-validator";
import type { ExerciseScore } from "@/lib/exercise-validator";

interface ExerciseSectionProps {
  exercise: ChartExercise;
  onSubmit: (marks: UserMark[], score: ExerciseScore) => void;
}

const MARK_TOOLS: { type: MarkType; label: string; icon: string; color: string }[] = [
  { type: "entry", label: "כניסה", icon: "🟢", color: "#4CAF50" },
  { type: "exit", label: "יציאה", icon: "🔴", color: "#F44336" },
  { type: "stop-loss", label: "Stop Loss", icon: "⛔", color: "#D32F2F" },
  { type: "take-profit", label: "Take Profit", icon: "🎯", color: "#388E3C" },
];

export function ExerciseSection({ exercise, onSubmit }: ExerciseSectionProps) {
  const [marks, setMarks] = useState<UserMark[]>([]);
  const [activeTool, setActiveTool] = useState<MarkType>("entry");
  const [showHint, setShowHint] = useState(false);

  const handleMarkPlaced = useCallback((mark: UserMark) => {
    setMarks((prev) => [...prev, mark]);
  }, []);

  const handleMarkRemoved = useCallback((index: number) => {
    setMarks((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleSubmit = () => {
    const result = validateExercise(marks, exercise.expectedMarks);
    onSubmit(marks, result);
  };

  const handleReset = () => {
    setMarks([]);
  };

  return (
    <div className="space-y-6 animate-fadeInUp">
      <div>
        <h3 className="text-xl font-bold mb-2">תרגיל</h3>
        <p className="text-lg">{exercise.instructions}</p>
      </div>

      {/* Tool selector */}
      <div className="flex flex-wrap gap-3">
        {MARK_TOOLS.map((tool) => (
          <button
            key={tool.type}
            onClick={() => setActiveTool(tool.type)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-bold text-base transition-all"
            style={{
              borderColor: activeTool === tool.type ? tool.color : "rgba(16,22,47,0.15)",
              backgroundColor: activeTool === tool.type ? `${tool.color}15` : "transparent",
              color: activeTool === tool.type ? tool.color : "inherit",
            }}
          >
            <span>{tool.icon}</span>
            <span>{tool.label}</span>
          </button>
        ))}
      </div>

      <p className="text-base text-[var(--color-text-secondary)]">
        לחץ על הגרף כדי לסמן {MARK_TOOLS.find((t) => t.type === activeTool)?.label}. לחץ על סימון קיים כדי למחוק אותו.
      </p>

      <CandlestickChart
        candles={exercise.chartData}
        indicators={exercise.indicators}
        interactive
        userMarks={marks}
        onMarkPlaced={handleMarkPlaced}
        onMarkRemoved={handleMarkRemoved}
        activeMarkType={activeTool}
      />

      {/* Marks summary */}
      {marks.length > 0 && (
        <div className="card-brutalist p-4">
          <p className="font-bold text-base mb-2">הסימונים שלך ({marks.length}):</p>
          <div className="flex flex-wrap gap-2">
            {marks.map((mark, idx) => {
              const tool = MARK_TOOLS.find((t) => t.type === mark.type);
              return (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: `${tool?.color}20`, color: tool?.color }}
                >
                  {tool?.icon} {tool?.label} @ {mark.priceLevel}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Hint */}
      {showHint && exercise.hints.length > 0 && (
        <div className="card-accent p-4">
          <p className="font-bold text-base mb-1">💡 רמז:</p>
          <p className="text-base">{exercise.hints[0]}</p>
        </div>
      )}

      <div className="flex gap-3 flex-wrap">
        <button onClick={handleSubmit} className="btn-primary text-lg" disabled={marks.length === 0}>
          בדוק תשובה
        </button>
        <button onClick={handleReset} className="btn-outline text-base">
          נקה הכל
        </button>
        {!showHint && exercise.hints.length > 0 && (
          <button onClick={() => setShowHint(true)} className="btn-outline text-base">
            💡 רמז
          </button>
        )}
      </div>
    </div>
  );
}
