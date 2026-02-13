import {
  DIFFICULTY_BASE_SCORE,
  STREAK_MULTIPLIER_INCREMENT,
  MAX_STREAK_MULTIPLIER,
} from '../constants/game.constants';


export class ScoreService {
 
  public calculateScoreDelta(difficulty: number, streak: number, isCorrect: boolean): number {
    if (!isCorrect) return 0;

    const baseScore = DIFFICULTY_BASE_SCORE[difficulty] || difficulty * 10;
    const multiplier = this.getStreakMultiplier(streak);

    return Math.round(baseScore * multiplier * 100) / 100; // 2 decimal precision
  }

  /**
   * Get streak multiplier: min(1 + streak × 0.1, cap)
   */
  public getStreakMultiplier(streak: number): number {
    const multiplier = 1 + streak * STREAK_MULTIPLIER_INCREMENT;
    return Math.min(multiplier, MAX_STREAK_MULTIPLIER);
  }
}
