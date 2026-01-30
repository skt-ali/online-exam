import Exam, { IExam } from '../models/Exam';

export const findAll = async () => {
  return Exam.find().populate('createdBy', 'name email');
};

export const findById = async (id: string) => {
  return Exam.findById(id).populate('createdBy', 'name email');
};

export const createExam = async (data: Partial<IExam>) => {
  const exam = new Exam(data);
  return exam.save();
};

export const updateExam = async (id: string, data: Partial<IExam>) => {
  return Exam.findByIdAndUpdate(id, data, { new: true });
};

export const deleteExam = async (id: string) => {
  return Exam.findByIdAndDelete(id);
};

export default { findAll, findById, createExam, updateExam, deleteExam };
