import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IResult extends Document {
  studentExamId: Types.ObjectId;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  percentage: number;
  status: 'pass' | 'fail';
  createdAt: Date;
}

const resultSchema = new Schema<IResult>(
  {
    studentExamId: {
      type: Schema.Types.ObjectId,
      ref: 'StudentExam',
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    correctAnswers: {
      type: Number,
      required: true,
    },
    score: {
      type: Number,
      required: true,
    },
    percentage: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pass', 'fail'],
    },
  },
  { timestamps: true }
);

export default mongoose.model<IResult>('Result', resultSchema);
