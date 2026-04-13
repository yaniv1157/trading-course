"use client";

import type { ChartAnnotation, ChartDimensions, PriceRange, OHLCVCandle } from "@/types/chart";
import { getChartArea, priceToY, indexToX } from "@/lib/chart-math";

interface AnnotationLayerProps {
  annotations: ChartAnnotation[];
  candles: OHLCVCandle[];
  dimensions: ChartDimensions;
  priceRange: PriceRange;
}

const COLORS: Record<string, string> = {
  "support-line": "#2196F3",
  "resistance-line": "#FF9800",
  "trend-line": "#9C27B0",
  "entry-marker": "#4CAF50",
  "exit-marker": "#F44336",
  "stop-loss": "#D32F2F",
  "take-profit": "#388E3C",
  "arrow-up": "#4CAF50",
  "arrow-down": "#F44336",
  "label": "#FFFFFF",
  "range-highlight": "rgba(255,235,59,0.1)",
};

export function AnnotationLayer({ annotations, candles, dimensions, priceRange }: AnnotationLayerProps) {
  const chartArea = getChartArea(dimensions);
  const totalCandles = candles.length;

  return (
    <g className="annotation-layer">
      {annotations.map((ann, idx) => {
        const color = ann.color ?? COLORS[ann.type] ?? "#FFFFFF";

        switch (ann.type) {
          case "support-line":
          case "resistance-line": {
            if (ann.priceLevel == null) return null;
            const y = priceToY(ann.priceLevel, priceRange, chartArea);
            return (
              <g key={idx}>
                <line
                  x1={chartArea.x}
                  y1={y}
                  x2={chartArea.x + chartArea.width}
                  y2={y}
                  stroke={color}
                  strokeWidth={1.5}
                  strokeDasharray="6,3"
                />
                {ann.label && (
                  <text x={chartArea.x + 4} y={y - 6} fill={color} fontSize={11} fontWeight={600}>
                    {ann.label}
                  </text>
                )}
              </g>
            );
          }

          case "trend-line": {
            if (ann.fromIndex == null || ann.toIndex == null || ann.fromPrice == null || ann.toPrice == null) return null;
            const x1 = indexToX(ann.fromIndex, totalCandles, chartArea);
            const y1 = priceToY(ann.fromPrice, priceRange, chartArea);
            const x2 = indexToX(ann.toIndex, totalCandles, chartArea);
            const y2 = priceToY(ann.toPrice, priceRange, chartArea);
            return (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} strokeDasharray="4,2" />
            );
          }

          case "entry-marker":
          case "exit-marker": {
            if (ann.fromIndex == null || ann.priceLevel == null) return null;
            const cx = indexToX(ann.fromIndex, totalCandles, chartArea);
            const cy = priceToY(ann.priceLevel, priceRange, chartArea);
            const isEntry = ann.type === "entry-marker";
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={8} fill={color} opacity={0.9} />
                <text x={cx} y={cy + 4} textAnchor="middle" fill="#FFF" fontSize={10} fontWeight={700}>
                  {isEntry ? "B" : "S"}
                </text>
                {ann.label && (
                  <text x={cx} y={cy - 14} textAnchor="middle" fill={color} fontSize={10} fontWeight={600}>
                    {ann.label}
                  </text>
                )}
              </g>
            );
          }

          case "stop-loss":
          case "take-profit": {
            if (ann.priceLevel == null) return null;
            const y = priceToY(ann.priceLevel, priceRange, chartArea);
            const isSL = ann.type === "stop-loss";
            return (
              <g key={idx}>
                <line
                  x1={chartArea.x}
                  y1={y}
                  x2={chartArea.x + chartArea.width}
                  y2={y}
                  stroke={color}
                  strokeWidth={1.5}
                  strokeDasharray="4,4"
                />
                <text
                  x={chartArea.x + chartArea.width - 4}
                  y={y - 6}
                  textAnchor="end"
                  fill={color}
                  fontSize={11}
                  fontWeight={700}
                >
                  {isSL ? "⛔ SL" : "🎯 TP"} {ann.label ?? ""}
                </text>
              </g>
            );
          }

          case "arrow-up":
          case "arrow-down": {
            if (ann.fromIndex == null || ann.priceLevel == null) return null;
            const x = indexToX(ann.fromIndex, totalCandles, chartArea);
            const y = priceToY(ann.priceLevel, priceRange, chartArea);
            const isUp = ann.type === "arrow-up";
            return (
              <g key={idx}>
                <polygon
                  points={
                    isUp
                      ? `${x},${y - 10} ${x - 5},${y} ${x + 5},${y}`
                      : `${x},${y + 10} ${x - 5},${y} ${x + 5},${y}`
                  }
                  fill={color}
                />
                {ann.label && (
                  <text
                    x={x}
                    y={isUp ? y - 14 : y + 22}
                    textAnchor="middle"
                    fill={color}
                    fontSize={10}
                    fontWeight={600}
                  >
                    {ann.label}
                  </text>
                )}
              </g>
            );
          }

          case "label": {
            if (ann.fromIndex == null || ann.priceLevel == null || !ann.label) return null;
            const x = indexToX(ann.fromIndex, totalCandles, chartArea);
            const y = priceToY(ann.priceLevel, priceRange, chartArea);
            return (
              <g key={idx}>
                <rect x={x - 4} y={y - 14} width={ann.label.length * 7 + 8} height={18} rx={3} fill="rgba(0,0,0,0.7)" />
                <text x={x} y={y - 1} fill={color} fontSize={11} fontWeight={500}>
                  {ann.label}
                </text>
              </g>
            );
          }

          case "range-highlight": {
            if (ann.fromIndex == null || ann.toIndex == null) return null;
            const x1 = indexToX(ann.fromIndex, totalCandles, chartArea) - getCandleHalfWidth(totalCandles, chartArea);
            const x2 = indexToX(ann.toIndex, totalCandles, chartArea) + getCandleHalfWidth(totalCandles, chartArea);
            return (
              <rect
                key={idx}
                x={x1}
                y={chartArea.y}
                width={x2 - x1}
                height={chartArea.height}
                fill={color}
              />
            );
          }

          default:
            return null;
        }
      })}
    </g>
  );
}

function getCandleHalfWidth(totalCandles: number, chartArea: ReturnType<typeof getChartArea>): number {
  return (chartArea.width / totalCandles) * 0.35;
}
