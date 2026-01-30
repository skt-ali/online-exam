import express from 'express';
import QuestionController from '../controllers/questionController';
import authMiddleware from '../middleware/auth';

const router = express.Router();

router.get('/:examId', authMiddleware, QuestionController.getQuestionsByExam);
router.post('/', authMiddleware, QuestionController.createQuestion);
router.put('/:id', authMiddleware, QuestionController.updateQuestion);
router.delete('/:id', authMiddleware, QuestionController.deleteQuestion);

export default router;
