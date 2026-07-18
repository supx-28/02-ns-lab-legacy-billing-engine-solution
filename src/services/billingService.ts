import { Cents, Invoice, InvoiceLine, Plan, BillingPeriod } from '../types';
import { proratedBaseCents } from './prorationService';
import { totalUsageCents } from './usageService';
import { taxOf } from '../lib/money';

export interface BillingInput {
  plan: Plan;
  period: BillingPeriod;
  subscriptionId: string;
  creditCents: Cents; // flat credit/discount to apply to this invoice
}

/**
 * Build an invoice for one billing period.
 *   base     = prorated subscription for the remaining days
 *   usage    = metered usage cost
 *   subtotal = base + usage
 *   discount = min(credit, subtotal)
 *   tax      = 7% of (subtotal - discount)   // charged AFTER the discount
 *   total    = (subtotal - discount) + tax
 */
export async function buildInvoice(input: BillingInput): Promise<Invoice> {
  const base = proratedBaseCents(
    input.plan.monthlyCents,
    input.period.start,
    input.period.end,
    input.period.changeDate,
  );
  const usage = await totalUsageCents(input.subscriptionId);

  const subtotalCents = base + usage;
  const discountCents = Math.min(input.creditCents, subtotalCents);
  const taxable = subtotalCents - discountCents;

  const taxCents = taxOf(subtotalCents);
  const totalCents = taxable + taxCents;

  const lines: InvoiceLine[] = [
    { label: `${input.plan.name} (prorated)`, amountCents: base },
    { label: 'Usage', amountCents: usage },
  ];

  return { lines, subtotalCents, discountCents, taxCents, totalCents };
}
