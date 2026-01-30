import Question, { IQuestion } from '../models/Question';

export const findByExamId = async (examId: string) => {
  return Question.find({ examId }).populate('examId', 'title');
};

export const findById = async (id: string) => {
  return Question.findById(id);
};

export const createQuestion = async (data: Partial<IQuestion>) => {
  const q = new Question(data);
  return q.save();
};

export const updateQuestion = async (id: string, data: Partial<IQuestion>) => {
  return Question.findByIdAndUpdate(id, data, { new: true });
};

export const deleteQuestion = async (id: string) => {
  return Question.findByIdAndDelete(id);
};

export default { findByExamId, findById, createQuestion, updateQuestion, deleteQuestion };
