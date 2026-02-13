import mongoose, { Schema, Document } from 'mongoose';

export interface IAnswerLogDocument extends Document {
  userId: mongoose.Types.ObjectId;
  questionId: string;
  difficulty: number;
  answer: string;
  correct: boolean;
  scoreDelta: number;
  streakAtAnswer: number;
  answeredAt: Date;
  idempotencyKey?: string;
}

const AnswerLogSchema = new Schema<IAnswerLogDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    questionId: { type: String, required: true },
    difficulty: { type: Number, required: true },
    answer: { type: String, required: true },
    correct: { type: Boolean, required: true },
    scoreDelta: { type: Number, required: true },
    streakAtAnswer: { type: Number, required: true },
    answeredAt: { type: Date, required: true, default: Date.now },
    idempotencyKey: { type: String, sparse: true, unique: true },
  }
);

// Compound index for querying user's recent answers
AnswerLogSchema.index({ userId: 1, answeredAt: -1 });

export const AnswerLogModel = mongoose.model<IAnswerLogDocument>('AnswerLog', AnswerLogSchema);
