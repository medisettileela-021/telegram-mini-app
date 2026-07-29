import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.js';

export function roleMiddleware(allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as Request & { user?: { role?: string } }).user;
    if (!user?.role || !allowedRoles.includes(user.role)) {
      next(new AppError('Forbidden', 403));
      return;
    }
    next();
  };
}
