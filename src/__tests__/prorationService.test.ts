import { proratedBaseCents } from '../services/prorationService';

const START = '2025-01-01T00:00:00.000Z';
const END = '2025-02-01T00:00:00.000Z'; // 31-day period

describe('proratedBaseCents', () => {
  it('charges the full month when the change is at the period start', () => {
    expect(proratedBaseCents(3100, START, END, START)).toBe(3100);
  });

  it('counts a started day as a full day (rounds days remaining UP)', () => {
    // change at 2025-01-21T12:00Z -> 10.5 days remain -> 11 days
    // 3100 * 11 / 31 = 1100
    const change = '2025-01-21T12:00:00.000Z';
    expect(proratedBaseCents(3100, START, END, change)).toBe(1100);
  });
});
