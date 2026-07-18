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

  records.forEach(async (r) => {
    const rate = await ratePerUnit();
    total += r.units * rate;
  });

  return total;
}
