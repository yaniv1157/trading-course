"use client";

import type { ChartDimensions, PriceRange } from "@/types/chart";
import { getChartArea, getGridPrices, priceToY, formatPrice } from "@/lib/chart-math";

interface PriceAxisProps {
  dimensions: ChartDimensions;
  priceRange: PriceRange;
}

export function PriceAxis({ dimensions, priceRange }: PriceAxisProps) {
  const chartArea = getChartArea(dimensions);
  const gridPrices = getGridPrices(priceRange);
  const axisX = chartArea.x + chartArea.width + 8;

  return (
    <g className="price-axis">
      {gridPrices.map((price) => {
        const y = priceToY(price, priceRange, chartArea);
        if (y < chartArea.y || y > chartArea.y + chartArea.height) return null;
        return (
          <g key={price}>
            <line
              x1={chartArea.x}
              y1={y}
              x2={chartArea.x + chartArea.width}
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="2,3"
            />
            <text
              x={axisX}
              y={y + 4}
              fill="rgba(255,255,255,0.5)"
              fontSize={11}
              fontFamily="monospace"
              textAnchor="start"
            >
              {formatPrice(price)}
            </text>
          </g>
        );
      })}
    </g>
  );
}
