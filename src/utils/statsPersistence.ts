export interface UserStats {
  totalReviewed: number;
  correctAnswers: number;
  streak: number;
  bestStreak: number;
  lastSession: number; // timestamp
}

const STATS_KEY = 'lexy_v2_stats';

export const getStats = (): UserStats => {
  const data = localStorage.getItem(STATS_KEY);
  if (!data) {
    return {
      totalReviewed: 0,
      correctAnswers: 0,
      streak: 0,
      bestStreak: 0,
      lastSession: Date.now(),
    };
  }
  return JSON.parse(data);
};

export const saveStats = (isCorrect: boolean) => {
  const stats = getStats();
  stats.totalReviewed += 1;
  if (isCorrect) {
    stats.correctAnswers += 1;
    stats.streak += 1;
    if (stats.streak > stats.bestStreak) {
      stats.bestStreak = stats.streak;
    }
  } else {
    stats.streak = 0;
  }
  stats.lastSession = Date.now();
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const resetStats = () => {
  localStorage.removeItem(STATS_KEY);
};
