import { Router, Request, Response, NextFunction } from 'express';
import { UserDao } from '../dao/user.dao';

const router = Router();
const userDao = new UserDao();

router.post('/register', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username } = req.body;

    if (!username || typeof username !== 'string' || username.trim().length === 0) {
      res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'Username is required',
      });
      return;
    }

    const user = await userDao.findOrCreate(username.trim());
    res.status(201).json({
      userId: user.id,
      username: user.username,
      createdAt: user.createdAt
    });
  } catch (err) {
    next(err);
  }
});

export default router;
