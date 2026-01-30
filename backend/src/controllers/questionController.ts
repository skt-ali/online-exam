import questionService from '../services/questionService';
import { Request, Response } from 'express';
import { Types } from 'mongoose';

interface CreateQuestionRequest {
  examId: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  marks: number;
}

class QuestionController {
  static async getQuestionsByExam(req: Request, res: Response): Promise<void> {
    try {
      const { examId } = req.params;
      const questions = await questionService.findByExamId(examId);
      res.json(questions);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async createQuestion(req: Request, res: Response): Promise<void> {
    try {
      const { examId, questionText, options, correctAnswer, marks } = req.body as CreateQuestionRequest;

      const newQuestion = await questionService.createQuestion({
        examId: new Types.ObjectId(examId),
        questionText,
        options,
        correctAnswer,
        marks: marks || 1,
      });

      res.status(201).json({ message: 'Question created successfully', question: newQuestion });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async updateQuestion(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { questionText, options, correctAnswer, marks } = req.body;

      const updatedQuestion = await questionService.updateQuestion(id, {
        questionText,
        options,
        correctAnswer,
        marks,
      });

      if (!updatedQuestion) {
        res.status(404).json({ message: 'Question not found' });
        return;
      }

      res.json({ message: 'Question updated successfully', question: updatedQuestion });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async deleteQuestion(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deletedQuestion = await questionService.deleteQuestion(id);

      if (!deletedQuestion) {
        res.status(404).json({ message: 'Question not found' });
        return;
      }

      res.json({ message: 'Question deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default QuestionController;
