import { IAnswerLog, IAnswerLogCreate } from '../interfaces/answerLog.interface';

export class AnswerLog implements IAnswerLog {
  public id: string;
  public userId: string;
  public questionId: string;
  public difficulty: number;
  public answer: string;
  public correct: boolean;
  public scoreDelta: number;
  public streakAtAnswer: number;
  public answeredAt: Date;

  constructor(data: IAnswerLog) {
    this.id = data.id;
    this.userId = data.userId;
    this.questionId = data.questionId;
    this.difficulty = data.difficulty;
    this.answer = data.answer;
    this.correct = data.correct;
    this.scoreDelta = data.scoreDelta;
    this.streakAtAnswer = data.streakAtAnswer;
    this.answeredAt = data.answeredAt;
  }

  /**
   * Factory: create from a create payload
   */
  public static fromCreate(data: IAnswerLogCreate, id: string): AnswerLog {
    return new AnswerLog({
      id,
      ...data,
      answeredAt: new Date(),
    });
  }
}
