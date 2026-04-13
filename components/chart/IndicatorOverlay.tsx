"use client";

import type { OHLCVCandle, ChartDimensions, PriceRange, IndicatorConfig } from "@/types/chart";
import { getChartArea, priceToY, indexToX } from "@/lib/chart-math";
import { calculateSMA, calculateEMA, calculateVWAP, calculateBollinger } from "@/lib/indicators";
import type { IndicatorPoint } from "@/lib/indicators";

interface IndicatorOverlayProps {
  candles: OHLCVCandle[];
  indicators: IndicatorConfig[];
  dimensions: ChartDimensions;
  priceRange: PriceRange;
}

function pointsToPath(
  points: IndicatorPoint[],
  totalCandles: number,
  priceRange: PriceRange,
  chartArea: ReturnType<typeof getChartArea>
): string {
  if (points.length === 0) return "";
  const parts: string[] = [];
  for (let i = 0; i < points.length; i++) {
    const x = indexToX(points[i].index, totalCandles, chartArea);
    const y = priceToY(points[i].value, priceRange, chartArea);
    parts.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }
  return parts.join(" ");
}

export function IndicatorOverlay({ candles, indicators, dimensions, priceRange }: IndicatorOverlayProps) {
  const chartArea = getChartArea(dimensions);
  const totalCandles = candles.length;

  return (
    <g className="indicator-overlay">
      {indicators.map((config, idx) => {
        if (config.type === "bollinger") {
          const bb = calculateBollinger(candles, config.period ?? 20);
          return (
            <g key={idx}>
              <path
                d={pointsToPath(bb.upper, totalCandles, priceRange, chartArea)}
                fill="none"
                stroke={config.color}
                strokeWidth={1}
                strokeDasharray="3,2"
                opacity={0.6}
              />
              <path
                d={pointsToPath(bb.middle, totalCandles, priceRange, chartArea)}
                fill="none"
                stroke={config.color}
                strokeWidth={1.5}
              />
              <path
                d={pointsToPath(bb.lower, totalCandles, priceRange, chartArea)}
                fill="none"
                stroke={config.color}
                strokeWidth={1}
                strokeDasharray="3,2"
                opacity={0.6}
              />
            </g>
          );
        }

        let points: IndicatorPoint[] = [];
        switch (config.type) {
          case "sma":
            points = calculateSMA(candles, config.period ?? 20);
            break;
          case "ema":
            points = calculateEMA(candles, config.period ?? 20);
            break;
          case "vwap":
            points = calculateVWAP(candles);
            break;
          default:
            return null;
        }

        return (
          <path
            key={idx}
            d={pointsToPath(points, totalCandles, priceRange, chartArea)}
            fill="none"
            stroke={config.color}
            strokeWidth={1.5}
          />
        );
      })}
    </g>
  );
}
