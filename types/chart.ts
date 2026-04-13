export interface OHLCVCandle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type AnnotationType =
  | "support-line"
  | "resistance-line"
  | "trend-line"
  | "entry-marker"
  | "exit-marker"
  | "stop-loss"
  | "take-profit"
  | "arrow-up"
  | "arrow-down"
  | "label"
  | "range-highlight";

export interface ChartAnnotation {
  type: AnnotationType;
  fromIndex?: number;
  toIndex?: number;
  priceLevel?: number;
  fromPrice?: number;
  toPrice?: number;
  label?: string;
  color?: string;
}

export interface IndicatorConfig {
  type: "sma" | "ema" | "vwap" | "rsi" | "macd" | "bollinger";
  period?: number;
  color: string;
  label?: string;
}

export type MarkType = "entry" | "exit" | "stop-loss" | "take-profit";

export interface UserMark {
  type: MarkType;
  candleIndex: number;
  priceLevel: number;
}

export interface ExpectedMark {
  type: MarkType;
  candleIndex: number;
  priceLevel: number;
  tolerance: number;
  indexTolerance: number;
}

export interface ChartDimensions {
  width: number;
  height: number;
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
  volumeHeight: number;
}

export interface PriceRange {
  min: number;
  max: number;
}
