import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { sendNotificationJob } from '../jobs/notificationJob.js';

const router = Router();

router.post('/send', authMiddleware, async (req, res, next) => {
  try {
    const result = await sendNotificationJob(req.body?.to ?? 'admin', req.body?.message ?? 'Hello');
    res.json({ ok: true, result });
  } catch (error) {
    next(error);
  }
});

export default router;
