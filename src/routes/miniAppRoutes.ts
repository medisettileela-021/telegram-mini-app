import { Router } from 'express';
import { createMiniAppWallet, queueMiniAppPayout, sendMiniAppTelegramMessage } from '../services/miniAppService.js';

const router = Router();

router.post('/wallet/create', async (req, res, next) => {
  try {
    const wallet = await createMiniAppWallet();
    res.json({ ok: true, wallet });
  } catch (error) {
    next(error);
  }
});

router.post('/payouts/queue', async (req, res, next) => {
  try {
    const payout = await queueMiniAppPayout(req.body?.recipientAddress, Number(req.body?.amount));
    res.json({ ok: true, payout });
  } catch (error) {
    next(error);
  }
});

router.post('/telegram/message', async (req, res, next) => {
  try {
    const result = await sendMiniAppTelegramMessage(req.body?.chatId, req.body?.text);
    res.json({ ok: true, result });
  } catch (error) {
    next(error);
  }
});

export default router;
