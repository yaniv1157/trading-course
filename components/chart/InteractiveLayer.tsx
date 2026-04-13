"use client";

import { useCallback, useState } from "react";
import type { OHLCVCandle, ChartDimensions, PriceRange, UserMark, MarkType } from "@/types/chart";
import { getChartArea, xToIndex, yToPrice, indexToX, priceToY } from "@/lib/chart-math";

interface InteractiveLayerProps {
  candles: OHLCVCandle[];
  dimensions: ChartDimensions;
  priceRange: PriceRange;
  userMarks: UserMark[];
  onMarkPlaced?: (mark: UserMark) => void;
  onMarkRemoved?: (index: number) => void;
  activeMarkType?: MarkType;
}

const MARK_COLORS: Record<MarkType, string> = {
  entry: "#4CAF50",
  exit: "#F44336",
  "stop-loss": "#D32F2F",
  "take-profit": "#388E3C",
};

const MARK_LABELS: Record<MarkType, string> = {
  entry: "E",
  exit: "X",
  "stop-loss": "SL",
  "take-profit": "TP",
};

export function InteractiveLayer({
  candles,
  dimensions,
  priceRange,
  userMarks,
  onMarkPlaced,
  onMarkRemoved,
  activeMarkType,
}: InteractiveLayerProps) {
  const chartArea = getChartArea(dimensions);
  const [crosshair, setCrosshair] = useState<{ x: number; y: number } | null>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent<SVGRectElement>) => {
      if (!activeMarkType || !onMarkPlaced) return;
      const svg = e.currentTarget.closest("svg");
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const scaleX = dimensions.width / rect.width;
      const scaleY = dimensions.height / rect.height;
      const svgX = (e.clientX - rect.left) * scaleX;
      const svgY = (e.clientY - rect.top) * scaleY;

      const candleIndex = xToIndex(svgX, candles.length, chartArea);
      const price = yToPrice(svgY, priceRange, chartArea);

      onMarkPlaced({ type: activeMarkType, candleIndex, priceLevel: Number(price.toFixed(2)) });
    },
    [activeMarkType, onMarkPlaced, candles.length, chartArea, priceRange, dimensions]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<SVGRectElement>) => {
      const svg = e.currentTarget.closest("svg");
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const scaleX = dimensions.width / rect.width;
      const scaleY = dimensions.height / rect.height;
      const svgX = (e.clientX - rect.left) * scaleX;
      const svgY = (e.clientY - rect.top) * scaleY;
      setCrosshair({ x: svgX, y: svgY });
    },
    [dimensions]
  );

  return (
    <g className="interactive-layer">
      {/* Crosshair */}
      {crosshair && activeMarkType && (
        <>
          <line
            x1={chartArea.x}
            y1={crosshair.y}
            x2={chartArea.x + chartArea.width}
            y2={crosshair.y}
            stroke="rgba(255,255,255,0.2)"
            strokeDasharray="2,2"
            pointerEvents="none"
          />
          <line
            x1={crosshair.x}
            y1={chartArea.y}
            x2={crosshair.x}
            y2={chartArea.y + chartArea.height}
            stroke="rgba(255,255,255,0.2)"
            strokeDasharray="2,2"
            pointerEvents="none"
          />
        </>
      )}

      {/* User marks */}
      {userMarks.map((mark, idx) => {
        const cx = indexToX(mark.candleIndex, candles.length, chartArea);
        const cy = priceToY(mark.priceLevel, priceRange, chartArea);
        const color = MARK_COLORS[mark.type];
        const label = MARK_LABELS[mark.type];

        return (
          <g
            key={idx}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              onMarkRemoved?.(idx);
            }}
          >
            <circle cx={cx} cy={cy} r={10} fill={color} opacity={0.9} />
            <text x={cx} y={cy + 4} textAnchor="middle" fill="#FFF" fontSize={9} fontWeight={700}>
              {label}
            </text>
          </g>
        );
      })}

      {/* Click capture area */}
      <rect
        x={chartArea.x}
        y={chartArea.y}
        width={chartArea.width}
        height={chartArea.height}
        fill="transparent"
        style={{ cursor: activeMarkType ? "crosshair" : "default" }}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCrosshair(null)}
      />
    </g>
  );
}
