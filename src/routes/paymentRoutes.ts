import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { PaymentController } from '../controllers/paymentController.js';

const router = Router();
const paymentController = new PaymentController();

router.post('/create', authMiddleware, paymentController.createPayment.bind(paymentController));
router.get('/history', authMiddleware, paymentController.getPayments.bind(paymentController));

export default router;
