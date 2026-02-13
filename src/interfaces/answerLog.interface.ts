export interface IAnswerLog {
  id: string;
  userId: string;
  questionId: string;
  difficulty: number;
  answer: string;
  correct: boolean;
  scoreDelta: number;
  streakAtAnswer: number;
  answeredAt: Date;
}

export interface IAnswerLogCreate {
  userId: string;
  questionId: string;
  difficulty: number;
  answer: string;
  correct: boolean;
  scoreDelta: number;
  streakAtAnswer: number;
}
