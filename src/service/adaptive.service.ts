import {
  MIN_DIFFICULTY,
  MAX_DIFFICULTY,
  DIFFICULTY_STEP_UP,
  DIFFICULTY_STEP_DOWN,
  HIGH_STREAK_THRESHOLD,
  DIFFICULTY_STEP_UP_HIGH_STREAK,
} from '../constants/game.constants';

/**
 * Adaptive difficulty algorithm.
 *
 * Design:
 * - Correct answer: step up by 1 (or 2 if streak >= threshold)
 * - Wrong answer: step down by 2
 * - Asymmetric to prevent ping-pong oscillation
 * - Clamped to [MIN_DIFFICULTY, MAX_DIFFICULTY]
 */
export class AdaptiveService {
  
  public getNextDifficulty(currentDifficulty: number, isCorrect: boolean, currentStreak: number): number {
    if (isCorrect) {
      const stepUp = currentStreak >= HIGH_STREAK_THRESHOLD
        ? DIFFICULTY_STEP_UP_HIGH_STREAK
        : DIFFICULTY_STEP_UP;
      return Math.min(currentDifficulty + stepUp, MAX_DIFFICULTY);
    } else {
      return Math.max(currentDifficulty - DIFFICULTY_STEP_DOWN, MIN_DIFFICULTY);
    }
  }

  /**
   * Find nearest available difficulty if no questions exist at requested level.
   * Searches outward from target in both directions.
   */
  public findNearestDifficulty(target: number, availableDifficulties: number[]): number | null {
    if (availableDifficulties.length === 0) return null;
    if (availableDifficulties.includes(target)) return target;

    let nearest = availableDifficulties[0];
    let minDist = Math.abs(target - nearest);

    for (const d of availableDifficulties) {
      const dist = Math.abs(target - d);
      if (dist < minDist) {
        minDist = dist;
        nearest = d;
      }
    }
    return nearest;
  }
}
