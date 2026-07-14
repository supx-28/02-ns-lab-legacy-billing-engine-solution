import { Router, Request, Response, NextFunction } from 'express';
import { buildInvoice, BillingInput } from '../services/billingService';
import { renderStatement } from '../reporting/statementRenderer';

export const statementRouter = Router();

statementRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const invoice = await buildInvoice(req.body as BillingInput);
    res.type('text/plain').send(renderStatement(invoice));
  } catch (err) {
    next(err);
  }
});
