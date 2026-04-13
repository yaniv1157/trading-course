import type { UserMark, ExpectedMark } from "@/types/chart";

export interface MarkFeedback {
  expectedType: string;
  matched: boolean;
  priceAccuracy: number;
  indexAccuracy: number;
  feedback: string;
}

export interface ExerciseScore {
  score: number;
  maxScore: number;
  normalized: number;
  markFeedback: MarkFeedback[];
  summary: string;
}

export function validateExercise(userMarks: UserMark[], expectedMarks: ExpectedMark[]): ExerciseScore {
  const markFeedback: MarkFeedback[] = [];
  let totalPoints = 0;
  const maxPoints = expectedMarks.length * 10;

  for (const expected of expectedMarks) {
    const matchingMarks = userMarks.filter((m) => m.type === expected.type);
    if (matchingMarks.length === 0) {
      markFeedback.push({
        expectedType: expected.type,
        matched: false,
        priceAccuracy: 0,
        indexAccuracy: 0,
        feedback: `חסר סימון ${getTypeLabel(expected.type)}`,
      });
      continue;
    }

    let bestScore = 0;
    let bestFeedback: MarkFeedback | null = null;

    for (const mark of matchingMarks) {
      const indexDiff = Math.abs(mark.candleIndex - expected.candleIndex);
      const priceDiff = Math.abs(mark.priceLevel - expected.priceLevel);
      const pricePercent = (priceDiff / expected.priceLevel) * 100;

      const indexScore = indexDiff <= expected.indexTolerance ? 1 : Math.max(0, 1 - (indexDiff - expected.indexTolerance) / 5);
      const priceScore = pricePercent <= expected.tolerance ? 1 : Math.max(0, 1 - (pricePercent - expected.tolerance) / 3);

      const typeScore = 4;
      const pricePoints = priceScore * 3;
      const indexPoints = indexScore * 3;
      const total = typeScore + pricePoints + indexPoints;

      if (total > bestScore) {
        bestScore = total;
        bestFeedback = {
          expectedType: expected.type,
          matched: true,
          priceAccuracy: Math.round(priceScore * 100),
          indexAccuracy: Math.round(indexScore * 100),
          feedback:
            total >= 8
              ? `${getTypeLabel(expected.type)} — מצוין!`
              : total >= 5
              ? `${getTypeLabel(expected.type)} — קרוב, אבל אפשר לדייק יותר`
              : `${getTypeLabel(expected.type)} — צריך שיפור`,
        };
      }
    }

    totalPoints += bestScore;
    if (bestFeedback) markFeedback.push(bestFeedback);
  }

  const normalized = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 10) : 0;
  const score = Math.min(10, Math.max(1, normalized));

  let summary: string;
  if (score >= 9) summary = "מעולה! זיהית את כל הנקודות בדיוק";
  else if (score >= 7) summary = "טוב מאוד! רוב הסימונים מדויקים";
  else if (score >= 5) summary = "לא רע, אבל יש מקום לשיפור";
  else summary = "צריך לתרגל עוד — נסה שוב!";

  return { score, maxScore: 10, normalized: score, markFeedback, summary };
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    entry: "נקודת כניסה (Entry)",
    exit: "נקודת יציאה (Exit)",
    "stop-loss": "Stop Loss",
    "take-profit": "Take Profit",
  };
  return labels[type] ?? type;
}
