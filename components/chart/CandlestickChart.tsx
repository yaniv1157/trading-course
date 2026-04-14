"use client";

import { useMemo, useState, useRef, useCallback } from "react";
import type { OHLCVCandle, ChartAnnotation, IndicatorConfig, ChartDimensions, UserMark, MarkType } from "@/types/chart";
import { DEFAULT_DIMENSIONS, getPriceRange, getChartArea, priceToY, yToPrice, indexToX, getCandleWidth, formatPrice } from "@/lib/chart-math";
import { PriceAxis } from "./PriceAxis";
import { TimeAxis } from "./TimeAxis";
import { VolumeOverlay } from "./VolumeOverlay";
import { IndicatorOverlay } from "./IndicatorOverlay";
import { AnnotationLayer } from "./AnnotationLayer";
import { InteractiveLayer } from "./InteractiveLayer";

type DrawLineType = "support" | "resistance";

interface DrawnLine {
  id: number;
  price: number;
  type: DrawLineType;
}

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
  allowDrawing?: boolean;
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
  allowDrawing = false,
}: CandlestickChartProps) {
  const dim = useMemo(() => ({ ...DEFAULT_DIMENSIONS, ...dimOverrides }), [dimOverrides]);
  const priceRange = useMemo(() => getPriceRange(candles), [candles]);
  const chartArea = useMemo(() => getChartArea(dim), [dim]);
  const candleWidth = useMemo(() => getCandleWidth(candles.length, chartArea), [candles.length, chartArea]);

  const [drawnLines, setDrawnLines] = useState<DrawnLine[]>([]);
  const [activeDrawType, setActiveDrawType] = useState<DrawLineType>("support");
  const [nextId, setNextId] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleSvgClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (!allowDrawing) return;
      const svg = svgRef.current;
      if (!svg) return;

      // Convert screen coordinates → SVG viewBox coordinates
      const rect = svg.getBoundingClientRect();
      const scaleX = dim.width / rect.width;
      const scaleY = dim.height / rect.height;
      const svgX = (e.clientX - rect.left) * scaleX;
      const svgY = (e.clientY - rect.top) * scaleY;

      // Only draw inside the price chart area (not volume or axes)
      if (
        svgX < chartArea.x ||
        svgX > chartArea.x + chartArea.width ||
        svgY < chartArea.y ||
        svgY > chartArea.y + chartArea.height
      ) return;

      const price = yToPrice(svgY, priceRange, chartArea);
      setDrawnLines((prev) => [
        ...prev,
        { id: nextId, price, type: activeDrawType },
      ]);
      setNextId((n) => n + 1);
    },
    [allowDrawing, dim, chartArea, priceRange, activeDrawType, nextId]
  );

  const removeLine = useCallback((id: number) => {
    setDrawnLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  return (
    <div className="chart-container w-full" style={{ direction: "ltr" }}>
      {allowDrawing && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 12px",
            background: "rgba(255,255,255,0.05)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            direction: "rtl",
            flexWrap: "wrap",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginLeft: "4px" }}>
            ✏️ צייר קווים:
          </span>
          <button
            onClick={() => setActiveDrawType("support")}
            style={{
              padding: "4px 14px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              background: activeDrawType === "support" ? "#2196F3" : "rgba(33,150,243,0.2)",
              color: "#fff",
              transition: "background 0.15s",
            }}
          >
            תמיכה
          </button>
          <button
            onClick={() => setActiveDrawType("resistance")}
            style={{
              padding: "4px 14px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              background: activeDrawType === "resistance" ? "#FF9800" : "rgba(255,152,0,0.2)",
              color: "#fff",
              transition: "background 0.15s",
            }}
          >
            התנגדות
          </button>
          {drawnLines.length > 0 && (
            <button
              onClick={() => setDrawnLines([])}
              style={{
                padding: "4px 14px",
                borderRadius: "6px",
                fontSize: "13px",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                background: "rgba(239,83,80,0.25)",
                color: "#EF5350",
                marginRight: "8px",
              }}
            >
              🗑 מחק הכל
            </button>
          )}
          <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px" }}>
            לחץ על הגרף כדי להוסיף קו
          </span>
        </div>
      )}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${dim.width} ${dim.height}`}
        width="100%"
        height="auto"
        style={{ display: "block", cursor: allowDrawing ? "crosshair" : "default" }}
        onClick={handleSvgClick}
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

        {/* Drawn support/resistance lines */}
        {allowDrawing && drawnLines.map((line) => {
          const y = priceToY(line.price, priceRange, chartArea);
          const color = line.type === "support" ? "#2196F3" : "#FF9800";
          const label = `${line.type === "support" ? "תמיכה" : "התנגדות"} $${formatPrice(line.price)}`;
          return (
            <g key={line.id}>
              <line
                x1={chartArea.x}
                y1={y}
                x2={chartArea.x + chartArea.width}
                y2={y}
                stroke={color}
                strokeWidth={1.5}
                strokeDasharray="6 3"
                opacity={0.9}
              />
              {/* Label background */}
              <rect
                x={chartArea.x + chartArea.width - 120}
                y={y - 11}
                width={112}
                height={18}
                rx={4}
                fill={color}
                opacity={0.85}
              />
              <text
                x={chartArea.x + chartArea.width - 64}
                y={y + 4}
                fill="#fff"
                fontSize={11}
                fontWeight={700}
                textAnchor="middle"
                style={{ pointerEvents: "none", userSelect: "none" }}
              >
                {label}
              </text>
              {/* Delete hit area */}
              <circle
                cx={chartArea.x + 8}
                cy={y}
                r={7}
                fill={color}
                opacity={0.8}
                style={{ cursor: "pointer" }}
                onClick={(e) => { e.stopPropagation(); removeLine(line.id); }}
              />
              <text
                x={chartArea.x + 8}
                y={y + 4}
                textAnchor="middle"
                fill="#fff"
                fontSize={10}
                fontWeight={900}
                style={{ pointerEvents: "none", userSelect: "none" }}
              >
                ×
              </text>
            </g>
          );
        })}

        {/* Time axis */}
        <TimeAxis candles={candles} dimensions={dim} />
      </svg>
    </div>
  );
}
