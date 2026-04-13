import type { OHLCVCandle } from "@/types/chart";

export type SimulatorScenario = "trending-up" | "trending-down" | "volatile" | "breakout" | "random";

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function buildCandle(baseTime: number, index: number, open: number, close: number, volatilityFactor: number, volumeBase: number): OHLCVCandle {
  const high = Math.max(open, close) + Math.abs(close - open) * randomBetween(0.1, volatilityFactor);
  const low = Math.min(open, close) - Math.abs(close - open) * randomBetween(0.1, volatilityFactor);
  const volume = Math.round(volumeBase * randomBetween(0.6, 1.8));
  return {
    timestamp: baseTime + index * 5 * 60 * 1000,
    open: Number(open.toFixed(2)),
    high: Number(Math.max(high, Math.max(open, close) + 0.01).toFixed(2)),
    low: Number(Math.min(low, Math.min(open, close) - 0.01).toFixed(2)),
    close: Number(close.toFixed(2)),
    volume,
  };
}

function generateTrendingUp(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(120, 180);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();

  for (let i = 0; i < count; i++) {
    // General upward drift with pullbacks
    const isPullback = Math.random() < 0.25;
    const drift = isPullback ? randomBetween(-0.8, -0.2) : randomBetween(0.1, 1.2);
    const change = price * 0.012 * (drift / Math.abs(drift)) * randomBetween(0.3, 1.5);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.8, 300000));
    price = close;
  }
  return candles;
}

function generateTrendingDown(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(160, 220);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();

  for (let i = 0; i < count; i++) {
    const isBounce = Math.random() < 0.25;
    const drift = isBounce ? randomBetween(0.2, 0.8) : randomBetween(-1.2, -0.1);
    const change = price * 0.012 * (drift / Math.abs(drift)) * randomBetween(0.3, 1.5);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.8, 300000));
    price = close;
  }
  return candles;
}

function generateVolatile(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(140, 200);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const centerPrice = price;

  for (let i = 0; i < count; i++) {
    // Mean-reverting but with big swings
    const reversion = (centerPrice - price) * 0.03;
    const randomForce = randomBetween(-2, 2);
    const change = reversion + randomForce;
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 1.2, 450000));
    price = close;
  }
  return candles;
}

function generateBreakout(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(145, 175);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const consolidationEnd = Math.floor(count * 0.6);
  const rangeCenter = price;

  for (let i = 0; i < count; i++) {
    if (i < consolidationEnd) {
      // Tight consolidation range
      const reversion = (rangeCenter - price) * 0.15;
      const noise = randomBetween(-0.4, 0.4);
      const close = price + reversion + noise;
      candles.push(buildCandle(baseTime, i, price, close, 0.5, 200000));
      price = close;
    } else if (i === consolidationEnd) {
      // Breakout candle - big green with volume
      const breakoutSize = price * randomBetween(0.02, 0.035);
      const close = price + breakoutSize;
      const candle = buildCandle(baseTime, i, price, close, 0.3, 700000);
      candle.volume = Math.round(candle.volume * 2.5);
      candles.push(candle);
      price = close;
    } else {
      // Post-breakout continuation
      const drift = randomBetween(0.0, 0.8);
      const change = price * 0.01 * drift;
      const close = price + change;
      candles.push(buildCandle(baseTime, i, price, close, 0.7, 400000));
      price = close;
    }
  }
  return candles;
}

function generateRandom(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(100, 250);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();

  for (let i = 0; i < count; i++) {
    const change = price * 0.02 * (Math.random() - 0.5);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.8, 300000));
    price = close;
  }
  return candles;
}

const SCENARIO_GENERATORS: Record<SimulatorScenario, (count: number) => OHLCVCandle[]> = {
  "trending-up": generateTrendingUp,
  "trending-down": generateTrendingDown,
  "volatile": generateVolatile,
  "breakout": generateBreakout,
  "random": generateRandom,
};

export function generateSimulatorCandles(scenario: SimulatorScenario, count = 100): OHLCVCandle[] {
  const generator = SCENARIO_GENERATORS[scenario];
  return generator(count);
}
