import type { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService.js';

const authService = new AuthService();

export class UserController {
  async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = Number((req as Request & { user?: { sub: string } }).user?.sub);
      const user = authService.getUserById(userId);
      if (!user) {
        res.status(404).json({ ok: false, error: 'User not found' });
        return;
      }
      res.json({ ok: true, user });
    } catch (error) {
      next(error);
    }
  }
}
