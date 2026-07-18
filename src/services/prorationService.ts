import { Cents } from '../types';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function daysBetween(startIso: string, endIso: string): number {
  return (new Date(endIso).getTime() - new Date(startIso).getTime()) / MS_PER_DAY;
}

/**
 * Prorated subscription base for a mid-period plan change.
 * The customer pays for the days remaining in the period, and any *started*
 * day counts as a full day (i.e. round the remaining days UP).
 *
 *   proratedBase = round(monthlyCents * daysRemaining / daysInPeriod)
 */
export function proratedBaseCents(
  monthlyCents: Cents,
  periodStart: string,
  periodEnd: string,
  changeDate: string,
): Cents {
  const daysInPeriod = Math.round(daysBetween(periodStart, periodEnd));
  const daysRemaining = Math.floor(daysBetween(changeDate, periodEnd));
  return Math.round((monthlyCents * daysRemaining) / daysInPeriod);
}
