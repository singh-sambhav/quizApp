import { IAnswerLog, IAnswerLogCreate } from '../interfaces/answerLog.interface';
import { AnswerLogModel } from './schemas/answerLog.schema';
import { getRedisClient } from '../config/redis';
import { REDIS_KEYS, REDIS_TTL } from '../constants/game.constants';
import mongoose from 'mongoose';

export class AnswerLogDao {
  /**
   * Insert a new answer log entry with idempotency key
   */
  public async create(data: IAnswerLogCreate, idempotencyKey?: string): Promise<IAnswerLog> {
    const doc = await AnswerLogModel.create({
      ...data,
      answeredAt: new Date(),
      idempotencyKey,
    });

    return {
      id: doc._id.toString(),
      userId: doc.userId.toString(),
      questionId: doc.questionId,
      difficulty: doc.difficulty,
      answer: doc.answer,
      correct: doc.correct,
      scoreDelta: doc.scoreDelta,
      streakAtAnswer: doc.streakAtAnswer,
      answeredAt: doc.answeredAt,
    };
  }

  /**
   * Get recent answers for a user (for performance window)
   */
  public async findRecentByUserId(userId: string, limit: number): Promise<IAnswerLog[]> {
    const docs = await AnswerLogModel
      .find({ userId })
      .sort({ answeredAt: -1 })
      .limit(limit)
      .lean();

    return docs.map(doc => ({
      id: doc._id.toString(),
      userId: doc.userId.toString(),
      questionId: doc.questionId,
      difficulty: doc.difficulty,
      answer: doc.answer,
      correct: doc.correct,
      scoreDelta: doc.scoreDelta,
      streakAtAnswer: doc.streakAtAnswer,
      answeredAt: doc.answeredAt,
    }));
  }


  public async findByIdempotencyKey(key: string): Promise<IAnswerLog | null> {
    const redis = getRedisClient();
    const cached = await redis.get(REDIS_KEYS.IDEMPOTENCY(key));
    if (cached) {
      return JSON.parse(cached) as IAnswerLog;
    }

    // Fallback to DB
    const doc = await AnswerLogModel.findOne({ idempotencyKey: key }).lean();
    if (!doc) return null;

    const log: IAnswerLog = {
      id: doc._id.toString(),
      userId: doc.userId.toString(),
      questionId: doc.questionId,
      difficulty: doc.difficulty,
      answer: doc.answer,
      correct: doc.correct,
      scoreDelta: doc.scoreDelta,
      streakAtAnswer: doc.streakAtAnswer,
      answeredAt: doc.answeredAt,
    };

    // Cache it
    await redis.setex(REDIS_KEYS.IDEMPOTENCY(key), REDIS_TTL.IDEMPOTENCY, JSON.stringify(log));

    return log;
  }

  /**
   * Set the idempotency key in Redis after a successful answer
   */
  public async setIdempotencyKey(key: string, answerLog: IAnswerLog): Promise<void> {
    const redis = getRedisClient();
    await redis.setex(REDIS_KEYS.IDEMPOTENCY(key), REDIS_TTL.IDEMPOTENCY, JSON.stringify(answerLog));
  }

  /**
   * Get difficulty histogram for a user (count of answers per difficulty)
   */
  public async getDifficultyHistogram(userId: string): Promise<Record<number, number>> {
    const result = await AnswerLogModel.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    const histogram: Record<number, number> = {};
    for (const r of result) {
      histogram[r._id] = r.count;
    }
    return histogram;
  }
}
