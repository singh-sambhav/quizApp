import { Router, Request, Response, NextFunction } from 'express';
import { QuizService } from '../service/quiz.service';
import { AnswerService } from '../service/answer.service';
import { MetricsService } from '../service/metrics.service';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const quizService = new QuizService();
const answerService = new AnswerService();
const metricsService = new MetricsService();


router.get('/next', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    console.log('userId', userId);
    const result = await quizService.getNextQuestion(userId);
    res.json(result);
  } catch (err) {
    next(err);
  }
});


router.post('/answer', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const { sessionId, questionId, answer, answerIdempotencyKey } = req.body;

    if (!questionId || !answer) {
      res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'Missing required fields: questionId, answer',
      });
      return;
    }

    const result = await answerService.submitAnswer({
      userId,
      sessionId,
      questionId,
      answer,
      answerIdempotencyKey: answerIdempotencyKey || '',
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
});


router.get('/metrics', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const result = await metricsService.getUserMetrics(userId);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
