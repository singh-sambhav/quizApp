export class AppError extends Error {
  public statusCode: number;
  public code: string;

  constructor(message: string, statusCode: number, code: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.name = 'AppError';
  }
}

export const Errors = {
  USER_NOT_FOUND: new AppError('User not found', 404, 'USER_NOT_FOUND'),
  QUESTION_NOT_FOUND: new AppError('Question not found', 404, 'QUESTION_NOT_FOUND'),
  NO_QUESTIONS_AVAILABLE: new AppError('No questions available at this difficulty', 404, 'NO_QUESTIONS_AVAILABLE'),
  STATE_VERSION_CONFLICT: new AppError('State version conflict — stale request', 409, 'STATE_VERSION_CONFLICT'),
  DUPLICATE_ANSWER: new AppError('Answer already submitted (idempotency)', 200, 'DUPLICATE_ANSWER'),
  INVALID_REQUEST: new AppError('Invalid request parameters', 400, 'INVALID_REQUEST'),
  RATE_LIMITED: new AppError('Too many requests', 429, 'RATE_LIMITED'),
  INTERNAL_ERROR: new AppError('Internal server error', 500, 'INTERNAL_ERROR'),
} as const;
