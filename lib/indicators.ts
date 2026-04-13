import type { OHLCVCandle } from "@/types/chart";

export interface IndicatorPoint {
  index: number;
  value: number;
}

export function calculateSMA(candles: OHLCVCandle[], period: number): IndicatorPoint[] {
  const result: IndicatorPoint[] = [];
  for (let i = period - 1; i < candles.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) {
      sum += candles[j].close;
    }
    result.push({ index: i, value: sum / period });
  }
  return result;
}

export function calculateEMA(candles: OHLCVCandle[], period: number): IndicatorPoint[] {
  const result: IndicatorPoint[] = [];
  const multiplier = 2 / (period + 1);

  let sum = 0;
  for (let i = 0; i < period; i++) {
    sum += candles[i].close;
  }
  let ema = sum / period;
  result.push({ index: period - 1, value: ema });

  for (let i = period; i < candles.length; i++) {
    ema = (candles[i].close - ema) * multiplier + ema;
    result.push({ index: i, value: ema });
  }
  return result;
}

export function calculateVWAP(candles: OHLCVCandle[]): IndicatorPoint[] {
  const result: IndicatorPoint[] = [];
  let cumulativeTPV = 0;
  let cumulativeVolume = 0;

  for (let i = 0; i < candles.length; i++) {
    const typicalPrice = (candles[i].high + candles[i].low + candles[i].close) / 3;
    cumulativeTPV += typicalPrice * candles[i].volume;
    cumulativeVolume += candles[i].volume;
    if (cumulativeVolume > 0) {
      result.push({ index: i, value: cumulativeTPV / cumulativeVolume });
    }
  }
  return result;
}

export function calculateRSI(candles: OHLCVCandle[], period = 14): IndicatorPoint[] {
  const result: IndicatorPoint[] = [];
  if (candles.length < period + 1) return result;

  const changes: number[] = [];
  for (let i = 1; i < candles.length; i++) {
    changes.push(candles[i].close - candles[i - 1].close);
  }

  let avgGain = 0;
  let avgLoss = 0;
  for (let i = 0; i < period; i++) {
    if (changes[i] > 0) avgGain += changes[i];
    else avgLoss += Math.abs(changes[i]);
  }
  avgGain /= period;
  avgLoss /= period;

  const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  result.push({ index: period, value: 100 - 100 / (1 + rs) });

  for (let i = period; i < changes.length; i++) {
    const gain = changes[i] > 0 ? changes[i] : 0;
    const loss = changes[i] < 0 ? Math.abs(changes[i]) : 0;
    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;
    const rsI = avgLoss === 0 ? 100 : avgGain / avgLoss;
    result.push({ index: i + 1, value: 100 - 100 / (1 + rsI) });
  }
  return result;
}

export interface BollingerResult {
  upper: IndicatorPoint[];
  middle: IndicatorPoint[];
  lower: IndicatorPoint[];
}

export function calculateBollinger(candles: OHLCVCandle[], period = 20, stdDev = 2): BollingerResult {
  const sma = calculateSMA(candles, period);
  const upper: IndicatorPoint[] = [];
  const lower: IndicatorPoint[] = [];

  for (const point of sma) {
    let sumSqDiff = 0;
    for (let j = point.index - period + 1; j <= point.index; j++) {
      sumSqDiff += Math.pow(candles[j].close - point.value, 2);
    }
    const sd = Math.sqrt(sumSqDiff / period);
    upper.push({ index: point.index, value: point.value + stdDev * sd });
    lower.push({ index: point.index, value: point.value - stdDev * sd });
  }

  return { upper, middle: sma, lower };
}
