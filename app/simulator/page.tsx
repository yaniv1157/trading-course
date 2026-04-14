"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CandlestickChart } from "@/components/chart/CandlestickChart";
import { useSimulatorStore, type TradeRecord } from "@/stores/simulator-store";
import type { SimulatorScenario } from "@/lib/simulator-data";
import type { ChartAnnotation } from "@/types/chart";

const SCENARIOS: { value: SimulatorScenario; label: string; group?: string }[] = [
  { value: "trending-up", label: "מגמת עלייה" },
  { value: "trending-down", label: "מגמת ירידה" },
  { value: "volatile", label: "תנודתיות גבוהה" },
  { value: "breakout", label: "פריצה כללית" },
  { value: "random", label: "אקראי" },
  { value: "orb-day", label: "פריצת טווח פתיחה", group: "Day Trading" },
  { value: "vwap-bounce-day", label: "קפיצה מ-VWAP", group: "Day Trading" },
  { value: "flat-top-breakout", label: "Flat Top Breakout", group: "Day Trading" },
  { value: "hod-momentum", label: "מומנטום HOD", group: "Day Trading" },
  { value: "premarket-gap", label: "פריצת גאפ פרה-מארקט", group: "Day Trading" },
  { value: "volume-surge", label: "Volume Surge", group: "Day Trading" },
  { value: "power-hour", label: "Power Hour", group: "Day Trading" },
  { value: "parabolic-fade", label: "Parabolic Fade", group: "Day Trading" },
  { value: "swing-breakout", label: "פריצת Swing", group: "Swing Trading" },
  { value: "swing-pullback", label: "Pullback ל-MA (Swing)", group: "Swing Trading" },
];

const SPEED_OPTIONS = [
  { value: 2000, label: "איטי" },
  { value: 1000, label: "רגיל" },
  { value: 500, label: "מהיר" },
];

const SHARE_PRESETS = [10, 50, 100];

function formatCurrency(value: number): string {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatPnl(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${formatCurrency(value)}`;
}

export default function SimulatorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [customShares, setCustomShares] = useState<string>("");
  const [selectedShares, setSelectedShares] = useState<number>(10);

  const {
    balance,
    initialBalance,
    position,
    candles,
    visibleCandleCount,
    trades,
    isPlaying,
    speed,
    scenario,
    isFinished,
    startSimulation,
    advanceCandle,
    buyShares,
    sellPosition,
    togglePlay,
    setSpeed,
    resetSimulator,
  } = useSimulatorStore();

  // Auto-advance logic
  useEffect(() => {
    if (isPlaying && !isFinished) {
      intervalRef.current = setInterval(() => {
        advanceCandle();
      }, speed);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, speed, isFinished, advanceCandle]);

  // Start first simulation on mount — use ?scenario= param if provided
  useEffect(() => {
    const scenarioParam = searchParams.get("scenario") as SimulatorScenario | null;
    const validScenarios = SCENARIOS.map((s) => s.value);
    const initial = scenarioParam && validScenarios.includes(scenarioParam) ? scenarioParam : "trending-up";
    startSimulation(initial);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleCandles = candles.slice(0, visibleCandleCount);
  const currentPrice = visibleCandles.length > 0 ? visibleCandles[visibleCandles.length - 1].close : 0;

  // Calculate unrealized P&L
  const unrealizedPnl = position ? (currentPrice - position.entryPrice) * position.shares : 0;
  const totalRealizedPnl = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const totalPnl = totalRealizedPnl + unrealizedPnl;
  const positionValue = position ? currentPrice * position.shares : 0;
  const totalEquity = balance + positionValue;

  // Win rate
  const winCount = trades.filter((t) => t.pnl > 0).length;
  const winRate = trades.length > 0 ? Math.round((winCount / trades.length) * 100) : 0;

  // Build annotations from trades
  const annotations: ChartAnnotation[] = [];
  for (const trade of trades) {
    annotations.push({
      type: "entry-marker",
      fromIndex: trade.entryIndex,
      priceLevel: trade.entryPrice,
      label: "קנייה",
      color: "#4CAF50",
    });
    annotations.push({
      type: "exit-marker",
      fromIndex: trade.exitIndex,
      priceLevel: trade.exitPrice,
      label: "מכירה",
      color: "#F44336",
    });
  }
  // Show current position entry
  if (position) {
    annotations.push({
      type: "entry-marker",
      fromIndex: position.entryIndex,
      priceLevel: position.entryPrice,
      label: "כניסה",
      color: "#FFD300",
    });
  }

  const handleBuy = useCallback(() => {
    const shares = customShares ? parseInt(customShares, 10) : selectedShares;
    if (shares > 0) {
      buyShares(shares);
      setCustomShares("");
    }
  }, [customShares, selectedShares, buyShares]);

  const handleScenarioChange = useCallback((newScenario: SimulatorScenario) => {
    startSimulation(newScenario);
  }, [startSimulation]);

  const handleNewSimulation = useCallback(() => {
    startSimulation(scenario);
  }, [startSimulation, scenario]);

  const maxAffordableShares = currentPrice > 0 ? Math.floor(balance / currentPrice) : 0;

  return (
    <div className="min-h-screen flex flex-col" style={{ direction: "rtl" }}>
      {/* Header */}
      <header className="section-darkest px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/")}
              className="text-white/60 hover:text-white text-base transition-colors"
            >
              → חזרה לקורס
            </button>
            <h1 className="text-2xl font-bold text-white">סימולטור מסחר</h1>
          </div>
          <div className="flex items-center gap-6">
            {/* Balance */}
            <div className="text-left">
              <div className="text-white/50 text-sm">יתרה כוללת</div>
              <div className="text-white text-xl font-bold ltr-inline">{formatCurrency(totalEquity)}</div>
            </div>
            {/* P&L */}
            <div className="text-left">
              <div className="text-white/50 text-sm">רווח/הפסד</div>
              <div
                className={`text-xl font-bold ltr-inline ${totalPnl >= 0 ? "text-green-400" : "text-red-400"}`}
              >
                {formatPnl(totalPnl)}
              </div>
            </div>
            {/* Position */}
            {position && (
              <div className="text-left border-r border-white/20 pr-6">
                <div className="text-white/50 text-sm">פוזיציה פתוחה</div>
                <div className="text-yellow-300 text-base font-bold ltr-inline">
                  {position.shares} מניות @ {formatCurrency(position.entryPrice)}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 section-dark px-6 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Left: Chart + Controls */}
          <div className="flex flex-col gap-4">
            {/* Chart */}
            <div className="relative">
              <CandlestickChart
                candles={visibleCandles}
                annotations={annotations}
                dimensions={{ width: 900, height: 420 }}
              />
              {/* Current price overlay */}
              {visibleCandles.length > 0 && (
                <div className="absolute top-3 left-3 bg-black/70 rounded px-3 py-1.5 backdrop-blur-sm">
                  <span className="text-white/50 text-sm ml-2">מחיר נוכחי</span>
                  <span className="text-white text-lg font-bold ltr-inline">
                    {formatCurrency(currentPrice)}
                  </span>
                </div>
              )}
              {/* Finished overlay */}
              {isFinished && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-lg backdrop-blur-sm">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">סיום סימולציה</h2>
                    <div className="flex gap-8 justify-center mb-6">
                      <div>
                        <div className="text-white/50 text-base">רווח כולל</div>
                        <div className={`text-2xl font-bold ltr-inline ${totalPnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                          {formatPnl(totalPnl)}
                        </div>
                      </div>
                      <div>
                        <div className="text-white/50 text-base">עסקאות</div>
                        <div className="text-2xl font-bold text-white">{trades.length}</div>
                      </div>
                      <div>
                        <div className="text-white/50 text-base">אחוז הצלחה</div>
                        <div className="text-2xl font-bold text-white">{winRate}%</div>
                      </div>
                    </div>
                    <button onClick={handleNewSimulation} className="btn-yellow text-lg px-8 py-3">
                      סימולציה חדשה
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Playback Controls */}
            <div className="card-brutalist p-4 flex items-center justify-between flex-wrap gap-4" style={{ background: "var(--color-navy)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div className="flex items-center gap-3">
                {/* Play/Pause */}
                <button
                  onClick={togglePlay}
                  disabled={isFinished}
                  className="btn-primary px-5 py-2 text-lg disabled:opacity-40"
                >
                  {isPlaying ? "⏸ עצור" : "▶ הפעל"}
                </button>
                {/* Advance one */}
                <button
                  onClick={advanceCandle}
                  disabled={isFinished || isPlaying}
                  className="btn-outline text-white border-white/30 hover:bg-white/10 px-4 py-2 text-base disabled:opacity-30"
                >
                  קדימה ←
                </button>
              </div>

              {/* Speed */}
              <div className="flex items-center gap-2">
                <span className="text-white/60 text-base">מהירות:</span>
                {SPEED_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSpeed(opt.value)}
                    className={`px-3 py-1.5 rounded text-base font-bold transition-colors ${
                      speed === opt.value
                        ? "bg-yellow-400 text-navy"
                        : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                    style={speed === opt.value ? { color: "var(--color-navy)" } : {}}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Scenario */}
              <div className="flex items-center gap-2">
                <span className="text-white/60 text-base">תרחיש:</span>
                <select
                  value={scenario}
                  onChange={(e) => handleScenarioChange(e.target.value as SimulatorScenario)}
                  className="bg-white/10 text-white border border-white/20 rounded px-3 py-1.5 text-base"
                  style={{ direction: "rtl" }}
                >
                  {SCENARIOS.map((s) => (
                    <option key={s.value} value={s.value} style={{ color: "#10162F" }}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Progress */}
              <div className="text-white/50 text-base ltr-inline">
                {visibleCandleCount} / {candles.length}
              </div>
            </div>
          </div>

          {/* Right: Trading Panel */}
          <div className="flex flex-col gap-4">
            {/* Current Price */}
            <div className="card-brutalist p-5 text-center" style={{ background: "var(--color-navy-dark)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div className="text-white/50 text-base mb-1">מחיר נוכחי</div>
              <div className="text-4xl font-bold text-white ltr-inline mb-2">
                {formatCurrency(currentPrice)}
              </div>
              <div className="text-white/40 text-base ltr-inline">
                יתרה זמינה: {formatCurrency(balance)}
              </div>
            </div>

            {/* Buy Section */}
            <div className="card-brutalist p-5" style={{ background: "var(--color-navy-dark)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <h3 className="text-lg font-bold text-white mb-3">קנייה</h3>

              {/* Share presets */}
              <div className="flex gap-2 mb-3">
                {SHARE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => { setSelectedShares(preset); setCustomShares(""); }}
                    className={`flex-1 py-2 rounded text-base font-bold transition-colors ${
                      selectedShares === preset && !customShares
                        ? "bg-green-500 text-white"
                        : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {/* Custom shares */}
              <div className="flex gap-2 mb-3">
                <input
                  type="number"
                  placeholder="כמות מותאמת..."
                  value={customShares}
                  onChange={(e) => setCustomShares(e.target.value)}
                  className="flex-1 bg-white/10 text-white border border-white/20 rounded px-3 py-2 text-base placeholder:text-white/30"
                  min={1}
                  max={maxAffordableShares}
                  style={{ direction: "ltr" }}
                />
              </div>

              {/* Cost preview */}
              {(() => {
                const shares = customShares ? parseInt(customShares, 10) : selectedShares;
                const cost = shares * currentPrice;
                const affordable = cost <= balance;
                return (
                  <div className={`text-base mb-3 ltr-inline ${affordable ? "text-white/60" : "text-red-400"}`}>
                    עלות: {formatCurrency(cost)} {!affordable && "(אין מספיק יתרה)"}
                  </div>
                );
              })()}

              <button
                onClick={handleBuy}
                disabled={!!position || currentPrice === 0 || isFinished}
                className="w-full py-3 rounded-lg text-lg font-bold transition-all disabled:opacity-30"
                style={{
                  backgroundColor: position ? "rgba(76,175,80,0.3)" : "#4CAF50",
                  color: "white",
                }}
              >
                {position ? "בתוך עסקה" : "קנה"}
              </button>
            </div>

            {/* Sell Section */}
            <div className="card-brutalist p-5" style={{ background: "var(--color-navy-dark)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <h3 className="text-lg font-bold text-white mb-3">מכירה</h3>
              {position ? (
                <>
                  <div className="mb-3 space-y-1">
                    <div className="flex justify-between text-base">
                      <span className="text-white/50">כניסה</span>
                      <span className="text-white ltr-inline">{formatCurrency(position.entryPrice)}</span>
                    </div>
                    <div className="flex justify-between text-base">
                      <span className="text-white/50">מניות</span>
                      <span className="text-white">{position.shares}</span>
                    </div>
                    <div className="flex justify-between text-base">
                      <span className="text-white/50">רווח/הפסד</span>
                      <span className={`font-bold ltr-inline ${unrealizedPnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {formatPnl(unrealizedPnl)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base">
                      <span className="text-white/50">שינוי</span>
                      <span className={`font-bold ltr-inline ${unrealizedPnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {position.entryPrice > 0
                          ? `${((currentPrice - position.entryPrice) / position.entryPrice * 100).toFixed(2)}%`
                          : "0%"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={sellPosition}
                    disabled={isFinished}
                    className="w-full py-3 rounded-lg text-lg font-bold transition-all disabled:opacity-30"
                    style={{ backgroundColor: "#F44336", color: "white" }}
                  >
                    מכור הכל
                  </button>
                </>
              ) : (
                <div className="text-white/30 text-base text-center py-4">
                  אין פוזיציה פתוחה
                </div>
              )}
            </div>

            {/* Summary Stats */}
            <div className="card-brutalist p-4" style={{ background: "var(--color-navy-dark)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-white/40 text-sm">עסקאות</div>
                  <div className="text-white text-xl font-bold">{trades.length}</div>
                </div>
                <div>
                  <div className="text-white/40 text-sm">הצלחה</div>
                  <div className="text-white text-xl font-bold">{winRate}%</div>
                </div>
                <div>
                  <div className="text-white/40 text-sm">רווח כולל</div>
                  <div className={`text-xl font-bold ltr-inline ${totalRealizedPnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {formatPnl(totalRealizedPnl)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trade History */}
        {trades.length > 0 && (
          <div className="max-w-7xl mx-auto mt-6">
            <div className="card-brutalist overflow-hidden" style={{ background: "var(--color-navy-dark)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-bold text-white">היסטוריית עסקאות</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-base">
                  <thead>
                    <tr className="border-b border-white/10 text-white/50">
                      <th className="p-3 text-right font-bold">#</th>
                      <th className="p-3 text-right font-bold">כניסה</th>
                      <th className="p-3 text-right font-bold">יציאה</th>
                      <th className="p-3 text-right font-bold">מניות</th>
                      <th className="p-3 text-right font-bold">רווח/הפסד</th>
                      <th className="p-3 text-right font-bold">שינוי</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.map((trade, index) => {
                      const pctChange = trade.entryPrice > 0
                        ? ((trade.exitPrice - trade.entryPrice) / trade.entryPrice * 100).toFixed(2)
                        : "0";
                      return (
                        <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                          <td className="p-3 text-white/60">{index + 1}</td>
                          <td className="p-3 text-white ltr-inline">{formatCurrency(trade.entryPrice)}</td>
                          <td className="p-3 text-white ltr-inline">{formatCurrency(trade.exitPrice)}</td>
                          <td className="p-3 text-white">{trade.shares}</td>
                          <td className={`p-3 font-bold ltr-inline ${trade.pnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                            {formatPnl(trade.pnl)}
                          </td>
                          <td className={`p-3 font-bold ltr-inline ${trade.pnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                            {trade.pnl >= 0 ? "+" : ""}{pctChange}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="section-darkest px-6 py-4 text-center">
        <p className="text-white/40 text-base">
          &copy; {new Date().getFullYear()} &middot; All rights reserved
        </p>
      </footer>
    </div>
  );
}
