import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IStudentAnswer extends Document {
  studentExamId: Types.ObjectId;
  questionId: Types.ObjectId;
  answer: string;
  isCorrect: boolean;
  createdAt: Date;
}

const studentAnswerSchema = new Schema<IStudentAnswer>(
  {
    studentExamId: {
      type: Schema.Types.ObjectId,
      ref: 'StudentExam',
      required: true,
    },
    questionId: {
      type: Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    answer: {
      type: String,
    },
    isCorrect: {
      type: Boolean,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IStudentAnswer>('StudentAnswer', studentAnswerSchema);
