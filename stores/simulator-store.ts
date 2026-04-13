"use client";

import { create } from "zustand";
import type { OHLCVCandle } from "@/types/chart";
import { generateSimulatorCandles, type SimulatorScenario } from "@/lib/simulator-data";

export interface TradeRecord {
  entryPrice: number;
  exitPrice: number;
  shares: number;
  pnl: number;
  entryIndex: number;
  exitIndex: number;
}

interface Position {
  type: "long";
  entryPrice: number;
  shares: number;
  entryIndex: number;
}

interface SimulatorState {
  balance: number;
  initialBalance: number;
  position: Position | null;
  candles: OHLCVCandle[];
  visibleCandleCount: number;
  trades: TradeRecord[];
  isPlaying: boolean;
  speed: number;
  scenario: SimulatorScenario;
  isFinished: boolean;

  startSimulation: (scenario: SimulatorScenario) => void;
  advanceCandle: () => void;
  buyShares: (shares: number) => void;
  sellPosition: () => void;
  togglePlay: () => void;
  setSpeed: (ms: number) => void;
  resetSimulator: () => void;
}

const INITIAL_BALANCE = 10000;

export const useSimulatorStore = create<SimulatorState>((set, get) => ({
  balance: INITIAL_BALANCE,
  initialBalance: INITIAL_BALANCE,
  position: null,
  candles: [],
  visibleCandleCount: 0,
  trades: [],
  isPlaying: false,
  speed: 1000,
  scenario: "trending-up",
  isFinished: false,

  startSimulation: (scenario) => {
    const candles = generateSimulatorCandles(scenario, 100);
    set({
      candles,
      visibleCandleCount: 10,
      balance: INITIAL_BALANCE,
      initialBalance: INITIAL_BALANCE,
      position: null,
      trades: [],
      isPlaying: false,
      speed: get().speed,
      scenario,
      isFinished: false,
    });
  },

  advanceCandle: () => {
    const { visibleCandleCount, candles, isFinished } = get();
    if (isFinished) return;
    if (visibleCandleCount >= candles.length) {
      // Auto-sell if position open
      const { position, balance, trades } = get();
      if (position) {
        const exitPrice = candles[candles.length - 1].close;
        const pnl = (exitPrice - position.entryPrice) * position.shares;
        set({
          position: null,
          balance: balance + (position.entryPrice * position.shares) + pnl,
          trades: [...trades, {
            entryPrice: position.entryPrice,
            exitPrice,
            shares: position.shares,
            pnl: Number(pnl.toFixed(2)),
            entryIndex: position.entryIndex,
            exitIndex: candles.length - 1,
          }],
          isPlaying: false,
          isFinished: true,
        });
      } else {
        set({ isPlaying: false, isFinished: true });
      }
      return;
    }
    set({ visibleCandleCount: visibleCandleCount + 1 });
  },

  buyShares: (shares) => {
    const { balance, position, candles, visibleCandleCount } = get();
    if (position) return; // Already in a position
    if (visibleCandleCount === 0) return;

    const currentPrice = candles[visibleCandleCount - 1].close;
    const cost = currentPrice * shares;
    if (cost > balance) return; // Not enough balance

    set({
      position: {
        type: "long",
        entryPrice: currentPrice,
        shares,
        entryIndex: visibleCandleCount - 1,
      },
      balance: balance - cost,
    });
  },

  sellPosition: () => {
    const { position, candles, visibleCandleCount, balance, trades } = get();
    if (!position) return;

    const exitPrice = candles[visibleCandleCount - 1].close;
    const pnl = (exitPrice - position.entryPrice) * position.shares;

    set({
      position: null,
      balance: balance + (position.entryPrice * position.shares) + pnl,
      trades: [...trades, {
        entryPrice: position.entryPrice,
        exitPrice,
        shares: position.shares,
        pnl: Number(pnl.toFixed(2)),
        entryIndex: position.entryIndex,
        exitIndex: visibleCandleCount - 1,
      }],
    });
  },

  togglePlay: () => {
    const { isPlaying, isFinished } = get();
    if (isFinished) return;
    set({ isPlaying: !isPlaying });
  },

  setSpeed: (ms) => {
    set({ speed: ms });
  },

  resetSimulator: () => {
    set({
      balance: INITIAL_BALANCE,
      initialBalance: INITIAL_BALANCE,
      position: null,
      candles: [],
      visibleCandleCount: 0,
      trades: [],
      isPlaying: false,
      isFinished: false,
    });
  },
}));
