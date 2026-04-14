"use client";

import type { ChartDemo } from "@/types/curriculum";
import { CandlestickChart } from "@/components/chart/CandlestickChart";

interface ChartDemoSectionProps {
  demo: ChartDemo;
  onComplete: () => void;
}

export function ChartDemoSection({ demo, onComplete }: ChartDemoSectionProps) {
  return (
    <div className="space-y-6 animate-fadeInUp">
      <div>
        <h3 className="text-xl font-bold mb-2">{demo.title}</h3>
        <p className="text-lg text-[var(--color-text-secondary)] mb-4">{demo.description}</p>
      </div>

      <CandlestickChart
        candles={demo.chartData}
        annotations={demo.annotations}
        indicators={demo.indicators}
        allowDrawing={true}
      />

      <button onClick={onComplete} className="btn-yellow mt-4 text-lg">
        הבנתי — עבור לתרגיל ←
      </button>
    </div>
  );
}
