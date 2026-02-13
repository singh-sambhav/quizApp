import { Router } from 'express';
import quizController from '../controller/quiz.controller';
import leaderboardController from '../controller/leaderboard.controller';
import userController from '../controller/user.controller';

const router = Router();

router.use('/quiz', quizController);
router.use('/leaderboard', leaderboardController);
router.use('/user', userController);

export default router;
