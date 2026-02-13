import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDocument extends Document {
  username: string;
  createdAt: Date;
}

const UserSchema = new Schema<IUserDocument>(
  {
    username: { type: String, required: true, unique: true, index: true },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: false },
  }
);

export const UserModel = mongoose.model<IUserDocument>('User', UserSchema);
