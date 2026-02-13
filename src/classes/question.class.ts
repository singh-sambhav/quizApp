import { IQuestion, IQuestionCreate } from '../interfaces/question.interface';

export class Question implements IQuestion {
  public id: string;
  public difficulty: number;
  public prompt: string;
  public choices: string[];
  public correctAnswer: string[];
  public tags: string[];
  public createdAt: Date;
  public updatedAt: Date;

  constructor(data: IQuestion) {
    this.id = data.id;
    this.difficulty = data.difficulty;
    this.prompt = data.prompt;
    this.choices = data.choices;
    this.correctAnswer = data.correctAnswer;
    this.tags = data.tags;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  /**
   * Validates that difficulty is within bounds [1, 10]
   */
  public isValidDifficulty(): boolean {
    return this.difficulty >= 1 && this.difficulty <= 10;
  }

  /**
   * Validates that the question has at least 2 choices and all required fields
   */
  public isValid(): boolean {
    return (
      this.isValidDifficulty() &&
      this.prompt.trim().length > 0 &&
      this.choices.length >= 2 &&
      this.correctAnswer.length > 0
    );
  }

  /**
   * Factory: create from a create payload (assigns defaults)
   */
  public static fromCreate(data: IQuestionCreate, id: string): Question {
    const now = new Date();
    return new Question({
      id,
      ...data,
      createdAt: now,
      updatedAt: now,
    });
  }
}
