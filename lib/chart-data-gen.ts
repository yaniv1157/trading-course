import type { OHLCVCandle } from "@/types/chart";

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function generateBaseCandles(count: number, startPrice: number, volatility = 0.02, drift = 0): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  let price = startPrice;
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  for (let i = 0; i < count; i++) {
    const change = price * volatility * (Math.random() - 0.5 + drift);
    const open = price;
    const close = price + change;
    const high = Math.max(open, close) + Math.abs(change) * randomBetween(0.1, 0.8);
    const low = Math.min(open, close) - Math.abs(change) * randomBetween(0.1, 0.8);
    const volume = Math.round(randomBetween(100000, 500000) * (1 + Math.abs(change / price) * 5));
    candles.push({ timestamp: baseTime + i * 5 * 60 * 1000, open: Number(open.toFixed(2)), high: Number(high.toFixed(2)), low: Number(low.toFixed(2)), close: Number(close.toFixed(2)), volume });
    price = close;
  }
  return candles;
}

function fixTimestamps(candles: OHLCVCandle[], startTime?: number): void {
  const base = startTime ?? new Date(2024, 0, 15, 9, 30).getTime();
  candles.forEach((c, i) => { c.timestamp = base + i * 5 * 60 * 1000; });
}

export function generateUptrendData(count = 50): OHLCVCandle[] { return generateBaseCandles(count, 150, 0.015, 0.003); }
export function generateDowntrendData(count = 50): OHLCVCandle[] { return generateBaseCandles(count, 180, 0.015, -0.003); }
export function generateSidewaysData(count = 50): OHLCVCandle[] { return generateBaseCandles(count, 155, 0.01, 0); }
export function generateBasicCandleData(count = 30): OHLCVCandle[] { return generateBaseCandles(count, 100, 0.02, 0.001); }

export function generateDojiPattern(): OHLCVCandle[] {
  const candles = generateDowntrendData(20);
  const last = candles[candles.length - 1];
  const dojiPrice = last.close;
  candles.push({ timestamp: last.timestamp + 5 * 60 * 1000, open: dojiPrice, high: dojiPrice + 0.8, low: dojiPrice - 0.8, close: dojiPrice + 0.05, volume: 350000 });
  const recovery = generateBaseCandles(8, dojiPrice + 0.5, 0.015, 0.004);
  recovery.forEach((c, i) => { c.timestamp = candles[candles.length - 1].timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...candles, ...recovery];
}

export function generateHammerPattern(): OHLCVCandle[] {
  const candles = generateDowntrendData(18);
  const last = candles[candles.length - 1];
  const hammerClose = last.close + 0.3;
  candles.push({ timestamp: last.timestamp + 5 * 60 * 1000, open: last.close, high: hammerClose + 0.2, low: last.close - 3, close: hammerClose, volume: 600000 });
  const recovery = generateBaseCandles(10, hammerClose + 0.5, 0.015, 0.005);
  recovery.forEach((c, i) => { c.timestamp = candles[candles.length - 1].timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...candles, ...recovery];
}

export function generateShootingStarPattern(): OHLCVCandle[] {
  const uptrend = generateBaseCandles(18, 140, 0.015, 0.004);
  const last = uptrend[uptrend.length - 1];
  uptrend.push({ timestamp: last.timestamp + 5 * 60 * 1000, open: last.close, high: last.close + 3.5, low: last.close - 0.2, close: last.close + 0.3, volume: 550000 });
  const decline = generateBaseCandles(10, uptrend[uptrend.length - 1].close - 0.5, 0.015, -0.005);
  decline.forEach((c, i) => { c.timestamp = uptrend[uptrend.length - 1].timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...uptrend, ...decline];
}

export function generateEngulfingPattern(): OHLCVCandle[] {
  const candles = generateDowntrendData(18);
  const last = candles[candles.length - 1];
  candles.push({ timestamp: last.timestamp + 5 * 60 * 1000, open: last.close - 0.5, high: last.open + 1, low: last.close - 0.8, close: last.open + 0.8, volume: 700000 });
  const recovery = generateBaseCandles(10, candles[candles.length - 1].close, 0.015, 0.004);
  recovery.forEach((c, i) => { c.timestamp = candles[candles.length - 1].timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...candles, ...recovery];
}

export function generateMorningStarPattern(): OHLCVCandle[] {
  const downtrend = generateBaseCandles(15, 170, 0.015, -0.004);
  const last = downtrend[downtrend.length - 1];
  const t = last.timestamp + 5 * 60 * 1000;
  const bigRed = { timestamp: t, open: last.close, high: last.close + 0.3, low: last.close - 3.5, close: last.close - 3.2, volume: 500000 };
  const smallBody = { timestamp: t + 5 * 60 * 1000, open: bigRed.close - 0.3, high: bigRed.close + 0.2, low: bigRed.close - 0.8, close: bigRed.close - 0.1, volume: 200000 };
  const bigGreen = { timestamp: t + 10 * 60 * 1000, open: smallBody.close + 0.2, high: bigRed.open + 0.5, low: smallBody.close, close: bigRed.open + 0.3, volume: 650000 };
  const recovery = generateBaseCandles(10, bigGreen.close + 0.5, 0.015, 0.004);
  recovery.forEach((c, i) => { c.timestamp = bigGreen.timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...downtrend, bigRed, smallBody, bigGreen, ...recovery];
}

export function generateThreeWhiteSoldiersPattern(): OHLCVCandle[] {
  const base = generateBaseCandles(15, 130, 0.01, -0.002);
  const last = base[base.length - 1];
  let p = last.close;
  for (let i = 0; i < 3; i++) {
    const open = p + 0.1;
    const close = open + randomBetween(1.5, 2.5);
    base.push({ timestamp: last.timestamp + (i + 1) * 5 * 60 * 1000, open: Number(open.toFixed(2)), high: Number((close + 0.2).toFixed(2)), low: Number((open - 0.15).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(400000, 700000)) });
    p = close;
  }
  const cont = generateBaseCandles(8, p, 0.015, 0.003);
  cont.forEach((c, i) => { c.timestamp = base[base.length - 1].timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...base, ...cont];
}

export function generateDoubleTopPattern(): OHLCVCandle[] {
  const all = [...generateBaseCandles(12, 150, 0.015, 0.004), ...generateBaseCandles(8, 158, 0.015, -0.003), ...generateBaseCandles(10, 154, 0.015, 0.004), ...generateBaseCandles(10, 159, 0.02, -0.005)];
  fixTimestamps(all); return all;
}

export function generateDoubleBottomPattern(): OHLCVCandle[] {
  const all = [...generateBaseCandles(10, 170, 0.015, -0.004), ...generateBaseCandles(8, 163, 0.015, 0.003), ...generateBaseCandles(8, 167, 0.015, -0.004), ...generateBaseCandles(10, 162, 0.02, 0.005)];
  fixTimestamps(all); return all;
}

export function generateHeadAndShouldersPattern(): OHLCVCandle[] {
  const all = [...generateBaseCandles(8, 150, 0.015, 0.004), ...generateBaseCandles(5, 156, 0.015, -0.003), ...generateBaseCandles(8, 153, 0.015, 0.006), ...generateBaseCandles(5, 162, 0.015, -0.005), ...generateBaseCandles(6, 155, 0.015, 0.003), ...generateBaseCandles(8, 158, 0.02, -0.006)];
  fixTimestamps(all); return all;
}

export function generateTrianglePattern(type: "ascending" | "descending" | "symmetric" = "ascending"): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  let price = 155;
  for (let i = 0; i < 35; i++) {
    const progress = i / 35;
    const currentSupport = 148 + (type === "ascending" ? progress * 8 : type === "descending" ? 0 : progress * 4);
    const currentResistance = type === "ascending" ? 160 : type === "descending" ? 160 - progress * 8 : 160 - progress * 4;
    const mid = (currentSupport + currentResistance) / 2;
    const drift = price > mid ? -0.002 : 0.002;
    const change = price * (0.008 + 0.005 * (1 - progress)) * (Math.random() - 0.5 + drift);
    const open = price;
    const close = Math.min(currentResistance + 0.3, Math.max(currentSupport - 0.3, price + change));
    const high = Math.min(currentResistance + 0.5, Math.max(open, close) + Math.abs(change) * randomBetween(0.1, 0.4));
    const low = Math.max(currentSupport - 0.5, Math.min(open, close) - Math.abs(change) * randomBetween(0.1, 0.4));
    candles.push({ timestamp: baseTime + i * 5 * 60 * 1000, open: Number(open.toFixed(2)), high: Number(high.toFixed(2)), low: Number(low.toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(100000, 350000) * (1 - progress * 0.4)) });
    price = close;
  }
  const breakout = generateBaseCandles(8, price, 0.02, type === "descending" ? -0.007 : 0.007);
  breakout.forEach((c, i) => { c.timestamp = candles[candles.length - 1].timestamp + (i + 1) * 5 * 60 * 1000; });
  return [...candles, ...breakout];
}

export function generateBullFlagPattern(): OHLCVCandle[] {
  const all = [...generateBaseCandles(8, 140, 0.02, 0.008), ...generateBaseCandles(10, 152, 0.008, -0.001), ...generateBaseCandles(8, 150, 0.02, 0.007)];
  fixTimestamps(all); return all;
}

export function generateCupAndHandlePattern(): OHLCVCandle[] {
  const all = [...generateBaseCandles(6, 165, 0.01, 0), ...generateBaseCandles(10, 165, 0.015, -0.003), ...generateBaseCandles(6, 158, 0.008, 0), ...generateBaseCandles(10, 158, 0.015, 0.003), ...generateBaseCandles(6, 165, 0.008, -0.001), ...generateBaseCandles(6, 164, 0.02, 0.006)];
  fixTimestamps(all); return all;
}

export function generateGapUpPattern(): OHLCVCandle[] {
  const pre = generateBaseCandles(10, 100, 0.01, 0);
  const gapPrice = pre[pre.length - 1].close * 1.05;
  const after = generateBaseCandles(20, gapPrice, 0.015, 0.002);
  const all = [...pre, ...after];
  fixTimestamps(all, new Date(2024, 0, 15, 9, 0).getTime()); return all;
}

export function generateSupportBounceData(): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  const supportLevel = 148;
  let price = 155;
  for (let i = 0; i < 40; i++) {
    const distToSupport = price - supportLevel;
    const drift = distToSupport < 3 ? 0.004 : -0.002;
    const change = price * 0.015 * (Math.random() - 0.5 + drift);
    const open = price;
    const close = Math.max(supportLevel - 0.5, price + change);
    const high = Math.max(open, close) + Math.abs(change) * randomBetween(0.1, 0.5);
    const low = Math.max(supportLevel - 0.3, Math.min(open, close) - Math.abs(change) * randomBetween(0.1, 0.5));
    candles.push({ timestamp: baseTime + i * 5 * 60 * 1000, open: Number(open.toFixed(2)), high: Number(high.toFixed(2)), low: Number(low.toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(100000, 400000)) });
    price = close;
  }
  return candles;
}

export function generateVWAPBounceData(): OHLCVCandle[] {
  const candles: OHLCVCandle[] = [];
  const baseTime = new Date(2024, 0, 15, 9, 30).getTime();
  let price = 160;
  for (let i = 0; i < 40; i++) {
    const distToVwap = price - 158;
    const drift = distToVwap > 3 ? -0.002 : distToVwap < -1 ? 0.004 : 0.001;
    const change = price * 0.012 * (Math.random() - 0.5 + drift);
    const open = price;
    const close = price + change;
    const high = Math.max(open, close) + Math.abs(change) * randomBetween(0.2, 0.6);
    const low = Math.min(open, close) - Math.abs(change) * randomBetween(0.2, 0.6);
    candles.push({ timestamp: baseTime + i * 5 * 60 * 1000, open: Number(open.toFixed(2)), high: Number(high.toFixed(2)), low: Number(low.toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(150000, 500000)) });
    price = close;
  }
  return candles;
}

export function generateORBData(): OHLCVCandle[] {
  const all = [...generateBaseCandles(6, 152, 0.008, 0), ...generateBaseCandles(20, 153, 0.015, 0.004)];
  fixTimestamps(all); return all;
}

export function generateRedToGreenData(): OHLCVCandle[] {
  const all = [...generateBaseCandles(5, 100, 0.01, 0), ...generateBaseCandles(8, 97, 0.015, -0.002), ...generateBaseCandles(15, 95, 0.015, 0.005)];
  fixTimestamps(all, new Date(2024, 0, 15, 9, 0).getTime()); return all;
}

export function generateReversalData(): OHLCVCandle[] {
  const all = [...generateBaseCandles(20, 175, 0.015, -0.004), ...generateBaseCandles(3, 163, 0.025, -0.008), ...generateBaseCandles(15, 157, 0.02, 0.005)];
  fixTimestamps(all); return all;
}

export function generateABCDPattern(): OHLCVCandle[] {
  const all = [...generateBaseCandles(8, 140, 0.015, 0.005), ...generateBaseCandles(6, 148, 0.012, -0.003), ...generateBaseCandles(8, 145, 0.015, 0.005), ...generateBaseCandles(6, 152, 0.012, -0.003), ...generateBaseCandles(6, 149, 0.015, 0.004)];
  fixTimestamps(all); return all;
}

export function generateMomentumScalpData(): OHLCVCandle[] {
  const quiet = generateBaseCandles(10, 50, 0.008, 0);
  const spike: OHLCVCandle[] = [];
  let p = quiet[quiet.length - 1].close;
  for (let i = 0; i < 8; i++) {
    const open = p;
    const close = p + randomBetween(0.3, 0.8);
    spike.push({ timestamp: 0, open: Number(open.toFixed(2)), high: Number((close + randomBetween(0.1, 0.3)).toFixed(2)), low: Number((open - randomBetween(0.05, 0.15)).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(500000, 1200000)) });
    p = close;
  }
  const cooldown = generateBaseCandles(8, p, 0.01, -0.001);
  const all = [...quiet, ...spike, ...cooldown];
  fixTimestamps(all); return all;
}

export function generateMultiTimeframeData(): OHLCVCandle[] { return generateBaseCandles(60, 155, 0.015, 0.002); }

export function generateFibonacciRetracementData(): OHLCVCandle[] {
  const up = generateBaseCandles(20, 100, 0.015, 0.006);
  const peak = up[up.length - 1].close;
  const retrace = generateBaseCandles(15, peak, 0.012, -0.004);
  const resumePrice = retrace[retrace.length - 1].close;
  const resume = generateBaseCandles(12, resumePrice, 0.015, 0.005);
  const all = [...up, ...retrace, ...resume];
  fixTimestamps(all); return all;
}

export function generateATRData(): OHLCVCandle[] {
  const quiet = generateBaseCandles(15, 150, 0.007, 0);
  const volatile_ = generateBaseCandles(10, quiet[quiet.length - 1].close, 0.025, 0.001);
  const quiet2 = generateBaseCandles(12, volatile_[volatile_.length - 1].close, 0.008, 0);
  const all = [...quiet, ...volatile_, ...quiet2];
  fixTimestamps(all); return all;
}

export function generateFlatTopBreakoutData(): OHLCVCandle[] {
  const base = generateBaseCandles(8, 55, 0.015, 0.003);
  const flatTop = base[base.length - 1].close;
  const consolidation: OHLCVCandle[] = [];
  let p = flatTop;
  for (let i = 0; i < 12; i++) {
    const open = p;
    const close = Math.min(flatTop + 0.2, Math.max(flatTop - 1.5, p + (Math.random() - 0.55) * 0.8));
    consolidation.push({ timestamp: 0, open: Number(open.toFixed(2)), high: Number(Math.min(flatTop + 0.3, Math.max(open, close) + 0.2).toFixed(2)), low: Number((Math.min(open, close) - 0.15).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(80000, 180000)) });
    p = close;
  }
  const breakoutOpen = flatTop + 0.1;
  const breakoutClose = flatTop + 2.5;
  consolidation.push({ timestamp: 0, open: Number(breakoutOpen.toFixed(2)), high: Number((breakoutClose + 0.3).toFixed(2)), low: Number((breakoutOpen - 0.1).toFixed(2)), close: Number(breakoutClose.toFixed(2)), volume: Math.round(randomBetween(600000, 1200000)) });
  const continuation = generateBaseCandles(8, breakoutClose, 0.015, 0.004);
  const all = [...base, ...consolidation, ...continuation];
  fixTimestamps(all); return all;
}

export function generateHODBreakData(): OHLCVCandle[] {
  const morning = generateBaseCandles(10, 80, 0.015, 0.003);
  const hod = morning[morning.length - 1].close;
  const pullback = generateBaseCandles(8, hod, 0.012, -0.002);
  const breakout = generateBaseCandles(10, pullback[pullback.length - 1].close, 0.018, 0.007);
  const all = [...morning, ...pullback, ...breakout];
  fixTimestamps(all, new Date(2024, 0, 15, 9, 30).getTime()); return all;
}

export function generatePremarketHighBreakData(): OHLCVCandle[] {
  const premarketLow: OHLCVCandle[] = [];
  let p = 40;
  const preBase = new Date(2024, 0, 15, 8, 0).getTime();
  for (let i = 0; i < 8; i++) {
    const close = p + randomBetween(0.05, 0.6);
    premarketLow.push({ timestamp: preBase + i * 5 * 60 * 1000, open: Number(p.toFixed(2)), high: Number((close + 0.2).toFixed(2)), low: Number((p - 0.1).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(50000, 150000)) });
    p = close;
  }
  const pmHigh = p;
  const openCandles = generateBaseCandles(5, pmHigh - 0.5, 0.01, 0);
  const breakOpen = pmHigh - 0.3;
  const breakClose = pmHigh + 1.8;
  const breakCandle: OHLCVCandle = { timestamp: 0, open: Number(breakOpen.toFixed(2)), high: Number((breakClose + 0.4).toFixed(2)), low: Number((breakOpen - 0.1).toFixed(2)), close: Number(breakClose.toFixed(2)), volume: Math.round(randomBetween(500000, 900000)) };
  const continuation = generateBaseCandles(10, breakClose, 0.015, 0.004);
  const all = [...premarketLow, ...openCandles, breakCandle, ...continuation];
  fixTimestamps(all, preBase); return all;
}

export function generateVolumeSurgeData(): OHLCVCandle[] {
  const quiet = generateBaseCandles(12, 22, 0.008, 0);
  const surgeCandles: OHLCVCandle[] = [];
  let p = quiet[quiet.length - 1].close;
  for (let i = 0; i < 6; i++) {
    const open = p;
    const close = p + randomBetween(0.4, 1.1);
    surgeCandles.push({ timestamp: 0, open: Number(open.toFixed(2)), high: Number((close + 0.2).toFixed(2)), low: Number((open - 0.05).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(800000, 2000000)) });
    p = close;
  }
  const cool = generateBaseCandles(10, p, 0.015, -0.001);
  const all = [...quiet, ...surgeCandles, ...cool];
  fixTimestamps(all); return all;
}

export function generatePowerHourData(): OHLCVCandle[] {
  const earlySession = generateBaseCandles(20, 150, 0.01, 0.001);
  const midday = generateBaseCandles(15, earlySession[earlySession.length - 1].close, 0.007, 0);
  const powerHour = generateBaseCandles(12, midday[midday.length - 1].close, 0.018, 0.005);
  const all = [...earlySession, ...midday, ...powerHour];
  fixTimestamps(all, new Date(2024, 0, 15, 9, 30).getTime()); return all;
}

export function generateParabolicFadeData(): OHLCVCandle[] {
  const base = generateBaseCandles(6, 15, 0.02, 0.003);
  const parabolic: OHLCVCandle[] = [];
  let p = base[base.length - 1].close;
  for (let i = 0; i < 10; i++) {
    const boost = 0.04 * (1 + i * 0.15);
    const open = p;
    const close = p * (1 + boost);
    parabolic.push({ timestamp: 0, open: Number(open.toFixed(2)), high: Number((close + p * 0.01).toFixed(2)), low: Number((open * 0.995).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(300000, 800000) * (1 + i * 0.2)) });
    p = close;
  }
  const peak = p;
  const fade = generateBaseCandles(15, peak, 0.025, -0.008);
  const all = [...base, ...parabolic, ...fade];
  fixTimestamps(all); return all;
}

export function generateSwingBreakoutData(): OHLCVCandle[] {
  const base = generateBaseCandles(18, 200, 0.01, 0);
  const resistanceLevel = base[base.length - 1].close * 1.04;
  const consol: OHLCVCandle[] = [];
  let p = base[base.length - 1].close;
  for (let i = 0; i < 14; i++) {
    const close = Math.min(resistanceLevel + 0.3, Math.max(p * 0.975, p + (Math.random() - 0.5) * p * 0.008));
    consol.push({ timestamp: 0, open: Number(p.toFixed(2)), high: Number(Math.min(resistanceLevel + 0.5, Math.max(p, close) + p * 0.003).toFixed(2)), low: Number((Math.min(p, close) - p * 0.003).toFixed(2)), close: Number(close.toFixed(2)), volume: Math.round(randomBetween(100000, 250000)) });
    p = close;
  }
  const brkOpen = resistanceLevel * 0.999;
  const brkClose = resistanceLevel * 1.018;
  consol.push({ timestamp: 0, open: Number(brkOpen.toFixed(2)), high: Number((brkClose * 1.005).toFixed(2)), low: Number((brkOpen * 0.997).toFixed(2)), close: Number(brkClose.toFixed(2)), volume: Math.round(randomBetween(600000, 1100000)) });
  const continuation = generateBaseCandles(14, brkClose, 0.012, 0.003);
  const all = [...base, ...consol, ...continuation];
  fixTimestamps(all); return all;
}

export function generateSwingPullbackData(): OHLCVCandle[] {
  const uptrend = generateBaseCandles(18, 180, 0.014, 0.004);
  const peak = uptrend[uptrend.length - 1].close;
  const pullback = generateBaseCandles(12, peak, 0.012, -0.003);
  const resumePrice = pullback[pullback.length - 1].close;
  const resume = generateBaseCandles(14, resumePrice, 0.014, 0.004);
  const all = [...uptrend, ...pullback, ...resume];
  fixTimestamps(all); return all;
}

export function generateWeeklyGapData(): OHLCVCandle[] {
  const prevWeek = generateBaseCandles(10, 120, 0.01, 0.001);
  const gapOpen = prevWeek[prevWeek.length - 1].close * 1.08;
  const firstDay = generateBaseCandles(8, gapOpen, 0.015, 0.002);
  const retest = generateBaseCandles(8, firstDay[firstDay.length - 1].close, 0.012, -0.001);
  const breakup = generateBaseCandles(12, retest[retest.length - 1].close, 0.013, 0.004);
  const all = [...prevWeek, ...firstDay, ...retest, ...breakup];
  fixTimestamps(all); return all;
}

export function generateBreakoutRetestData(): OHLCVCandle[] {
  const pre = generateBaseCandles(10, 250, 0.01, 0.002);
  const brkLevel = pre[pre.length - 1].close * 1.03;
  const breakoutCandle: OHLCVCandle = { timestamp: 0, open: Number((brkLevel * 0.998).toFixed(2)), high: Number((brkLevel * 1.015).toFixed(2)), low: Number((brkLevel * 0.995).toFixed(2)), close: Number((brkLevel * 1.012).toFixed(2)), volume: 900000 };
  const runup = generateBaseCandles(6, brkLevel * 1.012, 0.012, 0.003);
  const retest = generateBaseCandles(8, runup[runup.length - 1].close, 0.012, -0.003);
  const retestBounce = generateBaseCandles(12, retest[retest.length - 1].close, 0.013, 0.004);
  const all = [...pre, breakoutCandle, ...runup, ...retest, ...retestBounce];
  fixTimestamps(all); return all;
}

export function generateRiskManagementData(): OHLCVCandle[] {
  const all = [...generateBaseCandles(10, 100, 0.01, 0), ...generateBaseCandles(15, 101, 0.015, 0.003), ...generateBaseCandles(10, 106, 0.015, -0.002)];
  fixTimestamps(all); return all;
}
