import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IQuestion extends Document {
  examId: Types.ObjectId;
  questionText: string;
  options: string[];
  correctAnswer: string;
  marks: number;
  createdAt: Date;
  updatedAt: Date;
}

const questionSchema = new Schema<IQuestion>(
  {
    examId: {
      type: Schema.Types.ObjectId,
      ref: 'Exam',
      required: true,
    },
    questionText: {
      type: String,
      required: true,
    },
    options: {
      type: [String],
      required: true,
    },
    correctAnswer: {
      type: String,
      required: true,
    },
    marks: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IQuestion>('Question', questionSchema);
