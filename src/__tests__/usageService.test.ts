import { totalUsageCents } from '../services/usageService';
import { usageRepo } from '../repositories/usageRepo';

describe('totalUsageCents', () => {
  it('is zero when there is no usage', async () => {
    await usageRepo.seed([]);
    expect(await totalUsageCents('sub_1')).toBe(0);
  });

  it('sums units * rate across all records', async () => {
    await usageRepo.seed([
      { subscriptionId: 'sub_1', units: 100 },
      { subscriptionId: 'sub_1', units: 40 },
      { subscriptionId: 'sub_2', units: 999 }, // different sub, ignored
    ]);
    // (100 + 40) * 5 = 700
    expect(await totalUsageCents('sub_1')).toBe(700);
  });
});
