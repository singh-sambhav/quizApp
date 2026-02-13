import { IUserState, IUserStateCreate } from '../interfaces/userState.interface';
import { UserStateModel } from './schemas/userState.schema';
import { getRedisClient } from '../config/redis';
import { REDIS_KEYS, REDIS_TTL } from '../constants/game.constants';

export class UserStateDao {

  public async findByUserId(userId: string): Promise<IUserState | null> {
    const redis = getRedisClient();
    const cacheKey = REDIS_KEYS.USER_STATE(userId);

    const cached = await redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached) as IUserState;
    }

    const doc = await UserStateModel.findOne({ userId }).lean();
    if (!doc) return null;

    const state: IUserState = {
      userId: doc.userId.toString(),
      currentDifficulty: doc.currentDifficulty,
      streak: doc.streak,
      maxStreak: doc.maxStreak,
      totalScore: doc.totalScore,
      totalCorrect: doc.totalCorrect,
      totalAnswered: doc.totalAnswered,
      lastQuestionId: doc.lastQuestionId,
      lastAnswerAt: doc.lastAnswerAt,
      updatedAt: doc.updatedAt as Date,
    };

    await redis.setex(cacheKey, REDIS_TTL.USER_STATE, JSON.stringify(state));

    return state;
  }

  public async create(data: IUserStateCreate): Promise<IUserState> {
    const doc = await UserStateModel.create({
      userId: data.userId,
      currentDifficulty: data.currentDifficulty ?? 1,
      streak: 0,
      maxStreak: 0,
      totalScore: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      lastQuestionId: null,
      lastAnswerAt: null,
    });

    const state: IUserState = {
      userId: doc.userId.toString(),
      currentDifficulty: doc.currentDifficulty,
      streak: doc.streak,
      maxStreak: doc.maxStreak,
      totalScore: doc.totalScore,
      totalCorrect: doc.totalCorrect,
      totalAnswered: doc.totalAnswered,
      lastQuestionId: doc.lastQuestionId,
      lastAnswerAt: doc.lastAnswerAt,
      updatedAt: doc.updatedAt as Date,
    };

    const redis = getRedisClient();
    await redis.setex(REDIS_KEYS.USER_STATE(data.userId), REDIS_TTL.USER_STATE, JSON.stringify(state));

    return state;
  }

  /**
   * Update user state by userId
   */
  public async update(
    userId: string,
    updates: Partial<IUserState>
  ): Promise<IUserState | null> {
    const doc = await UserStateModel.findOneAndUpdate(
      { userId },
      {
        $set: {
          ...updates,
          updatedAt: new Date(),
        },
      },
      { new: true }
    ).lean();

    if (!doc) return null;

    const state: IUserState = {
      userId: doc.userId.toString(),
      currentDifficulty: doc.currentDifficulty,
      streak: doc.streak,
      maxStreak: doc.maxStreak,
      totalScore: doc.totalScore,
      totalCorrect: doc.totalCorrect,
      totalAnswered: doc.totalAnswered,
      lastQuestionId: doc.lastQuestionId,
      lastAnswerAt: doc.lastAnswerAt,
      updatedAt: doc.updatedAt as Date,
    };

    // Write-through cache update
    const redis = getRedisClient();
    await redis.setex(REDIS_KEYS.USER_STATE(userId), REDIS_TTL.USER_STATE, JSON.stringify(state));

    return state;
  }
}
