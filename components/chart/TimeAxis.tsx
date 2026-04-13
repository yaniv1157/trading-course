"use client";

import type { OHLCVCandle, ChartDimensions } from "@/types/chart";
import { getChartArea, indexToX } from "@/lib/chart-math";

interface TimeAxisProps {
  candles: OHLCVCandle[];
  dimensions: ChartDimensions;
}

export function TimeAxis({ candles, dimensions }: TimeAxisProps) {
  const chartArea = getChartArea(dimensions);
  const y = dimensions.height - 5;
  const totalCandles = candles.length;
  const step = Math.max(1, Math.floor(totalCandles / 8));

  const labels: { index: number; label: string }[] = [];
  for (let i = 0; i < totalCandles; i += step) {
    const date = new Date(candles[i].timestamp);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    labels.push({ index: i, label: `${hours}:${minutes}` });
  }

  return (
    <g className="time-axis">
      {labels.map(({ index, label }) => {
        const x = indexToX(index, totalCandles, chartArea);
        return (
          <text
            key={index}
            x={x}
            y={y}
            fill="rgba(255,255,255,0.5)"
            fontSize={10}
            fontFamily="monospace"
            textAnchor="middle"
          >
            {label}
          </text>
        );
      })}
    </g>
  );
}
