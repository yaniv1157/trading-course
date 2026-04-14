"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { STAGES } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";
import type { TheoryBlock } from "@/types/curriculum";

interface Flashcard {
  id: string;
  front: string;
  frontEnglish?: string;
  back: string;
  stageTitle: string;
  stageColor: string;
  lessonTitle: string;
}

function buildCards(
  theory: TheoryBlock[],
  lessonTitle: string,
  stageTitle: string,
  stageColor: string
): Flashcard[] {
  const cards: Flashcard[] = [];
  for (const block of theory) {
    if (block.type === "term") {
      cards.push({
        id: `${lessonTitle}-${block.content}`,
        front: block.content,
        frontEnglish: block.termEnglish,
        back: `מונח מ: ${lessonTitle}\n\n${block.items ? block.items.join("\n") : "לחץ על כרטיס זה בשיעור לקריאת הגדרה מלאה"}`,
        stageTitle,
        stageColor,
        lessonTitle,
      });
    }
    if (block.type === "highlight") {
      cards.push({
        id: `${lessonTitle}-highlight-${block.content.slice(0, 20)}`,
        front: block.content.length > 80 ? block.content.slice(0, 80) + "..." : block.content,
        back: block.content,
        stageTitle,
        stageColor,
        lessonTitle,
      });
    }
    if (block.type === "tip" && block.content.length < 200) {
      cards.push({
        id: `${lessonTitle}-tip-${block.content.slice(0, 20)}`,
        front: `💡 טיפ מהשטח — ${lessonTitle}`,
        back: block.content,
        stageTitle,
        stageColor,
        lessonTitle,
      });
    }
  }
  return cards;
}

export default function FlashcardsPage() {
  const router = useRouter();
  const hydrated = useHydration();
  const { isLessonCompleted } = useProgressStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [filter, setFilter] = useState<"all" | "completed">("completed");
  const [known, setKnown] = useState<Set<string>>(new Set());

  const allCards = useMemo(() => {
    const cards: Flashcard[] = [];
    for (const stage of STAGES) {
      for (const lesson of stage.lessons) {
        if (filter === "completed" && !isLessonCompleted(lesson.id)) continue;
        cards.push(...buildCards(lesson.theory, lesson.title, stage.title, stage.color));
      }
    }
    // Shuffle
    return cards.sort(() => Math.random() - 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const activeCards = useMemo(
    () => allCards.filter((c) => !known.has(c.id)),
    [allCards, known]
  );

  const current = activeCards[currentIndex];

  const handleNext = () => {
    setFlipped(false);
    setCurrentIndex((i) => Math.min(i + 1, activeCards.length - 1));
  };

  const handlePrev = () => {
    setFlipped(false);
    setCurrentIndex((i) => Math.max(i - 1, 0));
  };

  const handleKnow = () => {
    if (!current) return;
    setKnown((prev) => new Set([...prev, current.id]));
    setFlipped(false);
    setCurrentIndex((i) => Math.min(i, activeCards.length - 2));
  };

  const handleReset = () => {
    setKnown(new Set());
    setCurrentIndex(0);
    setFlipped(false);
  };

  if (!hydrated) return <div className="p-8 text-center text-lg">טוען...</div>;

  const completedCount = STAGES.reduce(
    (acc, s) => acc + s.lessons.filter((l) => isLessonCompleted(l.id)).length,
    0
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="section-dark p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => router.push("/learn")}
            className="text-white/60 hover:text-white text-base mb-3 inline-block"
          >
            ← חזרה לקורס
          </button>
          <h1 className="text-3xl font-bold text-white mb-1">🃏 כרטיסי סקירה</h1>
          <p className="text-white/60 text-base">חזור על מושגים מרכזיים עם כרטיסיות</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        {/* Filter */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => { setFilter("completed"); setCurrentIndex(0); setKnown(new Set()); }}
            className="px-4 py-2 rounded-xl font-semibold text-base transition-all"
            style={
              filter === "completed"
                ? { background: "var(--color-primary)", color: "white" }
                : { background: "white", color: "var(--color-text-secondary)", border: "1.5px solid var(--color-border-light)" }
            }
          >
            ✓ שיעורים שסיימתי ({completedCount})
          </button>
          <button
            onClick={() => { setFilter("all"); setCurrentIndex(0); setKnown(new Set()); }}
            className="px-4 py-2 rounded-xl font-semibold text-base transition-all"
            style={
              filter === "all"
                ? { background: "var(--color-primary)", color: "white" }
                : { background: "white", color: "var(--color-text-secondary)", border: "1.5px solid var(--color-border-light)" }
            }
          >
            📚 כל הכרטיסים ({allCards.length})
          </button>
        </div>

        {/* Progress */}
        {activeCards.length > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-1">
              <span>כרטיס {currentIndex + 1} מתוך {activeCards.length}</span>
              {known.size > 0 && (
                <span className="text-green-600 font-semibold">✓ {known.size} ידועים</span>
              )}
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: "rgba(16,22,47,0.1)" }}>
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${((currentIndex + 1) / activeCards.length) * 100}%`,
                  background: "var(--color-primary)",
                }}
              />
            </div>
          </div>
        )}

        {/* No cards */}
        {activeCards.length === 0 && (
          <div className="text-center py-16">
            {known.size > 0 ? (
              <>
                <p className="text-5xl mb-4">🎉</p>
                <p className="text-2xl font-bold mb-2">מעולה! סיימת את כל הכרטיסים</p>
                <p className="text-base text-[var(--color-text-secondary)] mb-6">
                  ידעת {known.size} מושגים
                </p>
                <button onClick={handleReset} className="btn-yellow text-lg">
                  🔄 התחל מחדש
                </button>
              </>
            ) : (
              <>
                <p className="text-5xl mb-4">📚</p>
                <p className="text-xl font-bold mb-2">
                  {filter === "completed"
                    ? "טרם סיימת שיעורים — תתחיל ללמוד!"
                    : "אין כרטיסים זמינים"}
                </p>
                <button onClick={() => router.push("/learn")} className="btn-primary mt-4 text-lg">
                  ← לקורס
                </button>
              </>
            )}
          </div>
        )}

        {/* Flashcard */}
        {current && (
          <>
            <div
              className="relative cursor-pointer select-none"
              style={{ perspective: "1000px", height: "280px" }}
              onClick={() => setFlipped(!flipped)}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    background: "white",
                    border: "3px solid var(--color-primary)",
                    boxShadow: "4px 4px 0 var(--color-primary)",
                  }}
                >
                  <div
                    className="absolute top-3 right-4 text-xs font-semibold px-2 py-1 rounded-full"
                    style={{ background: current.stageColor, color: "#10162F" }}
                  >
                    {current.stageTitle}
                  </div>
                  <p className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
                    {current.front}
                  </p>
                  {current.frontEnglish && (
                    <p className="text-base text-[var(--color-text-secondary)] ltr-inline mt-1">
                      {current.frontEnglish}
                    </p>
                  )}
                  <p className="text-sm text-[var(--color-text-muted)] mt-4">לחץ להפוך ←</p>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    background: "var(--color-section-dark, #10162F)",
                    border: "3px solid var(--color-primary)",
                    boxShadow: "4px 4px 0 var(--color-primary)",
                  }}
                >
                  <p className="text-lg leading-relaxed text-white whitespace-pre-line">
                    {current.back}
                  </p>
                  <p className="text-xs text-white/40 mt-4">{current.lessonTitle}</p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 mt-5 justify-center">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl font-semibold text-base disabled:opacity-30"
                style={{ background: "white", border: "1.5px solid var(--color-border-light)" }}
              >
                ← הקודם
              </button>

              {flipped && (
                <button
                  onClick={handleKnow}
                  className="px-5 py-2 rounded-xl font-bold text-base"
                  style={{ background: "#008A27", color: "white" }}
                >
                  ✓ ידעתי!
                </button>
              )}

              <button
                onClick={handleNext}
                disabled={currentIndex >= activeCards.length - 1}
                className="px-4 py-2 rounded-xl font-semibold text-base disabled:opacity-30"
                style={{ background: "white", border: "1.5px solid var(--color-border-light)" }}
              >
                הבא →
              </button>
            </div>

            {known.size > 0 && (
              <div className="text-center mt-3">
                <button
                  onClick={handleReset}
                  className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] underline"
                >
                  🔄 אפס ידועים ({known.size})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
