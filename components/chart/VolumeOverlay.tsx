"use client";

import type { OHLCVCandle, ChartDimensions } from "@/types/chart";
import { getVolumeArea, getMaxVolume, indexToX, getCandleWidth, getChartArea } from "@/lib/chart-math";

interface VolumeOverlayProps {
  candles: OHLCVCandle[];
  dimensions: ChartDimensions;
}

export function VolumeOverlay({ candles, dimensions }: VolumeOverlayProps) {
  const volumeArea = getVolumeArea(dimensions);
  const chartArea = getChartArea(dimensions);
  const maxVol = getMaxVolume(candles);
  if (maxVol === 0) return null;

  const candleW = getCandleWidth(candles.length, chartArea);

  return (
    <g className="volume-overlay">
      {candles.map((candle, i) => {
        const x = indexToX(i, candles.length, chartArea);
        const barHeight = (candle.volume / maxVol) * volumeArea.height;
        const isUp = candle.close >= candle.open;

        return (
          <rect
            key={i}
            x={x - candleW / 2}
            y={volumeArea.y + volumeArea.height - barHeight}
            width={candleW}
            height={barHeight}
            fill={isUp ? "rgba(38,166,154,0.3)" : "rgba(239,83,80,0.3)"}
          />
        );
      })}
    </g>
  );
}
