"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { STAGES } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";

export default function LearnPage() {
  const router = useRouter();
  const hydrated = useHydration();
  const { isLessonCompleted } = useProgressStore();
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const results: { stageId: string; stageTitle: string; stageIcon: string; lessonId: string; lessonTitle: string; lessonNumber: number }[] = [];
    for (const stage of STAGES) {
      for (const lesson of stage.lessons) {
        if (
          lesson.title.toLowerCase().includes(q) ||
          (lesson.titleEnglish ?? "").toLowerCase().includes(q)
        ) {
          results.push({
            stageId: stage.id,
            stageTitle: stage.title,
            stageIcon: stage.icon,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            lessonNumber: lesson.number,
          });
        }
      }
    }
    return results;
  }, [searchQuery]);

  if (!hydrated) return <div className="p-8 text-center text-lg">טוען...</div>;

  return (
    <div className="min-h-screen">
      <div className="section-dark p-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-2">📈 קורס Day Trading</h1>
          <p className="text-xl text-white/60">55 שיעורים ב-9 שלבים — מאפס לסוחר יומי</p>

          {/* Search bar */}
          <div className="mt-5 relative max-w-xl mx-auto">
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 text-lg">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חפש שיעור... (למשל: RSI, Fibonacci, ORB)"
              className="w-full rounded-xl px-4 py-3 pr-11 text-base outline-none"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "white",
                fontFamily: "inherit",
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-lg"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6 space-y-4">

        {/* Search results */}
        {searchResults !== null && (
          <>
            {searchResults.length === 0 ? (
              <div className="text-center py-8 text-lg text-[var(--color-text-secondary)]">
                לא נמצאו שיעורים עבור &quot;{searchQuery}&quot;
              </div>
            ) : (
              <>
                <p className="text-base text-[var(--color-text-secondary)]">
                  נמצאו {searchResults.length} שיעורים:
                </p>
                <div className="space-y-2">
                  {searchResults.map((r) => (
                    <button
                      key={r.lessonId}
                      onClick={() => router.push(`/learn/${r.stageId}/${r.lessonId}`)}
                      className="w-full text-right flex items-center gap-3 p-4 rounded-xl transition-all hover:opacity-90"
                      style={{
                        background: "white",
                        border: "1.5px solid var(--color-border-light)",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                      }}
                    >
                      <span className="text-2xl">{r.stageIcon}</span>
                      <div className="flex-1">
                        <p className="font-bold text-base">
                          שיעור {r.lessonNumber}: {r.lessonTitle}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)]">{r.stageTitle}</p>
                      </div>
                      {isLessonCompleted(r.lessonId) && (
                        <span className="text-green-600 font-bold text-lg">✓</span>
                      )}
                      <span className="text-[var(--color-text-muted)]">←</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* Stage cards (hidden during search) */}
        {searchResults === null && STAGES.map((stage) => {
          const completedCount = stage.lessons.filter((l) => isLessonCompleted(l.id)).length;
          const totalCount = stage.lessons.length;
          const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
          const remaining = totalCount - completedCount;
          const isLocked = totalCount === 0;

          const barColor =
            percent === 100 ? "#008A27" :
            percent > 0 ? "#FF8C00" :
            "rgba(16, 22, 47, 0.25)";

          return (
            <button
              key={stage.id}
              onClick={() => !isLocked && router.push(`/learn/${stage.id}`)}
              className="card-catalog w-full text-right"
              style={{ opacity: isLocked ? 0.6 : 1, cursor: isLocked ? "not-allowed" : "pointer" }}
            >
              <div className="card-catalog-strip" style={{ backgroundColor: stage.color }} />
              <div className="p-5 flex items-center gap-4">
                <span className="text-3xl">{stage.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold">
                      שלב {stage.order}: {stage.title}
                    </h2>
                    {percent === 100 && <span className="badge-green">✓ הושלם</span>}
                    {isLocked && <span className="badge-yellow">🔒 בקרוב</span>}
                  </div>
                  <p className="text-base text-[var(--color-text-secondary)]">{stage.description}</p>
                  {totalCount > 0 && (
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-semibold" style={{ color: barColor }}>
                          {percent === 100
                            ? "✓ הושלם!"
                            : percent > 0
                            ? `${remaining} שיעורים נשארו`
                            : `${totalCount} שיעורים`}
                        </span>
                        <span className="text-[var(--color-text-muted)]">
                          {completedCount}/{totalCount}
                        </span>
                      </div>
                      <div
                        className="w-full rounded-full overflow-hidden"
                        style={{ height: "10px", background: "rgba(16, 22, 47, 0.1)" }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${percent}%`, background: barColor }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
