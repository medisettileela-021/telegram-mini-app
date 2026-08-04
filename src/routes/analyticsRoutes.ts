import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/overview', authMiddleware, (_req, res) => {
  res.json({ ok: true, overview: { activeUsers: 1, requests: 10, uptime: '100%' } });
});

export default router;
