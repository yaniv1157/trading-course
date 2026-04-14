"use client";

import { useState, useRef, useEffect } from "react";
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
  lessonTitle?: string;
  stageTitle?: string;
  theoryContent?: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function buildFeedbackContext(
  score: ExerciseScore,
  exercise: ChartExercise,
  lessonTitle?: string,
  stageTitle?: string,
  theoryContent?: string
) {
  const feedbackLines = score.markFeedback
    .map((fb) =>
      fb.matched
        ? `✅ ${fb.feedback} (דיוק מחיר ${fb.priceAccuracy}%, דיוק תזמון ${fb.indexAccuracy}%)`
        : `❌ ${fb.feedback}`
    )
    .join("\n");

  return `השיעור: ${lessonTitle || ""}
שלב: ${stageTitle || ""}
${theoryContent ? `\nתוכן השיעור:\n${theoryContent}\n` : ""}
ציון התרגיל: ${score.score}/10
${feedbackLines}

הוראות התרגיל: ${exercise.instructions}`;
}

export function FeedbackSection({
  score,
  exercise,
  userMarks,
  onNext,
  onRetry,
  lessonTitle,
  stageTitle,
  theoryContent,
}: FeedbackSectionProps) {
  const scoreColor =
    score.score >= 8 ? "#008A27" : score.score >= 5 ? "#FF8C00" : "#E91C11";
  const passed = score.score >= exercise.passingScore;

  // AI explanation state
  const [aiExplanation, setAiExplanation] = useState("");
  const [explanationLoading, setExplanationLoading] = useState(false);
  const [explanationLoaded, setExplanationLoaded] = useState(false);

  // Follow-up chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const context = buildFeedbackContext(
    score,
    exercise,
    lessonTitle,
    stageTitle,
    theoryContent
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const loadExplanation = async () => {
    if (explanationLoaded || explanationLoading) return;
    setExplanationLoading(true);

    const prompt = passed
      ? `עברתי את התרגיל עם ציון ${score.score}/10. תסביר לי **למה** הסימונים שלי היו נכונים ומה זה אומר במסחר אמיתי — מה הייתי מרוויח או מפסיד? כלול דוגמה קונקרטית ממניה ידועה.`
      : `קיבלתי ציון ${score.score}/10 בתרגיל. תסביר לי **למה** הסימונים שלי היו שגויים — מה הלוגיקה המקצועית שפספסתי? מה היה קורה בשוק האמיתי? כיצד אני מזהה את זה נכון בפעם הבאה?`;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: prompt }],
          lessonContext: {
            lessonTitle,
            stageTitle,
            theoryContent: context,
          },
        }),
      });

      if (!res.body) throw new Error("No stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setAiExplanation(accumulated);
      }
      setExplanationLoaded(true);
    } catch {
      setAiExplanation("לא הצלחתי לטעון הסבר — בדוק שיש מפתח API תקף.");
    } finally {
      setExplanationLoading(false);
    }
  };

  const sendChatMessage = async () => {
    const trimmed = chatInput.trim();
    if (!trimmed || chatLoading) return;

    const userMsg: ChatMessage = { role: "user", content: trimmed };
    const allMessages = [...chatMessages, userMsg];
    setChatMessages([...allMessages, { role: "assistant", content: "" }]);
    setChatInput("");
    setChatLoading(true);

    const apiMessages = [
      {
        role: "user" as const,
        content: `הקשר התרגיל:\n${context}\n\nהסבר ה-AI הראשוני:\n${aiExplanation || "(טרם נטען)"}\n\nשאלת המשך: ${trimmed}`,
      },
    ];

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          lessonContext: { lessonTitle, stageTitle, theoryContent },
        }),
      });

      if (!res.body) throw new Error("No stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setChatMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: accumulated };
          return updated;
        });
      }
    } catch {
      setChatMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: "assistant", content: "שגיאה — נסה שוב." };
        return updated;
      });
    } finally {
      setChatLoading(false);
    }
  };

  const correctAnnotations = exercise.expectedMarks.map((m) => ({
    type:
      m.type === "entry"
        ? ("entry-marker" as const)
        : m.type === "exit"
          ? ("exit-marker" as const)
          : m.type === "stop-loss"
            ? ("stop-loss" as const)
            : ("take-profit" as const),
    fromIndex: m.candleIndex,
    priceLevel: m.priceLevel,
    label:
      m.type === "entry"
        ? "Entry (נכון)"
        : m.type === "exit"
          ? "Exit (נכון)"
          : m.type === "stop-loss"
            ? "SL (נכון)"
            : "TP (נכון)",
    color: "rgba(255,255,255,0.8)",
  }));

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Score display */}
      <div className="card-brutalist p-6 text-center">
        <div
          className="text-6xl font-bold mb-2"
          style={{ color: scoreColor, fontFamily: "var(--font-rubik)" }}
        >
          {score.score}/10
        </div>
        <p className="text-xl font-semibold mb-1">{score.summary}</p>
        <p className="text-base text-[var(--color-text-secondary)]">
          {passed
            ? "עברת! אפשר להמשיך לשיעור הבא"
            : "לא עברת את הציון המינימלי — נסה שוב"}
        </p>
      </div>

      {/* Detailed feedback */}
      <div className="space-y-3">
        <h4 className="text-lg font-bold">ניתוח מפורט:</h4>
        {score.markFeedback.map((fb, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 p-3 rounded-lg"
            style={{
              backgroundColor: fb.matched
                ? "rgba(0,138,39,0.08)"
                : "rgba(233,28,17,0.08)",
            }}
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

      {/* AI Explanation */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: "2px solid var(--color-primary)" }}
      >
        <button
          onClick={loadExplanation}
          className="w-full flex items-center justify-between px-5 py-4 font-bold text-base transition-opacity hover:opacity-80"
          style={{ background: "var(--color-section-dark)", color: "white" }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">🤖</span>
            <span>הסבר מפורט מה-AI — למה זה ככה?</span>
          </div>
          {explanationLoading ? (
            <span className="text-sm opacity-60 animate-pulse">טוען...</span>
          ) : explanationLoaded ? (
            <span className="text-sm opacity-60">✓</span>
          ) : (
            <span className="text-sm opacity-60">לחץ לטעינה</span>
          )}
        </button>

        {(explanationLoading || aiExplanation) && (
          <div
            className="p-5"
            style={{ background: "white" }}
          >
            {explanationLoading && !aiExplanation ? (
              <div className="flex items-center gap-3 text-base text-[var(--color-text-secondary)]">
                <span className="animate-pulse text-xl">💭</span>
                <span>המומחה חושב...</span>
              </div>
            ) : (
              <div
                className="text-base leading-relaxed whitespace-pre-wrap"
                style={{ color: "var(--color-text-primary)" }}
              >
                {aiExplanation}
              </div>
            )}

            {/* Follow-up chat trigger */}
            {explanationLoaded && !showChat && (
              <button
                onClick={() => setShowChat(true)}
                className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl text-base font-semibold transition-opacity hover:opacity-80"
                style={{ background: "var(--color-primary)", color: "white" }}
              >
                <span>💬</span>
                <span>יש לי שאלה נוספת</span>
              </button>
            )}
          </div>
        )}

        {/* Follow-up chat */}
        {showChat && (
          <div
            className="border-t p-4 space-y-3"
            style={{ borderColor: "var(--color-border-light)", background: "rgba(0,0,0,0.02)" }}
          >
            <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
              💬 שאלות המשך למומחה:
            </p>

            {/* Suggested questions */}
            {chatMessages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {[
                  "תן לי עוד דוגמה",
                  "מה הייתי צריך לעשות?",
                  "איך זה עובד בשוק האמיתי?",
                ].map((q) => (
                  <button
                    key={q}
                    onClick={() => { setChatInput(q); }}
                    className="px-3 py-1.5 rounded-xl text-sm font-medium transition-opacity hover:opacity-80"
                    style={{ background: "var(--color-primary)", color: "white" }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Chat messages */}
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className="max-w-[85%] px-3 py-2 rounded-2xl text-base leading-relaxed whitespace-pre-wrap"
                    style={
                      msg.role === "user"
                        ? { background: "var(--color-primary)", color: "white" }
                        : {
                            background: "white",
                            color: "var(--color-text-primary)",
                            border: "1px solid var(--color-border-light)",
                          }
                    }
                  >
                    {msg.content || <span className="opacity-50 text-sm">מקליד...</span>}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendChatMessage(); }}
                placeholder="שאל שאלה נוספת..."
                disabled={chatLoading}
                className="flex-1 rounded-xl px-3 py-2 text-base outline-none"
                style={{
                  background: "white",
                  border: "1px solid var(--color-border-light)",
                  color: "var(--color-text-primary)",
                  fontFamily: "inherit",
                }}
              />
              <button
                onClick={sendChatMessage}
                disabled={!chatInput.trim() || chatLoading}
                className="px-3 py-2 rounded-xl font-bold text-base transition-all disabled:opacity-40"
                style={{ background: "var(--color-primary)", color: "white" }}
              >
                {chatLoading ? "⏳" : "↑"}
              </button>
            </div>
          </div>
        )}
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
