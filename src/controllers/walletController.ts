import type { Request, Response, NextFunction } from 'express';

export class WalletController {
  async getBalance(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.json({ ok: true, balance: 0, currency: 'TRX' });
    } catch (error) {
      next(error);
    }
  }

  async createDeposit(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.json({ ok: true, message: 'Deposit initiated', status: 'pending' });
    } catch (error) {
      next(error);
    }
  }
}
