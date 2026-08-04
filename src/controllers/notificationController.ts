import type { Request, Response, NextFunction } from 'express';
import { sendNotificationJob } from '../jobs/notificationJob.js';

export class NotificationController {
  async send(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await sendNotificationJob(_req.body?.to ?? 'admin', _req.body?.message ?? 'Hello');
      res.json({ ok: true, result });
    } catch (error) {
      next(error);
    }
  }
}
