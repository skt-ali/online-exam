import StudentExam, { IStudentExam } from '../models/StudentExam';

export const createStudentExam = async (data: Partial<IStudentExam>) => {
  const se = new StudentExam(data);
  return se.save();
};

export const findById = async (id: string) => {
  return StudentExam.findById(id).populate('studentId examId');
};

export const updateStudentExam = async (id: string, data: Partial<IStudentExam>) => {
  return StudentExam.findByIdAndUpdate(id, data, { new: true });
};

export default { createStudentExam, findById, updateStudentExam };
