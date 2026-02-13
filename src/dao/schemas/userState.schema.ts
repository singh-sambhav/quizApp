import mongoose, { Schema, Document } from 'mongoose';

export interface IUserStateDocument extends Document {
  userId: mongoose.Types.ObjectId;
  currentDifficulty: number;
  streak: number;
  maxStreak: number;
  totalScore: number;
  totalCorrect: number;
  totalAnswered: number;
  lastQuestionId: string | null;
    lastAnswerAt: Date | null;
    updatedAt: Date;
}

const UserStateSchema = new Schema<IUserStateDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    currentDifficulty: { type: Number, required: true, default: 1, min: 1, max: 10 },
    streak: { type: Number, required: true, default: 0 },
    maxStreak: { type: Number, required: true, default: 0 },
    totalScore: { type: Number, required: true, default: 0 },
    totalCorrect: { type: Number, required: true, default: 0 },
    totalAnswered: { type: Number, required: true, default: 0 },
    lastQuestionId: { type: String, default: null },
    lastAnswerAt: { type: Date, default: null },
  },
  {
    timestamps: { createdAt: false, updatedAt: 'updatedAt' },
  }
);

export const UserStateModel = mongoose.model<IUserStateDocument>('UserState', UserStateSchema);
