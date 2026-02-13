import mongoose, { Schema, Document } from 'mongoose';

export interface IQuestionDocument extends Document {
  difficulty: number;
  prompt: string;
  choices: string[];
  correctAnswer: string[];
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const QuestionSchema = new Schema<IQuestionDocument>(
  {
    difficulty: { type: Number, required: true, min: 1, max: 10, index: true },
    prompt: { type: String, required: true },
    choices: { type: [String], required: true },
    correctAnswer: { type: [String], required: true },
    tags: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

QuestionSchema.index({ tags: 1 });

export const QuestionModel = mongoose.model<IQuestionDocument>('Question', QuestionSchema);
