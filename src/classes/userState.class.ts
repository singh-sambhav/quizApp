import { IUserState, IUserStateCreate, IAccuracy } from '../interfaces/userState.interface';

const DEFAULT_DIFFICULTY = 1;

export class UserState implements IUserState {
  public userId: string;
  public currentDifficulty: number;
  public streak: number;
  public maxStreak: number;
  public totalScore: number;
  public totalCorrect: number;
  public totalAnswered: number;
  public lastQuestionId: string | null;
  public lastAnswerAt: Date | null;
  public updatedAt: Date;

  constructor(data: IUserState) {
    this.userId = data.userId;
    this.currentDifficulty = data.currentDifficulty;
    this.streak = data.streak;
    this.maxStreak = data.maxStreak;
    this.totalScore = data.totalScore;
    this.totalCorrect = data.totalCorrect;
    this.totalAnswered = data.totalAnswered;
    this.lastQuestionId = data.lastQuestionId;
    this.lastAnswerAt = data.lastAnswerAt;
    this.updatedAt = data.updatedAt;
  }

  /**
   * Returns computed accuracy metrics
   */
  public getAccuracy(): IAccuracy {
    const percentage = this.totalAnswered > 0
      ? Math.round((this.totalCorrect / this.totalAnswered) * 10000) / 100
      : 0;

    return {
      correct: this.totalCorrect,
      total: this.totalAnswered,
      percentage,
    };
  }

  /**
   * Factory: create a fresh state for a new user
   */
  public static createInitial(data: IUserStateCreate): UserState {
    const now = new Date();
    return new UserState({
      userId: data.userId,
      currentDifficulty: data.currentDifficulty ?? DEFAULT_DIFFICULTY,
      streak: 0,
      maxStreak: 0,
      totalScore: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      lastQuestionId: null,
      lastAnswerAt: null,
      updatedAt: now,
    });
  }
}
