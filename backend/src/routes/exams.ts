import express from 'express';
import ExamController from '../controllers/examController';
import authMiddleware from '../middleware/auth';

const router = express.Router();

router.get('/', authMiddleware, ExamController.getAllExams);
router.get('/:id', authMiddleware, ExamController.getExamById);
router.post('/', authMiddleware, ExamController.createExam);
router.put('/:id', authMiddleware, ExamController.updateExam);
router.delete('/:id', authMiddleware, ExamController.deleteExam);

export default router;
