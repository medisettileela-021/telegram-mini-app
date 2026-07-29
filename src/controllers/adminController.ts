import type { Request, Response, NextFunction } from 'express';

export class AdminController {
  async getDashboard(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.json({ ok: true, dashboard: { users: 1, orders: 0, revenue: 0 } });
    } catch (error) {
      next(error);
    }
  }
}
