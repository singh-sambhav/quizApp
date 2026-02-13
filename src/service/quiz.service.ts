import { v4 as uuidv4 } from 'uuid';
import { QuestionDao } from '../dao/question.dao';
import { UserStateDao } from '../dao/userState.dao';
import { UserDao } from '../dao/user.dao';
import { LeaderboardDao } from '../dao/leaderboard.dao';
import { StreakService } from './streak.service';
import { realtimeService } from './realtime.service';
import { INextQuestionResponse } from '../interfaces/api.interface';
import { MIN_DIFFICULTY, MAX_DIFFICULTY } from '../constants/game.constants';


export class QuizService {
  private questionDao = new QuestionDao();
  private userStateDao = new UserStateDao();
  // private userDao = new UserDao();
  private leaderboardDao = new LeaderboardDao();
  private streakService = new StreakService();

  public async getNextQuestion(userId: string): Promise<INextQuestionResponse> {

    let state = await this.userStateDao.findByUserId(userId);
    if (!state) {
      state = await this.userStateDao.create({ userId });
    }


    const effectiveStreak = this.streakService.applyDecayIfNeeded(state);
    if (effectiveStreak !== state.streak) {
      const updated = await this.userStateDao.update(userId, {
        streak: 0,
      });
      if (updated) {
        state = updated;

        const [scoreRank, streakRank] = await Promise.all([
          this.leaderboardDao.getUserScoreRank(userId),
          this.leaderboardDao.getUserStreakRank(userId),
        ]);

        realtimeService.emitUserStateUpdate({
          userId,
          totalScore: state.totalScore,
          currentStreak: 0,
          maxStreak: state.maxStreak,
          currentDifficulty: state.currentDifficulty,
          leaderboardRankScore: scoreRank !== null ? scoreRank + 1 : null,
          leaderboardRankStreak: streakRank !== null ? streakRank + 1 : null,
          timestamp: new Date().toISOString(),
        });
      }
    }

    let difficulty = state.currentDifficulty;
    let questions = await this.questionDao.findByDifficulty(difficulty, state.lastQuestionId ?? undefined);

    if (questions.length === 0) {
      for (let offset = 1; offset <= MAX_DIFFICULTY; offset++) {
        const lower = difficulty - offset;
        const upper = difficulty + offset;

        if (lower >= MIN_DIFFICULTY) {
          questions = await this.questionDao.findByDifficulty(lower, state.lastQuestionId ?? undefined);
          if (questions.length > 0) { difficulty = lower; break; }
        }
        if (upper <= MAX_DIFFICULTY) {
          questions = await this.questionDao.findByDifficulty(upper, state.lastQuestionId ?? undefined);
          if (questions.length > 0) { difficulty = upper; break; }
        }
      }
    }

    if (questions.length === 0) {
      throw new Error('NO_QUESTIONS_AVAILABLE');
    }

    const randomIndex = Math.floor(Math.random() * questions.length);
    const question = questions[randomIndex];

    return {
      questionId: question.id,
      difficulty: question.difficulty,
      prompt: question.prompt,
      choices: question.choices,
      sessionId: uuidv4(),
      currentScore: state.totalScore,
      currentStreak: state.streak,
    };
  }
}
