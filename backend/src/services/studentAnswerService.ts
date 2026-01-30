import StudentAnswer, { IStudentAnswer } from '../models/StudentAnswer';

export const createStudentAnswer = async (data: Partial<IStudentAnswer>) => {
  const sa = new StudentAnswer(data);
  return sa.save();
};

export const findByStudentExam = async (studentExamId: string) => {
  return StudentAnswer.find({ studentExamId });
};

export default { createStudentAnswer, findByStudentExam };
