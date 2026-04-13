const XP_PER_LEVEL = 100;

export function getLevelForXP(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function getXPForLevel(level: number): number {
  return (level - 1) * XP_PER_LEVEL;
}

export function getXPProgress(xp: number): { current: number; needed: number; percent: number } {
  const level = getLevelForXP(xp);
  const levelStart = getXPForLevel(level);
  const current = xp - levelStart;
  const needed = XP_PER_LEVEL;
  const percent = Math.round((current / needed) * 100);
  return { current, needed, percent };
}

export function calculateStreak(lastActivityDate: string, currentStreak: number): { newStreak: number; isNewDay: boolean } {
  const today = getTodayDateString();
  if (lastActivityDate === today) {
    return { newStreak: currentStreak, isNewDay: false };
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];
  if (lastActivityDate === yesterdayStr) {
    return { newStreak: currentStreak + 1, isNewDay: true };
  }
  return { newStreak: 1, isNewDay: true };
}

export function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}
