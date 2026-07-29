import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateBody, createUserSchema } from '../middleware/validation.js';
import { UserController } from '../controllers/userController.js';
import { HealthController } from '../controllers/healthController.js';
import authRoutes from './authRoutes.js';
import adminRoutes from './adminRoutes.js';
import walletRoutes from './walletRoutes.js';
import uploadRoutes from './uploadRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import analyticsRoutes from './analyticsRoutes.js';

const router = Router();
const userController = new UserController();
const healthController = new HealthController();

router.use('/auth', authRoutes);
router.use('/admin', authMiddleware, adminRoutes);
router.use('/wallet', authMiddleware, walletRoutes);
router.use('/upload', uploadRoutes);
router.use('/notifications', authMiddleware, notificationRoutes);
router.use('/payments', authMiddleware, paymentRoutes);
router.use('/analytics', authMiddleware, analyticsRoutes);
router.get('/health', healthController.getHealth.bind(healthController));
router.get('/users/me', authMiddleware, userController.getProfile.bind(userController));
router.post('/users', authMiddleware, validateBody(createUserSchema), (_req, res) => {
  res.status(201).json({ ok: true, message: 'User created' });
});

export default router;
