import type { Request, Response, NextFunction } from 'express';

export class PaymentController {
  async createPayment(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.json({ ok: true, payment: { status: 'pending', provider: 'demo' } });
    } catch (error) {
      next(error);
    }
  }

  async getPayments(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.json({ ok: true, payments: [] });
    } catch (error) {
      next(error);
    }
  }
}
