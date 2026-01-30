import examService from '../services/examService';
import { Request, Response } from 'express';

interface CreateExamRequest {
  title: string;
  description: string;
  duration: number;
  totalQuestions: number;
  passingScore: number;
}

interface UpdateExamRequest extends CreateExamRequest {}

class ExamController {
  static async getAllExams(req: Request, res: Response): Promise<void> {
    try {
      const exams = await examService.findAll();
      res.json(exams);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getExamById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const exam = await examService.findById(id);

      if (!exam) {
        res.status(404).json({ message: 'Exam not found' });
        return;
      }

      res.json(exam);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async createExam(req: Request, res: Response): Promise<void> {
    try {
      const { title, description, duration, totalQuestions, passingScore } = req.body as CreateExamRequest;
      const userId = (req.user as any)?.userId;

      const newExam = await examService.createExam({
        title,
        description,
        duration,
        totalQuestions,
        passingScore,
        createdBy: userId,
      });

      res.status(201).json({ message: 'Exam created successfully', exam: newExam });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async updateExam(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { title, description, duration, totalQuestions, passingScore } = req.body as UpdateExamRequest;

      const updatedExam = await examService.updateExam(id, {
        title,
        description,
        duration,
        totalQuestions,
        passingScore,
      });

      if (!updatedExam) {
        res.status(404).json({ message: 'Exam not found' });
        return;
      }

      res.json({ message: 'Exam updated successfully', exam: updatedExam });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async deleteExam(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deletedExam = await examService.deleteExam(id);

      if (!deletedExam) {
        res.status(404).json({ message: 'Exam not found' });
        return;
      }

      res.json({ message: 'Exam deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default ExamController;
