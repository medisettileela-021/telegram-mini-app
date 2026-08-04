import type { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService.js';
import { AppError } from '../utils/errors.js';

const authService = new AuthService();

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    next(new AppError('Missing bearer token', 401));
    return;
  }

  const token = header.slice('Bearer '.length);
  try {
    const payload = authService.verifyToken(token);
    (req as Request & { user?: { sub: string } }).user = { sub: payload.sub };
    next();
  } catch {
    next(new AppError('Invalid or expired token', 401));
  }
}
