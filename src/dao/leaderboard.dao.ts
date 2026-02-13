import { ILeaderboardEntry } from '../interfaces/leaderboard.interface';
import { getRedisClient } from '../config/redis';
import { REDIS_KEYS } from '../constants/game.constants';

/**
 * Leaderboard DAO using Redis Sorted Sets.
 * Handles 100M+ users with O(log N) per operation.
 *
 * Redis keys:
 *   leaderboard:score  — sorted set (member: userId, score: totalScore)
 *   leaderboard:streak — sorted set (member: userId, score: maxStreak)
 */
export class LeaderboardDao {
  /**
   * Update a user's score in the score leaderboard
   */
  public async updateScore(userId: string, totalScore: number): Promise<void> {
    const redis = getRedisClient();
    await redis.zadd(REDIS_KEYS.LEADERBOARD_SCORE, totalScore, userId);
  }

  /**
   * Update a user's max streak in the streak leaderboard
   */
  public async updateStreak(userId: string, maxStreak: number): Promise<void> {
    const redis = getRedisClient();
    await redis.zadd(REDIS_KEYS.LEADERBOARD_STREAK, maxStreak, userId);
  }

  /**
   * Get top N users by score (descending)
   */
  public async getTopByScore(limit: number): Promise<ILeaderboardEntry[]> {
    const redis = getRedisClient();
    const results = await redis.zrevrange(REDIS_KEYS.LEADERBOARD_SCORE, 0, limit - 1, 'WITHSCORES');
    return this.parseZrevrangeResults(results, 0);
  }


  public async getTopByStreak(limit: number): Promise<ILeaderboardEntry[]> {
    const redis = getRedisClient();
    const results = await redis.zrevrange(REDIS_KEYS.LEADERBOARD_STREAK, 0, limit - 1, 'WITHSCORES');
    return this.parseZrevrangeResults(results, 0);
  }


  public async getScoreWindow(startRank: number, endRank: number): Promise<ILeaderboardEntry[]> {
    const redis = getRedisClient();
    const start = Math.max(0, startRank);
    const results = await redis.zrevrange(REDIS_KEYS.LEADERBOARD_SCORE, start, endRank, 'WITHSCORES');
    return this.parseZrevrangeResults(results, start);
  }

  /**
   * Get a window of users around a specific rank (for streak leaderboard)
   */
  public async getStreakWindow(startRank: number, endRank: number): Promise<ILeaderboardEntry[]> {
    const redis = getRedisClient();
    const start = Math.max(0, startRank);
    const results = await redis.zrevrange(REDIS_KEYS.LEADERBOARD_STREAK, start, endRank, 'WITHSCORES');
    return this.parseZrevrangeResults(results, start);
  }

  
  public async getUserScoreRank(userId: string): Promise<number | null> {
    const redis = getRedisClient();
    const rank = await redis.zrevrank(REDIS_KEYS.LEADERBOARD_SCORE, userId);
    return rank;
  }


  public async getUserStreakRank(userId: string): Promise<number | null> {
    const redis = getRedisClient();
    const rank = await redis.zrevrank(REDIS_KEYS.LEADERBOARD_STREAK, userId);
    return rank;
  }

  public async getTotalScoreEntries(): Promise<number> {
    const redis = getRedisClient();
    return redis.zcard(REDIS_KEYS.LEADERBOARD_SCORE);
  }

  /**
   * Get total number of entries in streak leaderboard
   */
  public async getTotalStreakEntries(): Promise<number> {
    const redis = getRedisClient();
    return redis.zcard(REDIS_KEYS.LEADERBOARD_STREAK);
  }

  /**
   * Parse ZREVRANGE WITHSCORES result into LeaderboardEntry array.
   * Redis returns alternating [member, score, member, score, ...]
   */
  private parseZrevrangeResults(results: string[], startRank: number): ILeaderboardEntry[] {
    const entries: ILeaderboardEntry[] = [];
    for (let i = 0; i < results.length; i += 2) {
      entries.push({
        userId: results[i],
        username: '',
        score: parseFloat(results[i + 1]),
        rank: startRank + (i / 2) + 1,
        isCurrentUser: false,
      });
    }
    return entries;
  }
}
