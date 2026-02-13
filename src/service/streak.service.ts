import { STREAK_DECAY_TIMEOUT_MS } from '../constants/game.constants';
import { IUserState } from '../interfaces/userState.interface';

/**
 * Streak management service.
 *
 * Handles:
 * - Incrementing streak on correct answer
 * - Resetting streak on wrong answer
 * - Decay: reset streak after inactivity period
 */
export class StreakService {

  public shouldDecay(lastAnswerAt: Date | null): boolean {
    if (!lastAnswerAt) return false; 
    const elapsed = Date.now() - new Date(lastAnswerAt).getTime();
    return elapsed > STREAK_DECAY_TIMEOUT_MS;
  }

  public updateStreak(
    currentStreak: number,
    maxStreak: number,
    isCorrect: boolean
  ): { newStreak: number; newMaxStreak: number } {
    if (isCorrect) {
      const newStreak = currentStreak + 1;
      const newMaxStreak = Math.max(maxStreak, newStreak);
      return { newStreak, newMaxStreak };
    } else {
      return { newStreak: 0, newMaxStreak: maxStreak };
    }
  }


  public applyDecayIfNeeded(state: IUserState): number {
    if (this.shouldDecay(state.lastAnswerAt)) {
      return 0;
    }
    return state.streak;
  }
}
