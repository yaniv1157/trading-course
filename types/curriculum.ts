import type { OHLCVCandle, ChartAnnotation, IndicatorConfig, ExpectedMark } from "./chart";
import type { SimulatorScenario } from "@/lib/simulator-data";

export type Difficulty = "easy" | "medium" | "advanced" | "professional";

export type TheoryBlockType =
  | "text"
  | "tip"
  | "warning"
  | "highlight"
  | "list"
  | "term";

export interface TheoryBlock {
  type: TheoryBlockType;
  content: string;
  items?: string[];
  termEnglish?: string;
}

export interface ChartDemo {
  title: string;
  description: string;
  chartData: OHLCVCandle[];
  annotations: ChartAnnotation[];
  indicators?: IndicatorConfig[];
}

export interface ChartExercise {
  id: string;
  instructions: string;
  chartData: OHLCVCandle[];
  indicators?: IndicatorConfig[];
  expectedMarks: ExpectedMark[];
  hints: string[];
  passingScore: number;
}

export interface Lesson {
  id: string;
  stageId: string;
  number: number;
  title: string;
  titleEnglish?: string;
  estimatedMinutes: number;
  difficulty: Difficulty;
  theory: TheoryBlock[];
  chartDemo: ChartDemo;
  exercise: ChartExercise;
  xpReward: number;
  order: number;
  simulatorScenario?: SimulatorScenario;
}

export interface Stage {
  id: string;
  title: string;
  titleEnglish: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
  order: number;
  difficulty: Difficulty;
}
