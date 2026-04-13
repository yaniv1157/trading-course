"use client";

import type { TheoryBlock } from "@/types/curriculum";

interface TheorySectionProps {
  blocks: TheoryBlock[];
  onComplete: () => void;
}

export function TheorySection({ blocks, onComplete }: TheorySectionProps) {
  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => (
        <div key={idx} className="animate-fadeInUp" style={{ animationDelay: `${idx * 0.05}s` }}>
          {block.type === "text" && (
            <p className="text-lg leading-relaxed">{block.content}</p>
          )}

          {block.type === "tip" && (
            <div className="card-accent p-4">
              <div className="flex items-start gap-3">
                <span className="text-xl flex-shrink-0">💡</span>
                <div>
                  <p className="font-bold text-base mb-1">טיפ מהשטח</p>
                  <p className="text-base">{block.content}</p>
                </div>
              </div>
            </div>
          )}

          {block.type === "warning" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-xl flex-shrink-0">⚠️</span>
                <div>
                  <p className="font-bold text-base mb-1 text-red-700">שים לב!</p>
                  <p className="text-base text-red-800">{block.content}</p>
                </div>
              </div>
            </div>
          )}

          {block.type === "highlight" && (
            <div className="section-dark rounded-lg p-5">
              <p className="text-lg font-semibold">{block.content}</p>
            </div>
          )}

          {block.type === "list" && (
            <div>
              <p className="text-lg font-semibold mb-3">{block.content}</p>
              <ul className="space-y-2 mr-5">
                {block.items?.map((item, i) => (
                  <li key={i} className="text-base flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {block.type === "term" && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="font-bold text-lg text-purple-900">
                {block.content}
                {block.termEnglish && (
                  <span className="ltr-inline text-purple-600 font-normal mr-2">
                    ({block.termEnglish})
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
      ))}

      <button onClick={onComplete} className="btn-yellow mt-6 text-lg">
        סיימתי לקרוא — המשך לגרף ←
      </button>
    </div>
  );
}
