import { describe, expect, it } from 'vitest';
import { roundHalfUp, roundHalfEven } from '../src/pricing/round';
import { taxCents } from '../src/pricing/tax';
import { applyPercentOff, bestDiscount } from '../src/pricing/discount';
import { periodDays } from '../src/pricing/prorate';
import { shippingLabel } from '../src/pricing/shipping';

describe('pricing', () => {
  it('rounds half up', () => {
    expect(roundHalfUp(1.005, 2)).toBe(1.01);
    expect(roundHalfUp(2.5, 0)).toBe(3);
  });

  it('computes tax in basis points', () => {
    expect(taxCents(10000, 825)).toBe(825);
    expect(taxCents(1999, 825)).toBe(165);
  });

  it('applies percentage discounts', () => {
    expect(applyPercentOff(1000, 25)).toBe(750);
    expect(applyPercentOff(999, 10)).toBe(899);
  });

  it('counts days between dates', () => {
    const start = new Date(Date.UTC(2026, 0, 1));
    const end = new Date(Date.UTC(2026, 0, 31));
    expect(periodDays(start, end)).toBe(30);
    expect(periodDays(end, start)).toBe(0);
  });

  it('labels shipping methods', () => {
    expect(shippingLabel(true)).toBe('Express');
    expect(shippingLabel(false)).toBe('Standard');
  });

  it('rounds half to even', () => {
    expect(roundHalfEven(2.5, 0)).toBe(2);
    expect(roundHalfEven(3.5, 0)).toBe(4);
    expect(roundHalfEven(1.234, 2)).toBe(1.23);
  });

  it('picks the best percentage discount', () => {
    expect(bestDiscount(1000, [10, 25, 5])).toBe(750);
    expect(bestDiscount(1000, [])).toBe(0);
  });
});
