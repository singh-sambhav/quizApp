import { Request, Response, NextFunction } from 'express';

/**
 * Request logger middleware.
 * Logs method, URL, status code, and response time.
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const userId = (req as any).userId || 'anonymous';
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms) user=${userId}`
    );
  });

  next();
}
