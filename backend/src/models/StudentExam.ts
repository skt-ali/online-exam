import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IStudentExam extends Document {
  studentId: Types.ObjectId;
  examId: Types.ObjectId;
  startTime: Date;
  endTime: Date;
  submittedAt: Date;
  status: 'in_progress' | 'submitted' | 'graded';
  score: number;
  createdAt: Date;
}

const studentExamSchema = new Schema<IStudentExam>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    examId: {
      type: Schema.Types.ObjectId,
      ref: 'Exam',
      required: true,
    },
    startTime: {
      type: Date,
    },
    endTime: {
      type: Date,
    },
    submittedAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['in_progress', 'submitted', 'graded'],
      default: 'in_progress',
    },
    score: {
      type: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IStudentExam>('StudentExam', studentExamSchema);
