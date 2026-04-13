import type { OHLCVCandle, ChartDimensions, PriceRange } from "@/types/chart";

export const DEFAULT_DIMENSIONS: ChartDimensions = {
  width: 900,
  height: 500,
  paddingTop: 20,
  paddingBottom: 30,
  paddingLeft: 10,
  paddingRight: 60,
  volumeHeight: 80,
};

export function getPriceRange(candles: OHLCVCandle[], padding = 0.05): PriceRange {
  let min = Infinity;
  let max = -Infinity;
  for (const c of candles) {
    if (c.low < min) min = c.low;
    if (c.high > max) max = c.high;
  }
  const range = max - min;
  return {
    min: min - range * padding,
    max: max + range * padding,
  };
}

export function getChartArea(dim: ChartDimensions) {
  return {
    x: dim.paddingLeft,
    y: dim.paddingTop,
    width: dim.width - dim.paddingLeft - dim.paddingRight,
    height: dim.height - dim.paddingTop - dim.paddingBottom - dim.volumeHeight,
  };
}

export function getVolumeArea(dim: ChartDimensions) {
  const chartArea = getChartArea(dim);
  return {
    x: dim.paddingLeft,
    y: chartArea.y + chartArea.height + 10,
    width: chartArea.width,
    height: dim.volumeHeight - 10,
  };
}

export function priceToY(price: number, priceRange: PriceRange, chartArea: ReturnType<typeof getChartArea>): number {
  const ratio = (price - priceRange.min) / (priceRange.max - priceRange.min);
  return chartArea.y + chartArea.height - ratio * chartArea.height;
}

export function yToPrice(y: number, priceRange: PriceRange, chartArea: ReturnType<typeof getChartArea>): number {
  const ratio = (chartArea.y + chartArea.height - y) / chartArea.height;
  return priceRange.min + ratio * (priceRange.max - priceRange.min);
}

export function indexToX(index: number, totalCandles: number, chartArea: ReturnType<typeof getChartArea>): number {
  const candleWidth = chartArea.width / totalCandles;
  return chartArea.x + index * candleWidth + candleWidth / 2;
}

export function xToIndex(x: number, totalCandles: number, chartArea: ReturnType<typeof getChartArea>): number {
  const candleWidth = chartArea.width / totalCandles;
  const raw = (x - chartArea.x) / candleWidth;
  return Math.max(0, Math.min(totalCandles - 1, Math.round(raw)));
}

export function getCandleWidth(totalCandles: number, chartArea: ReturnType<typeof getChartArea>): number {
  const fullWidth = chartArea.width / totalCandles;
  return Math.max(2, fullWidth * 0.7);
}

export function getMaxVolume(candles: OHLCVCandle[]): number {
  let max = 0;
  for (const c of candles) {
    if (c.volume > max) max = c.volume;
  }
  return max;
}

export function getGridPrices(priceRange: PriceRange, targetLines = 6): number[] {
  const range = priceRange.max - priceRange.min;
  const rawStep = range / targetLines;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const normalized = rawStep / magnitude;
  let step: number;
  if (normalized <= 1.5) step = magnitude;
  else if (normalized <= 3.5) step = 2 * magnitude;
  else if (normalized <= 7.5) step = 5 * magnitude;
  else step = 10 * magnitude;

  const prices: number[] = [];
  const start = Math.ceil(priceRange.min / step) * step;
  for (let p = start; p <= priceRange.max; p += step) {
    prices.push(Number(p.toFixed(2)));
  }
  return prices;
}

export function formatPrice(price: number): string {
  if (price >= 1000) return price.toFixed(0);
  if (price >= 100) return price.toFixed(1);
  return price.toFixed(2);
}
