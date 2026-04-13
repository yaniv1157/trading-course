"use client";

import { useMemo } from "react";
import type { OHLCVCandle, ChartAnnotation, IndicatorConfig, ChartDimensions, UserMark, MarkType } from "@/types/chart";
import { DEFAULT_DIMENSIONS, getPriceRange, getChartArea, priceToY, indexToX, getCandleWidth } from "@/lib/chart-math";
import { PriceAxis } from "./PriceAxis";
import { TimeAxis } from "./TimeAxis";
import { VolumeOverlay } from "./VolumeOverlay";
import { IndicatorOverlay } from "./IndicatorOverlay";
import { AnnotationLayer } from "./AnnotationLayer";
import { InteractiveLayer } from "./InteractiveLayer";

interface CandlestickChartProps {
  candles: OHLCVCandle[];
  annotations?: ChartAnnotation[];
  indicators?: IndicatorConfig[];
  interactive?: boolean;
  userMarks?: UserMark[];
  onMarkPlaced?: (mark: UserMark) => void;
  onMarkRemoved?: (index: number) => void;
  activeMarkType?: MarkType;
  dimensions?: Partial<ChartDimensions>;
}

export function CandlestickChart({
  candles,
  annotations = [],
  indicators = [],
  interactive = false,
  userMarks = [],
  onMarkPlaced,
  onMarkRemoved,
  activeMarkType,
  dimensions: dimOverrides,
}: CandlestickChartProps) {
  const dim = useMemo(() => ({ ...DEFAULT_DIMENSIONS, ...dimOverrides }), [dimOverrides]);
  const priceRange = useMemo(() => getPriceRange(candles), [candles]);
  const chartArea = useMemo(() => getChartArea(dim), [dim]);
  const candleWidth = useMemo(() => getCandleWidth(candles.length, chartArea), [candles.length, chartArea]);

  return (
    <div className="chart-container w-full" style={{ direction: "ltr" }}>
      <svg
        viewBox={`0 0 ${dim.width} ${dim.height}`}
        width="100%"
        height="auto"
        style={{ display: "block" }}
      >
        {/* Background */}
        <rect x={0} y={0} width={dim.width} height={dim.height} fill="#131722" />

        {/* Grid + Price axis */}
        <PriceAxis dimensions={dim} priceRange={priceRange} />

        {/* Volume bars */}
        <VolumeOverlay candles={candles} dimensions={dim} />

        {/* Indicators */}
        {indicators.length > 0 && (
          <IndicatorOverlay candles={candles} indicators={indicators} dimensions={dim} priceRange={priceRange} />
        )}

        {/* Candlesticks */}
        <g className="candlesticks">
          {candles.map((candle, i) => {
            const x = indexToX(i, candles.length, chartArea);
            const isUp = candle.close >= candle.open;
            const bodyTop = priceToY(Math.max(candle.open, candle.close), priceRange, chartArea);
            const bodyBottom = priceToY(Math.min(candle.open, candle.close), priceRange, chartArea);
            const wickTop = priceToY(candle.high, priceRange, chartArea);
            const wickBottom = priceToY(candle.low, priceRange, chartArea);
            const color = isUp ? "#26A69A" : "#EF5350";
            const bodyHeight = Math.max(1, bodyBottom - bodyTop);

            return (
              <g key={i}>
                {/* Upper wick */}
                <line x1={x} y1={wickTop} x2={x} y2={bodyTop} stroke={color} strokeWidth={1} />
                {/* Body */}
                <rect
                  x={x - candleWidth / 2}
                  y={bodyTop}
                  width={candleWidth}
                  height={bodyHeight}
                  fill={isUp ? color : color}
                  stroke={color}
                  strokeWidth={0.5}
                />
                {/* Lower wick */}
                <line x1={x} y1={bodyBottom} x2={x} y2={wickBottom} stroke={color} strokeWidth={1} />
              </g>
            );
          })}
        </g>

        {/* Annotations */}
        {annotations.length > 0 && (
          <AnnotationLayer
            annotations={annotations}
            candles={candles}
            dimensions={dim}
            priceRange={priceRange}
          />
        )}

        {/* Interactive layer (exercises) */}
        {interactive && (
          <InteractiveLayer
            candles={candles}
            dimensions={dim}
            priceRange={priceRange}
            userMarks={userMarks}
            onMarkPlaced={onMarkPlaced}
            onMarkRemoved={onMarkRemoved}
            activeMarkType={activeMarkType}
          />
        )}

        {/* Time axis */}
        <TimeAxis candles={candles} dimensions={dim} />
      </svg>
    </div>
  );
}
