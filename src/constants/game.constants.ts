/** Difficulty bounds */
export const MIN_DIFFICULTY = 1;
export const MAX_DIFFICULTY = 10;

/** Difficulty adjustment: asymmetric to prevent ping-pong */
export const DIFFICULTY_STEP_UP = 1;
export const DIFFICULTY_STEP_DOWN = 2;

/** If streak >= this threshold, difficulty steps up by 2 instead of 1 */
export const HIGH_STREAK_THRESHOLD = 3;
export const DIFFICULTY_STEP_UP_HIGH_STREAK = 2;

/** Streak multiplier: min(1 + streak * STREAK_MULTIPLIER_INCREMENT, MAX_STREAK_MULTIPLIER) */
export const STREAK_MULTIPLIER_INCREMENT = 0.1;
export const MAX_STREAK_MULTIPLIER = 5.0;


export const STREAK_DECAY_TIMEOUT_MS = 30 * 60 * 1000;

/** Base score weights per difficulty level (difficulty 1 = 10 pts, difficulty 10 = 100 pts) */
export const DIFFICULTY_BASE_SCORE: Record<number, number> = {
  1: 10,
  2: 20,
  3: 30,
  4: 40,
  5: 50,
  6: 60,
  7: 70,
  8: 80,
  9: 90,
  10: 100,
};

/** Leaderboard */
export const LEADERBOARD_TOP_N = 10;
export const LEADERBOARD_WINDOW_SIZE = 3;


export const REDIS_KEYS = {
  USER_STATE: (userId: string) => `user_state:${userId}`,
  QUESTION_POOL: (difficulty: number) => `questions:difficulty:${difficulty}`,
  IDEMPOTENCY: (key: string) => `idempotency:${key}`,
  LEADERBOARD_SCORE: 'leaderboard:score',
  LEADERBOARD_STREAK: 'leaderboard:streak',
} as const;


export const REDIS_TTL = {
  USER_STATE: 300,          // 5 minutes
  QUESTION_POOL: 3600,      // 1 hour
  IDEMPOTENCY: 86400,       // 24 hours
} as const;


export const RECENT_PERFORMANCE_WINDOW = 20;
