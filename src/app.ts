import express, { Express } from 'express';
import { billingRouter } from './routes/billingRoutes';
import { statementRouter } from './routes/statementRoutes';
import { usageRepo } from './repositories/usageRepo';

export async function createApp(): Promise<Express> {
  const app = express();
  app.use(express.json());

  await usageRepo.seed([
    { subscriptionId: 'sub_1', units: 100 },
    { subscriptionId: 'sub_1', units: 40 },
  ]);

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/invoices', billingRouter);
  app.use('/statements', statementRouter);
  return app;
}
