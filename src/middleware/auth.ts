import { Request, Response, NextFunction } from 'express';

/**
 * Simple auth middleware.
 * Extracts userId from x-user-id header.
 * In production, replace with JWT/session validation.
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const userId = req.headers['x-user-id'] as string;

  if (!userId) {
    res.status(401).json({
      error: 'UNAUTHORIZED',
      message: 'Missing x-user-id header',
    });
    return;
  }

  // Attach to request for downstream use
  (req as any).userId = userId;
  next();
}
