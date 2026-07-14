import { taxOf } from '../lib/money';

describe('taxOf', () => {
  it('is 7% rounded half-up', () => {
    expect(taxOf(1600)).toBe(112);
    expect(taxOf(800)).toBe(56);
  });
});
