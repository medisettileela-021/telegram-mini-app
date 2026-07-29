import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { WalletController } from '../controllers/walletController.js';

const router = Router();
const walletController = new WalletController();

router.get('/balance', authMiddleware, walletController.getBalance.bind(walletController));
router.post('/deposit', authMiddleware, walletController.createDeposit.bind(walletController));
router.post('/withdraw', authMiddleware, (_req, res) => {
  res.json({ ok: true, message: 'Withdrawal queued', status: 'queued' });
});

export default router;
