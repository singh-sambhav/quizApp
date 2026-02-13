export interface IUserState {
  userId: string;
  currentDifficulty: number; // 1-10
  streak: number;
  maxStreak: number;
  totalScore: number;
  totalCorrect: number;
  totalAnswered: number;
  lastQuestionId: string | null;
  lastAnswerAt: Date | null;
  updatedAt: Date;
}

export interface IUserStateCreate {
  userId: string;
  currentDifficulty?: number;
}

export interface IAccuracy {
  correct: number;
  total: number;
  percentage: number;
}
