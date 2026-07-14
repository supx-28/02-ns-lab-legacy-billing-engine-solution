import { Cents } from '../types';

const TAX_BPS = 700; // 7.00%

/** VAT on an amount of cents, rounded half-up. */
export function taxOf(amountCents: number): Cents {
  return Math.round((amountCents * TAX_BPS) / 10000);
}
