import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', authMiddleware, (req, res) => {
  res.json({ ok: true, file: { filename: 'demo-upload', path: '/uploads/demo-upload' } });
});

export default router;
