import { UserStateDao } from '../dao/userState.dao';
import { AnswerLogDao } from '../dao/answerLog.dao';
import { IMetricsResponse } from '../interfaces/api.interface';
import { RECENT_PERFORMANCE_WINDOW } from '../constants/game.constants';
import { AppError } from '../constants/errors.constants';


export class MetricsService {
  private userStateDao = new UserStateDao();
  private answerLogDao = new AnswerLogDao();

  public async getUserMetrics(userId: string): Promise<IMetricsResponse> {
    const state = await this.userStateDao.findByUserId(userId);
    if (!state) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const [recentAnswers, difficultyHistogram] = await Promise.all([
      this.answerLogDao.findRecentByUserId(userId, RECENT_PERFORMANCE_WINDOW),
      this.answerLogDao.getDifficultyHistogram(userId),
    ]);

    const accuracy = {
      correct: state.totalCorrect,
      total: state.totalAnswered,
      percentage: state.totalAnswered > 0
        ? Math.round((state.totalCorrect / state.totalAnswered) * 10000) / 100
        : 0,
    };

    const correctInWindow = recentAnswers.filter(a => a.correct).length;
    const recentPerformance = {
      windowSize: recentAnswers.length,
      correctInWindow,
      percentageInWindow: recentAnswers.length > 0
        ? Math.round((correctInWindow / recentAnswers.length) * 10000) / 100
        : 0,
    };

    return {
      currentDifficulty: state.currentDifficulty,
      streak: state.streak,
      maxStreak: state.maxStreak,
      totalScore: state.totalScore,
      accuracy,
      difficultyHistogram,
      recentPerformance,
    };
  }
}
