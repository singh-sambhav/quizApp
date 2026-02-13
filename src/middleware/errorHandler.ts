import { Request, Response, NextFunction } from 'express';
import { AppError } from '../constants/errors.constants';

/**
 * Global error handler middleware.
 * Catches AppError for known errors, generic 500 for unknowns.
 */
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.code,
      message: err.message,
    });
    return;
  }

  // Handle known error codes thrown as strings
  if (err.message === 'NO_QUESTIONS_AVAILABLE') {
    res.status(404).json({
      error: 'NO_QUESTIONS_AVAILABLE',
      message: 'No questions available. Please seed the database.',
    });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'INTERNAL_ERROR',
    message: 'An unexpected error occurred',
  });
}
