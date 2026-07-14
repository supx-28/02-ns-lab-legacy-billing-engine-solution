import { Router, Request, Response, NextFunction } from 'express';
import { buildInvoice, BillingInput } from '../services/billingService';

export const billingRouter = Router();

billingRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const invoice = await buildInvoice(req.body as BillingInput);
    res.json(invoice);
  } catch (err) {
    next(err);
  }
});
