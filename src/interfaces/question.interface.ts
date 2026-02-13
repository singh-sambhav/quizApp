export interface IQuestion {
  id: string;
  difficulty: number; // 1-10
  prompt: string;
  choices: string[];
  correctAnswer: string[];
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IQuestionCreate {
  difficulty: number;
  prompt: string;
  choices: string[];
  correctAnswer: string[];
  tags: string[];
}
