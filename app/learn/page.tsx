"use client";

import { useRouter } from "next/navigation";
import { STAGES } from "@/data/curriculum";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";

export default function LearnPage() {
  const router = useRouter();
  const hydrated = useHydration();
  const { isLessonCompleted } = useProgressStore();

  if (!hydrated) return <div className="p-8 text-center text-lg">טוען...</div>;

  return (
    <div className="min-h-screen">
      <div className="section-dark p-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-2">📈 קורס Day Trading</h1>
          <p className="text-xl text-white/60">35 שיעורים ב-6 שלבים — מאפס לסוחר יומי</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6 space-y-4">
        {STAGES.map((stage) => {
          const completedCount = stage.lessons.filter((l) => isLessonCompleted(l.id)).length;
          const totalCount = stage.lessons.length;
          const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
          const isLocked = totalCount === 0;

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
                      <div className="flex justify-between text-sm text-[var(--color-text-muted)] mb-1">
                        <span>{completedCount}/{totalCount} שיעורים</span>
                        <span>{percent}%</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${percent}%` }} />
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
