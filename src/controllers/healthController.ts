import type { Request, Response } from 'express';

export class HealthController {
  async getHealth(_req: Request, res: Response): Promise<void> {
    res.json({ ok: true, service: 'telegram-mini-app-backend', status: 'healthy' });
  }
}
