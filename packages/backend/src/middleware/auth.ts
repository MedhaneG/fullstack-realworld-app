import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { AppError } from './errorHandler';

export interface AuthRequest extends Request {
  userId?: number;
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Token ')) {
    throw new AppError(401, 'Authentication required');
  }
  try {
    const token = header.split(' ')[1];
    const payload = jwt.verify(token, config.jwtSecret) as { id: number };
    req.userId = payload.id;
    next();
  } catch {
    throw new AppError(401, 'Invalid token');
  }
}

export function optionalAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (header?.startsWith('Token ')) {
    try {
      const token = header.split(' ')[1];
      const payload = jwt.verify(token, config.jwtSecret) as { id: number };
      req.userId = payload.id;
    } catch {}
  }
  next();
}

