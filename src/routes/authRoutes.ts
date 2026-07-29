import { Router } from 'express';
import { AuthService } from '../services/authService.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
const authService = new AuthService();

router.post('/register', async (req, res, next) => {
  try {
    const result = await authService.register(req.body.password, req.body.telegramId, {
      username: req.body.username,
      firstName: req.body.firstName,
      lastName: req.body.lastName
    });
    res.json({ ok: true, ...result });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const telegramId = req.body.telegramId ?? req.body.sessionId;
    const result = await authService.login(req.body.password, telegramId);
    res.json({ ok: true, ...result });
  } catch (error) {
    next(error);
  }
});

router.post('/refresh', async (req, res, next) => {
  try {
    const tokens = await authService.refresh(req.body.refreshToken);
    res.json({ ok: true, tokens });
  } catch (error) {
    next(error);
  }
});

router.post('/telegram/validate', (req, res, next) => {
  try {
    const result = authService.validateTelegramInitData(req.body.initData);
    if (!result.ok) {
      return res.status(400).json({ ok: false, error: result.error });
    }

    res.json({ ok: true, userId: result.userId, message: 'Telegram session validated' });
  } catch (error) {
    next(error);
  }
});

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const userId = Number((req as Request & { user?: { sub: string } }).user?.sub);
    const user = authService.getUserById(userId);
    if (!user) {
      return res.status(404).json({ ok: false, error: 'User not found' });
    }

    res.json({ ok: true, user });
  } catch (error) {
    next(error);
  }
});

export default router;
