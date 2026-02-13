/** GET /v1/quiz/next — Response */
export interface INextQuestionResponse {
  questionId: string;
  difficulty: number;
  prompt: string;
  choices: string[];
  sessionId: string;
  currentScore: number;
  currentStreak: number;
}

/** POST /v1/quiz/answer — Request */
export interface ISubmitAnswerRequest {
  userId: string;
  sessionId: string;
  questionId: string;
  answer: string;
  answerIdempotencyKey: string;
}

/** POST /v1/quiz/answer — Response */
export interface ISubmitAnswerResponse {
  correct: boolean;
  newDifficulty: number;
  newStreak: number;
  scoreDelta: number;
  totalScore: number;
  leaderboardRankScore: number | null;
  leaderboardRankStreak: number | null;
}

/** GET /v1/quiz/metrics — Response */
export interface IMetricsResponse {
  currentDifficulty: number;
  streak: number;
  maxStreak: number;
  totalScore: number;
  accuracy: {
    correct: number;
    total: number;
    percentage: number;
  };
  difficultyHistogram: Record<number, number>;
  recentPerformance: {
    windowSize: number;
    correctInWindow: number;
    percentageInWindow: number;
  };
}
