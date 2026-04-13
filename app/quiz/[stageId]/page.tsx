"use client";

import { useState, useMemo, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { getQuizByStageId } from "@/data/quizzes";
import { getStageById } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";

type AnswerState = {
  selectedIndex: number | null;
  confirmed: boolean;
};

export default function QuizPage() {
  const params = useParams<{ stageId: string }>();
  const router = useRouter();
  const hydrated = useHydration();
  const { submitQuizResult, getQuizResult } = useProgressStore();

  const quiz = useMemo(() => getQuizByStageId(params.stageId), [params.stageId]);
  const stage = useMemo(() => getStageById(params.stageId), [params.stageId]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerState[]>([]);
  const [finished, setFinished] = useState(false);
  const [showReview, setShowReview] = useState(false);

  // Initialize answers array when quiz loads
  const initializedAnswers = useMemo(() => {
    if (!quiz) return [];
    if (answers.length === quiz.questions.length) return answers;
    return quiz.questions.map(() => ({ selectedIndex: null, confirmed: false }));
  }, [quiz, answers]);

  // Use initialized answers if answers haven't been set yet
  const currentAnswers = answers.length > 0 ? answers : initializedAnswers;

  const handleSelect = useCallback(
    (optionIndex: number) => {
      if (!quiz) return;
      const current = currentAnswers[currentIndex];
      if (current?.confirmed) return;

      const updated = [...currentAnswers];
      updated[currentIndex] = { selectedIndex: optionIndex, confirmed: false };
      setAnswers(updated);
    },
    [currentAnswers, currentIndex, quiz]
  );

  const handleConfirm = useCallback(() => {
    if (!quiz) return;
    const current = currentAnswers[currentIndex];
    if (current?.selectedIndex === null || current?.selectedIndex === undefined) return;

    const updated = [...currentAnswers];
    updated[currentIndex] = { ...current, confirmed: true };
    setAnswers(updated);
  }, [currentAnswers, currentIndex, quiz]);

  const handleNext = useCallback(() => {
    if (!quiz) return;
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Calculate score and finish
      const correctCount = currentAnswers.reduce((count, answer, idx) => {
        if (answer.selectedIndex === quiz.questions[idx].correctIndex) {
          return count + 1;
        }
        return count;
      }, 0);
      submitQuizResult(params.stageId, correctCount, quiz.questions.length);
      setFinished(true);
    }
  }, [currentAnswers, currentIndex, quiz, params.stageId, submitQuizResult]);

  const handleRetry = useCallback(() => {
    if (!quiz) return;
    setCurrentIndex(0);
    setAnswers(quiz.questions.map(() => ({ selectedIndex: null, confirmed: false })));
    setFinished(false);
    setShowReview(false);
  }, [quiz]);

  if (!hydrated) {
    return <div className="p-8 text-center text-lg">...</div>;
  }

  if (!quiz || !stage) {
    return (
      <div className="p-8 text-center">
        <p className="text-xl">המבחן לא נמצא</p>
        <button onClick={() => router.push("/learn")} className="btn-primary mt-4">
          חזרה לקורס
        </button>
      </div>
    );
  }

  // ===== Results screen =====
  if (finished) {
    const correctCount = currentAnswers.reduce((count, answer, idx) => {
      if (answer.selectedIndex === quiz.questions[idx].correctIndex) {
        return count + 1;
      }
      return count;
    }, 0);
    const percentage = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = percentage >= quiz.passingScore;
    const previousResult = getQuizResult(params.stageId);

    return (
      <div className="min-h-screen">
        <div className="section-dark p-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-white">{quiz.title}</h1>
          </div>
        </div>

        <div className="max-w-3xl mx-auto p-6">
          <div
            className="card-brutalist p-8 text-center animate-scaleIn"
            style={{ borderColor: passed ? "var(--color-success)" : "var(--color-error)" }}
          >
            <div
              className="text-6xl font-bold mb-2"
              style={{ color: passed ? "var(--color-success)" : "var(--color-error)" }}
            >
              {percentage}%
            </div>
            <div className="text-2xl font-bold mb-1">
              {correctCount} מתוך {quiz.questions.length} תשובות נכונות
            </div>
            <div
              className="text-lg font-bold mb-4"
              style={{ color: passed ? "var(--color-success)" : "var(--color-error)" }}
            >
              {passed ? "עברת את המבחן!" : "לא עברת — נסה שוב"}
            </div>

            {passed && (
              <div className="badge-green text-base px-4 py-1 mx-auto inline-flex mb-4">
                עברת בהצלחה
              </div>
            )}

            {previousResult && previousResult.attempts > 1 && (
              <p className="text-base text-[var(--color-text-secondary)] mb-4">
                ניסיון מספר {previousResult.attempts} | ציון הכי גבוה:{" "}
                {Math.round((previousResult.score / previousResult.total) * 100)}%
              </p>
            )}

            <div className="flex gap-3 justify-center mt-6 flex-wrap">
              <button onClick={() => setShowReview(true)} className="btn-outline">
                סקירת תשובות
              </button>
              <button onClick={handleRetry} className="btn-yellow">
                נסה שוב
              </button>
              <button onClick={() => router.push(`/learn/${params.stageId}`)} className="btn-primary">
                חזרה לשלב
              </button>
            </div>
          </div>

          {/* Review section */}
          {showReview && (
            <div className="mt-6 space-y-4">
              <h2 className="text-2xl font-bold">סקירת תשובות</h2>
              {quiz.questions.map((question, qIdx) => {
                const answer = currentAnswers[qIdx];
                const isCorrect = answer?.selectedIndex === question.correctIndex;

                return (
                  <div
                    key={question.id}
                    className="card-brutalist p-5 animate-fadeInUp"
                    style={{
                      animationDelay: `${qIdx * 0.05}s`,
                      borderRightWidth: "4px",
                      borderRightColor: isCorrect ? "var(--color-success)" : "var(--color-error)",
                    }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span
                        className="text-lg font-bold flex-shrink-0"
                        style={{ color: isCorrect ? "var(--color-success)" : "var(--color-error)" }}
                      >
                        {isCorrect ? "✓" : "✗"}
                      </span>
                      <p className="text-lg font-bold">{question.question}</p>
                    </div>
                    <div className="space-y-2 mr-7">
                      {question.options.map((option, oIdx) => {
                        const isSelected = answer?.selectedIndex === oIdx;
                        const isCorrectOption = oIdx === question.correctIndex;

                        let optionStyle: React.CSSProperties = {
                          padding: "8px 12px",
                          borderRadius: "6px",
                          fontSize: "16px",
                          border: "1px solid var(--color-border-light)",
                        };

                        if (isCorrectOption) {
                          optionStyle = {
                            ...optionStyle,
                            backgroundColor: "rgba(0, 138, 39, 0.1)",
                            borderColor: "var(--color-success)",
                            fontWeight: 700,
                          };
                        } else if (isSelected && !isCorrectOption) {
                          optionStyle = {
                            ...optionStyle,
                            backgroundColor: "rgba(233, 28, 17, 0.1)",
                            borderColor: "var(--color-error)",
                            textDecoration: "line-through",
                          };
                        }

                        return (
                          <div key={oIdx} style={optionStyle}>
                            {option}
                          </div>
                        );
                      })}
                    </div>
                    <div
                      className="mt-3 mr-7 p-3 rounded-lg text-base"
                      style={{
                        backgroundColor: "rgba(58, 16, 229, 0.06)",
                        borderRight: "3px solid var(--color-primary)",
                      }}
                    >
                      {question.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ===== Quiz in progress =====
  const question = quiz.questions[currentIndex];
  const currentAnswer = currentAnswers[currentIndex];
  const isConfirmed = currentAnswer?.confirmed ?? false;
  const selectedIdx = currentAnswer?.selectedIndex ?? null;
  const isCorrectAnswer = selectedIdx === question.correctIndex;
  const progressPercent = Math.round(((currentIndex + 1) / quiz.questions.length) * 100);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="section-dark p-6">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => router.push(`/learn/${params.stageId}`)}
            className="text-white/60 hover:text-white text-base mb-3 inline-block"
          >
            ← חזרה לשלב
          </button>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{stage.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-white">{quiz.title}</h1>
              <p className="text-white/60 text-lg">
                שאלה {currentIndex + 1} מתוך {quiz.questions.length}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm text-white/60 mb-1">
              <span>התקדמות</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="progress-track" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
              <div
                className="progress-fill"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: stage.color,
                  transition: "width 300ms ease",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="max-w-3xl mx-auto p-6">
        <div className="card-brutalist p-6 mb-6 animate-fadeInUp">
          <p className="text-xl font-bold mb-6">{question.question}</p>

          <div className="space-y-3">
            {question.options.map((option, oIdx) => {
              const isSelected = selectedIdx === oIdx;
              const isCorrectOption = oIdx === question.correctIndex;

              let buttonStyle: React.CSSProperties = {
                width: "100%",
                textAlign: "right",
                padding: "16px 20px",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: 500,
                border: "2px solid var(--color-border-light)",
                backgroundColor: "var(--color-bg-card)",
                cursor: isConfirmed ? "default" : "pointer",
                transition: "all 150ms ease",
              };

              if (isConfirmed) {
                if (isCorrectOption) {
                  buttonStyle = {
                    ...buttonStyle,
                    backgroundColor: "rgba(0, 138, 39, 0.12)",
                    borderColor: "var(--color-success)",
                    fontWeight: 700,
                  };
                } else if (isSelected && !isCorrectOption) {
                  buttonStyle = {
                    ...buttonStyle,
                    backgroundColor: "rgba(233, 28, 17, 0.12)",
                    borderColor: "var(--color-error)",
                  };
                }
              } else if (isSelected) {
                buttonStyle = {
                  ...buttonStyle,
                  borderColor: "var(--color-primary)",
                  backgroundColor: "rgba(58, 16, 229, 0.08)",
                  fontWeight: 700,
                };
              }

              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelect(oIdx)}
                  disabled={isConfirmed}
                  style={buttonStyle}
                >
                  <span className="flex items-center gap-3">
                    <span
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        border: `2px solid ${isSelected ? "var(--color-primary)" : "var(--color-border-light)"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontSize: "14px",
                        fontWeight: 700,
                        backgroundColor: isSelected ? "var(--color-primary)" : "transparent",
                        color: isSelected ? "#FFFFFF" : "var(--color-text-muted)",
                      }}
                    >
                      {isConfirmed && isCorrectOption
                        ? "✓"
                        : isConfirmed && isSelected && !isCorrectOption
                          ? "✗"
                          : oIdx + 1}
                    </span>
                    <span>{option}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback after confirming */}
        {isConfirmed && (
          <div
            className="card-brutalist p-5 mb-6 animate-fadeInUp"
            style={{
              borderRightWidth: "4px",
              borderRightColor: isCorrectAnswer ? "var(--color-success)" : "var(--color-error)",
            }}
          >
            <p
              className="text-lg font-bold mb-2"
              style={{ color: isCorrectAnswer ? "var(--color-success)" : "var(--color-error)" }}
            >
              {isCorrectAnswer ? "תשובה נכונה!" : "תשובה שגויה"}
            </p>
            <p className="text-base">{question.explanation}</p>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3 justify-center">
          {!isConfirmed ? (
            <button
              onClick={handleConfirm}
              disabled={selectedIdx === null}
              className="btn-primary"
              style={{
                opacity: selectedIdx === null ? 0.4 : 1,
                cursor: selectedIdx === null ? "not-allowed" : "pointer",
                fontSize: "18px",
                padding: "12px 40px",
              }}
            >
              בדוק תשובה
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn-yellow"
              style={{ fontSize: "18px", padding: "12px 40px" }}
            >
              {currentIndex < quiz.questions.length - 1 ? "שאלה הבאה" : "סיום מבחן"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
