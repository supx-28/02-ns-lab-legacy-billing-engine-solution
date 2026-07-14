import { Cents } from '../types';

const RATE_PER_UNIT_CENTS: Cents = 5;

function tick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/** Looks up the per-unit rate (async, as if from a pricing service). */
export async function ratePerUnit(): Promise<Cents> {
  await tick();
  return RATE_PER_UNIT_CENTS;
}
