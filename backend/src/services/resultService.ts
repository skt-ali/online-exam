import Result, { IResult } from '../models/Result';

export const createResult = async (data: Partial<IResult>) => {
  const r = new Result(data);
  return r.save();
};

export const findByStudentExam = async (studentExamId: string) => {
  return Result.findOne({ studentExamId });
};

export default { createResult, findByStudentExam };
