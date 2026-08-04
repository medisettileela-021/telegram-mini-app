import type { Request, Response, NextFunction } from 'express';

export function validateBody(_schema: unknown) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      next();
    } catch (error) {
      res.status(400).json({ ok: false, error: 'Validation failed' });
    }
  };
}

export const createUserSchema = {};
