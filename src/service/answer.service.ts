import { QuestionDao } from '../dao/question.dao';
import { UserStateDao } from '../dao/userState.dao';
import { AnswerLogDao } from '../dao/answerLog.dao';
import { LeaderboardDao } from '../dao/leaderboard.dao';
import { AdaptiveService } from './adaptive.service';
import { ScoreService } from './score.service';
import { StreakService } from './streak.service';
import { realtimeService } from './realtime.service';
import { ISubmitAnswerRequest, ISubmitAnswerResponse } from '../interfaces/api.interface';
import { AppError } from '../constants/errors.constants';

/**
 * Answer service — handles the POST /v1/quiz/answer flow.
 *
 * Flow:
 * 1. Idempotency check
 * 2. Fetch user state
 * 3. Fetch question + verify answer
 * 4. Compute streak, score, difficulty
 * 5. Update state in DB
 * 6. Log answer
 * 7. Update leaderboards
 * 8. REAL-TIME: emit user state + leaderboard updates via WebSocket
 * 9. Return result
 */
export class AnswerService {
  private questionDao = new QuestionDao();
  private userStateDao = new UserStateDao();
  private answerLogDao = new AnswerLogDao();
  private leaderboardDao = new LeaderboardDao();
  private adaptiveService = new AdaptiveService();
  private scoreService = new ScoreService();
  private streakService = new StreakService();

  public async submitAnswer(req: ISubmitAnswerRequest): Promise<ISubmitAnswerResponse> {
    const { userId, questionId, answer, answerIdempotencyKey } = req;

    if (answerIdempotencyKey) {
      const existing = await this.answerLogDao.findByIdempotencyKey(answerIdempotencyKey);
      if (existing) {
        const state = await this.userStateDao.findByUserId(userId);
        const scoreRank = await this.leaderboardDao.getUserScoreRank(userId);
        const streakRank = await this.leaderboardDao.getUserStreakRank(userId);
        return {
          correct: existing.correct,
          newDifficulty: state?.currentDifficulty ?? 1,
          newStreak: state?.streak ?? 0,
          scoreDelta: existing.scoreDelta,
          totalScore: state?.totalScore ?? 0,
          leaderboardRankScore: scoreRank !== null ? scoreRank + 1 : null,
          leaderboardRankStreak: streakRank !== null ? streakRank + 1 : null,
        };
      }
    }

    const state = await this.userStateDao.findByUserId(userId);
    if (!state) {
      throw new AppError('User state not found. Call /quiz/next first.', 404, 'USER_NOT_FOUND');
    }


    const question = await this.questionDao.findById(questionId);
    if (!question) {
      throw new AppError('Question not found', 404, 'QUESTION_NOT_FOUND');
    }


    const isCorrect = question.correctAnswer.some(
      (ca) => ca.trim().toLowerCase() === answer.trim().toLowerCase()
    );

    const preDecayStreak = this.streakService.applyDecayIfNeeded(state);
    const { newStreak, newMaxStreak } = this.streakService.updateStreak(
      preDecayStreak, state.maxStreak, isCorrect
    );

    const scoreDelta = this.scoreService.calculateScoreDelta(
      question.difficulty, preDecayStreak, isCorrect
    );
    const newTotalScore = Math.round((state.totalScore + scoreDelta) * 100) / 100;

    const newDifficulty = this.adaptiveService.getNextDifficulty(
      state.currentDifficulty, isCorrect, newStreak
    );

    const updatedState = await this.userStateDao.update(userId, {
      currentDifficulty: newDifficulty,
      streak: newStreak,
      maxStreak: newMaxStreak,
      totalScore: newTotalScore,
      totalCorrect: state.totalCorrect + (isCorrect ? 1 : 0),
      totalAnswered: state.totalAnswered + 1,
      lastQuestionId: questionId,
      lastAnswerAt: new Date(),
    });

    if (!updatedState) {
      throw new AppError('Failed to update user state', 500, 'STATE_UPDATE_FAILED');
    }

    const answerLog = await this.answerLogDao.create({
      userId,
      questionId,
      difficulty: question.difficulty,
      answer,
      correct: isCorrect,
      scoreDelta,
      streakAtAnswer: newStreak,
    }, answerIdempotencyKey);

    if (answerIdempotencyKey) {
      await this.answerLogDao.setIdempotencyKey(answerIdempotencyKey, answerLog);
    }

    await Promise.all([
      this.leaderboardDao.updateScore(userId, newTotalScore),
      this.leaderboardDao.updateStreak(userId, newMaxStreak),
    ]);

    const [scoreRank, streakRank] = await Promise.all([
      this.leaderboardDao.getUserScoreRank(userId),
      this.leaderboardDao.getUserStreakRank(userId),
    ]);

    realtimeService.emitUserStateUpdate({
      userId,
      totalScore: newTotalScore,
      currentStreak: newStreak,
      maxStreak: newMaxStreak,
      currentDifficulty: newDifficulty,
      leaderboardRankScore: scoreRank !== null ? scoreRank + 1 : null,
      leaderboardRankStreak: streakRank !== null ? streakRank + 1 : null,
      timestamp: new Date().toISOString(),
    });

    Promise.all([
      realtimeService.broadcastLeaderboardUpdate('score'),
      realtimeService.broadcastLeaderboardUpdate('streak'),
    ]).catch(err => {
      console.error('[WS] Failed to broadcast leaderboard update:', err);
    });

    return {
      correct: isCorrect,
      newDifficulty,
      newStreak,
      scoreDelta,
      totalScore: newTotalScore,
      leaderboardRankScore: scoreRank !== null ? scoreRank + 1 : null,
      leaderboardRankStreak: streakRank !== null ? streakRank + 1 : null,
    };
  }
}
