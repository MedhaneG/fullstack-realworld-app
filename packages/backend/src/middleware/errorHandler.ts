import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ errors: { body: [err.message] } });
  }
  console.error(err);
  res.status(500).json({ errors: { body: ['Internal server error'] } });
}
