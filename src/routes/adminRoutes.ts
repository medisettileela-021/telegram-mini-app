import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { AdminController } from '../controllers/adminController.js';

const router = Router();
const adminController = new AdminController();

router.get('/dashboard', authMiddleware, roleMiddleware(['admin']), adminController.getDashboard.bind(adminController));

export default router;
