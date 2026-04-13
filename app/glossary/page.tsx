"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { GLOSSARY } from "@/data/glossary";

export default function GlossaryPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return GLOSSARY;
    const q = search.toLowerCase();
    return GLOSSARY.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.english.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="min-h-screen">
      <div className="section-dark p-6">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => router.push("/")} className="text-white/60 hover:text-white text-base mb-3 inline-block">
            ← חזרה לדף הראשי
          </button>
          <h1 className="text-3xl font-bold text-white">📖 מילון מונחי מסחר</h1>
          <p className="text-white/60 text-lg mt-1">{GLOSSARY.length} מונחים</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="חפש מונח..."
          className="w-full p-4 text-lg border-2 border-[var(--color-border)] rounded-lg mb-6 bg-white focus:border-[var(--color-primary)] outline-none"
        />

        <div className="space-y-3">
          {filtered.map((term, idx) => (
            <div key={idx} className="card-brutalist p-4">
              <div className="flex items-start gap-3">
                <span className="text-lg font-bold text-[var(--color-text-muted)]">{idx + 1}.</span>
                <div>
                  <p className="text-lg font-bold">
                    {term.term}
                    <span className="ltr-inline text-[var(--color-primary)] mr-2 text-base font-semibold">
                      ({term.english})
                    </span>
                  </p>
                  <p className="text-base text-[var(--color-text-secondary)] mt-1">{term.definition}</p>
                  {term.relatedLesson && (
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">
                      נלמד בשיעור {term.relatedLesson}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-lg text-[var(--color-text-muted)] py-8">לא נמצאו תוצאות</p>
          )}
        </div>
      </div>
    </div>
  );
}
