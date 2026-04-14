import type { OHLCVCandle } from "@/types/chart";

export type SimulatorScenario =
  | "trending-up"
  | "trending-down"
  | "volatile"
  | "breakout"
  | "random"
  | "flat-top-breakout"
  | "hod-momentum"
  | "premarket-gap"
  | "volume-surge"
  | "power-hour"
  | "parabolic-fade"
  | "swing-breakout"
  | "swing-pullback"
  | "orb-day"
  | "vwap-bounce-day";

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

function generateFlatTopBreakout(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(45, 70);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const flatTop = price * randomBetween(1.04, 1.08);
  const consolidationEnd = Math.floor(count * 0.55);
  for (let i = 0; i < count; i++) {
    if (i < consolidationEnd) {
      const drift = price > flatTop - 0.3 ? -0.003 : 0.002;
      const change = price * 0.01 * (Math.random() - 0.5 + drift);
      const close = Math.min(flatTop + 0.1, price + change);
      candles.push(buildCandle(baseTime, i, price, close, 0.5, 180000));
      price = close;
    } else if (i === consolidationEnd) {
      const close = flatTop + price * 0.025;
      const c = buildCandle(baseTime, i, price, close, 0.3, 900000);
      c.volume = Math.round(c.volume * 3);
      candles.push(c);
      price = close;
    } else {
      const close = price + price * 0.008 * randomBetween(0, 1.2);
      candles.push(buildCandle(baseTime, i, price, close, 0.6, 350000));
      price = close;
    }
  }
  return candles;
}

function generateHodMomentum(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(80, 130);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  for (let i = 0; i < count; i++) {
    const phase = i / count;
    const drift = phase < 0.4 ? 0.6 : phase < 0.6 ? 0.1 : 0.4;
    const change = price * 0.015 * (Math.random() * drift + 0.1);
    const close = price + change;
    const vol = phase > 0.55 && phase < 0.65 ? 800000 : 300000;
    candles.push(buildCandle(baseTime, i, price, close, 0.5, vol));
    price = close;
  }
  return candles;
}

function generatePremarketGap(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(60, 100);
  const baseTime = new Date(2024, 0, 15, 9, 0).getTime();
  const gapSize = price * randomBetween(0.06, 0.12);
  for (let i = 0; i < 8; i++) {
    const change = price * 0.008 * (Math.random() - 0.4);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.4, 150000));
    price = close;
  }
  price += gapSize;
  for (let i = 8; i < count; i++) {
    const pullback = i < 15 ? -0.1 : 0.3;
    const change = price * 0.015 * (Math.random() - 0.5 + pullback);
    const close = Math.max(price * 0.97, price + change);
    candles.push(buildCandle(baseTime, i, price, close, 0.7, i < 15 ? 600000 : 300000));
    price = close;
  }
  return candles;
}

function generateVolumeSurge(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(20, 50);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const surgeStart = Math.floor(count * 0.35);
  const surgeEnd = surgeStart + 6;
  for (let i = 0; i < count; i++) {
    const inSurge = i >= surgeStart && i < surgeEnd;
    const drift = inSurge ? 0.7 : 0;
    const vol = inSurge ? randomBetween(1200000, 2500000) : randomBetween(100000, 300000);
    const change = price * (inSurge ? 0.025 : 0.008) * (Math.random() - 0.5 + drift);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, inSurge ? 0.5 : 0.8, vol));
    price = close;
  }
  return candles;
}

function generatePowerHour(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(100, 180);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  for (let i = 0; i < count; i++) {
    const phase = i / count;
    const drift = phase < 0.5 ? 0 : phase < 0.7 ? -0.1 : 0.5;
    const vol = phase > 0.7 ? 500000 : 250000;
    const change = price * 0.012 * (Math.random() - 0.5 + drift);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.7, vol));
    price = close;
  }
  return candles;
}

function generateParabolicFade(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(10, 30);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const peakIndex = Math.floor(count * 0.45);
  for (let i = 0; i < count; i++) {
    const isPre = i < peakIndex;
    const drift = isPre ? 1.0 * (1 - i / peakIndex * 0.3) : -0.8;
    const vol = isPre ? randomBetween(400000, 1000000) * (1 + i / peakIndex) : randomBetween(200000, 600000);
    const change = price * (isPre ? 0.03 : 0.025) * (Math.random() * 0.4 + drift);
    const close = Math.max(price * 0.5, price + change);
    candles.push(buildCandle(baseTime, i, price, close, 0.8, vol));
    price = close;
  }
  return candles;
}

function generateSwingBreakout(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(150, 250);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const resistance = price * randomBetween(1.05, 1.10);
  const breakIndex = Math.floor(count * 0.60);
  for (let i = 0; i < count; i++) {
    if (i < breakIndex) {
      const drift = price > resistance - 1 ? -0.002 : 0.001;
      const change = price * 0.008 * (Math.random() - 0.5 + drift);
      const close = Math.min(resistance + 0.2, price + change);
      candles.push(buildCandle(baseTime, i, price, close, 0.4, 200000));
      price = close;
    } else if (i === breakIndex) {
      const close = resistance + price * 0.015;
      const c = buildCandle(baseTime, i, price, close, 0.3, 700000);
      c.volume = Math.round(c.volume * 2.5);
      candles.push(c);
      price = close;
    } else {
      const close = price + price * 0.006 * randomBetween(0.1, 1.0);
      candles.push(buildCandle(baseTime, i, price, close, 0.6, 350000));
      price = close;
    }
  }
  return candles;
}

function generateSwingPullback(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(120, 200);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const maLevel = price;
  for (let i = 0; i < count; i++) {
    const phase = i / count;
    const drift = phase < 0.3 ? 0.4 : phase < 0.55 ? -0.3 : 0.35;
    const distToMa = price - (maLevel + phase * maLevel * 0.05);
    const maForce = distToMa < 0 ? 0.003 : 0;
    const change = price * 0.012 * (Math.random() - 0.5 + drift + maForce);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.6, 300000));
    price = close;
  }
  return candles;
}

function generateOrbDay(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(100, 160);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const orbHigh = price * 1.012;
  for (let i = 0; i < count; i++) {
    if (i < 4) {
      const change = price * 0.006 * (Math.random() - 0.5);
      const close = price + change;
      candles.push(buildCandle(baseTime, i, price, close, 0.6, 250000));
      price = close;
    } else if (i === 4) {
      const close = orbHigh + price * 0.01;
      const c = buildCandle(baseTime, i, price, close, 0.3, 800000);
      c.volume = Math.round(c.volume * 2);
      candles.push(c);
      price = close;
    } else {
      const close = price + price * 0.008 * randomBetween(0.1, 0.9);
      candles.push(buildCandle(baseTime, i, price, close, 0.5, 350000));
      price = close;
    }
  }
  return candles;
}

function generateVwapBounceDay(count: number): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = randomBetween(140, 200);
  const vwap = price * randomBetween(0.97, 1.0);
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  for (let i = 0; i < count; i++) {
    const distToVwap = price - vwap;
    const drift = distToVwap > 4 ? -0.003 : distToVwap < -1 ? 0.005 : 0.002;
    const change = price * 0.012 * (Math.random() - 0.5 + drift);
    const close = price + change;
    candles.push(buildCandle(baseTime, i, price, close, 0.6, 300000));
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
  "flat-top-breakout": generateFlatTopBreakout,
  "hod-momentum": generateHodMomentum,
  "premarket-gap": generatePremarketGap,
  "volume-surge": generateVolumeSurge,
  "power-hour": generatePowerHour,
  "parabolic-fade": generateParabolicFade,
  "swing-breakout": generateSwingBreakout,
  "swing-pullback": generateSwingPullback,
  "orb-day": generateOrbDay,
  "vwap-bounce-day": generateVwapBounceDay,
};

export function generateSimulatorCandles(scenario: SimulatorScenario, count = 100): OHLCVCandle[] {
  const generator = SCENARIO_GENERATORS[scenario];
  return generator(count);
}
