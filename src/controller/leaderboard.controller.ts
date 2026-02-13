import { Router, Request, Response, NextFunction } from 'express';
import { LeaderboardService } from '../service/leaderboard.service';

const router = Router();
const leaderboardService = new LeaderboardService();


router.get('/score', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.headers['x-user-id'] as string | undefined;
    const result = await leaderboardService.getScoreLeaderboard(userId);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get('/streak', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.headers['x-user-id'] as string | undefined;
    const result = await leaderboardService.getStreakLeaderboard(userId);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
