import { buildInvoice } from '../services/billingService';
import { taxOf } from '../lib/money';
import { usageRepo } from '../repositories/usageRepo';
import { Plan, BillingPeriod } from '../types';

const plan: Plan = { id: 'p_pro', name: 'Pro', monthlyCents: 3100 };
const period: BillingPeriod = {
  start: '2025-01-01T00:00:00.000Z',
  end: '2025-02-01T00:00:00.000Z',
  changeDate: '2025-01-21T12:00:00.000Z',
};

beforeEach(async () => {
  await usageRepo.seed([
    { subscriptionId: 'sub_1', units: 100 },
    { subscriptionId: 'sub_1', units: 40 },
  ]);
});

describe('buildInvoice', () => {
  it('always taxes the amount AFTER the discount', async () => {
    const inv = await buildInvoice({ plan, period, subscriptionId: 'sub_1', creditCents: 200 });
    // independent of the other bugs: tax must match taxOf(subtotal - discount)
    expect(inv.taxCents).toBe(taxOf(inv.subtotalCents - inv.discountCents));
  });

  it('produces the correct full invoice', async () => {
    const inv = await buildInvoice({ plan, period, subscriptionId: 'sub_1', creditCents: 200 });
    // base 1100 + usage 700 = 1800 ; discount 200 ; taxable 1600 ; tax 112 ; total 1712
    expect(inv.subtotalCents).toBe(1800);
    expect(inv.discountCents).toBe(200);
    expect(inv.taxCents).toBe(112);
    expect(inv.totalCents).toBe(1712);
    expect(inv.lines).toEqual([
      { label: 'Pro (prorated)', amountCents: 1100 },
      { label: 'Usage', amountCents: 700 },
    ]);
  });
});
