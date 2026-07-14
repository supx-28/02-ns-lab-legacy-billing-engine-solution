import { Cents } from '../types';
import { usageRepo } from '../repositories/usageRepo';
import { ratePerUnit } from './rateProvider';

/**
 * Total metered usage cost for a subscription, in cents.
 *   total = sum over usage records of (units * ratePerUnit)
 */
export async function totalUsageCents(subscriptionId: string): Promise<Cents> {
  const records = await usageRepo.forSubscription(subscriptionId);
  let total = 0;

  // Add up each record's cost. forEach(async) never awaits its callbacks,
  // so the old code returned before any cost was added (BUG-202).
  for (const r of records) {
    const rate = await ratePerUnit();
    total += r.units * rate;
  }

  return total;
}
