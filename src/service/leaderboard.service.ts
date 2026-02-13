import { LeaderboardDao } from '../dao/leaderboard.dao';
import { UserDao } from '../dao/user.dao';
import { ILeaderboardView, ILeaderboardEntry } from '../interfaces/leaderboard.interface';
import { LEADERBOARD_TOP_N, LEADERBOARD_WINDOW_SIZE } from '../constants/game.constants';

/**
 * Leaderboard service — handles windowed leaderboard view.
 *
 * Pattern: Top N + Window around current user
 * - If user is in top N → just highlight them
 * - If user's window overlaps top N → merge into continuous list
 * - If gap exists → show "..." between sections
 *
 * Designed for 100M+ users using Redis Sorted Sets (O(log N) per op).
 */
export class LeaderboardService {
  private leaderboardDao = new LeaderboardDao();
  private userDao = new UserDao();

  /**
   * Get score leaderboard with windowed view
   */
  public async getScoreLeaderboard(userId?: string): Promise<ILeaderboardView> {
    return this.getLeaderboardView('score', userId);
  }

  /**
   * Get streak leaderboard with windowed view
   */
  public async getStreakLeaderboard(userId?: string): Promise<ILeaderboardView> {
    return this.getLeaderboardView('streak', userId);
  }

  private async getLeaderboardView(
    type: 'score' | 'streak',
    userId?: string
  ): Promise<ILeaderboardView> {
    const topN = type === 'score'
      ? await this.leaderboardDao.getTopByScore(LEADERBOARD_TOP_N)
      : await this.leaderboardDao.getTopByStreak(LEADERBOARD_TOP_N);

    const totalEntries = type === 'score'
      ? await this.leaderboardDao.getTotalScoreEntries()
      : await this.leaderboardDao.getTotalStreakEntries();

    // Enrich with usernames
    await this.enrichWithUsernames(topN);

    // If no userId, return just topN
    if (!userId) {
      return {
        topN,
        userWindow: null,
        hasGapBetween: false,
        currentUserRank: null,
        totalEntries,
      };
    }

    // Get user's rank
    const userRank = type === 'score'
      ? await this.leaderboardDao.getUserScoreRank(userId)
      : await this.leaderboardDao.getUserStreakRank(userId);

    if (userRank === null) {
      // User not ranked yet
      return {
        topN,
        userWindow: null,
        hasGapBetween: false,
        currentUserRank: null,
        totalEntries,
      };
    }

    const displayRank = userRank + 1; // 1-indexed

    // Mark current user in topN if they're there
    for (const entry of topN) {
      if (entry.userId === userId) {
        entry.isCurrentUser = true;
      }
    }

    // Case 1: User is already in top N
    if (userRank < LEADERBOARD_TOP_N) {
      return {
        topN,
        userWindow: null,
        hasGapBetween: false,
        currentUserRank: displayRank,
        totalEntries,
      };
    }

    // Case 2 & 3: Get window around user
    const windowStart = userRank - LEADERBOARD_WINDOW_SIZE;
    const windowEnd = userRank + LEADERBOARD_WINDOW_SIZE;

    const userWindow = type === 'score'
      ? await this.leaderboardDao.getScoreWindow(windowStart, windowEnd)
      : await this.leaderboardDao.getStreakWindow(windowStart, windowEnd);

    // Mark current user in window
    for (const entry of userWindow) {
      if (entry.userId === userId) {
        entry.isCurrentUser = true;
      }
    }

    // Enrich window with usernames
    await this.enrichWithUsernames(userWindow);

    // Case 2: Window overlaps with topN — merge
    const hasGapBetween = windowStart > LEADERBOARD_TOP_N;

    if (!hasGapBetween) {
      // Merge topN and window, dedup by rank
      const merged = this.mergeAndDedup(topN, userWindow);
      return {
        topN: merged,
        userWindow: null,
        hasGapBetween: false,
        currentUserRank: displayRank,
        totalEntries,
      };
    }

    return {
      topN,
      userWindow,
      hasGapBetween: true,
      currentUserRank: displayRank,
      totalEntries,
    };
  }

  /**
   * Enrich leaderboard entries with usernames from DB
   */
  private async enrichWithUsernames(entries: ILeaderboardEntry[]): Promise<void> {
    if (entries.length === 0) return;
    const userIds = entries.map(e => e.userId);
    const usernameMap = await this.userDao.getUsernamesByIds(userIds);
    for (const entry of entries) {
      entry.username = usernameMap[entry.userId] || `user_${entry.userId.slice(-6)}`;
    }
  }

  /**
   * Merge two entry lists and deduplicate by rank
   */
  private mergeAndDedup(a: ILeaderboardEntry[], b: ILeaderboardEntry[]): ILeaderboardEntry[] {
    const map = new Map<number, ILeaderboardEntry>();
    for (const entry of a) map.set(entry.rank, entry);
    for (const entry of b) map.set(entry.rank, entry);
    return Array.from(map.values()).sort((x, y) => x.rank - y.rank);
  }
}
