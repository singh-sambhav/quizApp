import { IQuestion, IQuestionCreate } from '../interfaces/question.interface';
import { QuestionModel } from './schemas/question.schema';
import { getRedisClient } from '../config/redis';
import { REDIS_KEYS, REDIS_TTL } from '../constants/game.constants';

export class QuestionDao {

  public async findByDifficulty(difficulty: number, excludeId?: string): Promise<IQuestion[]> {
    const redis = getRedisClient();
    const cacheKey = REDIS_KEYS.QUESTION_POOL(difficulty);

    const cached = await redis.get(cacheKey);
    if (cached) {
      const questions: IQuestion[] = JSON.parse(cached);
      return excludeId ? questions.filter(q => q.id !== excludeId) : questions;
    }

    const docs = await QuestionModel.find({ difficulty }).lean();
    const questions: IQuestion[] = docs.map(doc => ({
      id: doc._id.toString(),
      difficulty: doc.difficulty,
      prompt: doc.prompt,
      choices: doc.choices,
      correctAnswer: doc.correctAnswer,
      tags: doc.tags,
      createdAt: doc.createdAt as Date,
      updatedAt: doc.updatedAt as Date,
    }));

    if (questions.length > 0) {
      await redis.setex(cacheKey, REDIS_TTL.QUESTION_POOL, JSON.stringify(questions));
    }

    return excludeId ? questions.filter(q => q.id !== excludeId) : questions;
  }

  public async findById(id: string): Promise<IQuestion | null> {
    const doc = await QuestionModel.findById(id).lean();
    if (!doc) return null;

    return {
      id: doc._id.toString(),
      difficulty: doc.difficulty,
      prompt: doc.prompt,
      choices: doc.choices,
      correctAnswer: doc.correctAnswer,
      tags: doc.tags,
      createdAt: doc.createdAt as Date,
      updatedAt: doc.updatedAt as Date,
    };
  }

  public async create(data: IQuestionCreate): Promise<IQuestion> {
    const doc = await QuestionModel.create(data);
    return doc.toJSON() as unknown as IQuestion;
  }


  public async bulkCreate(data: IQuestionCreate[]): Promise<number> {
    const result = await QuestionModel.insertMany(data);
    // Invalidate all difficulty caches
    const redis = getRedisClient();
    for (let d = 1; d <= 10; d++) {
      await redis.del(REDIS_KEYS.QUESTION_POOL(d));
    }
    return result.length;
  }


  public async countByDifficulty(): Promise<Record<number, number>> {
    const result = await QuestionModel.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    const counts: Record<number, number> = {};
    for (const r of result) {
      counts[r._id] = r.count;
    }
    return counts;
  }

  public async deleteAll(): Promise<void> {
    await QuestionModel.deleteMany({});
    const redis = getRedisClient();
    for (let d = 1; d <= 10; d++) {
      await redis.del(REDIS_KEYS.QUESTION_POOL(d));
    }
  }
}
