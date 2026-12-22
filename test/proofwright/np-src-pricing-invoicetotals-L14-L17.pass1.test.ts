import { describe, expect, it } from 'vitest';
import { invoiceBand } from '../../src/pricing/invoiceTotals';

describe('invoiceBand (src/pricing/invoiceTotals.ts lines 14-17)', () => {
  it('returns credit for negative totals (threshold -1)', () => {
    expect(invoiceBand(-1)).toBe('credit');
    expect(invoiceBand(-100)).toBe('credit');
  });

  it('returns small at zero and just below the 5000 boundary', () => {
    expect(invoiceBand(0)).toBe('small');
    expect(invoiceBand(1)).toBe('small');
    expect(invoiceBand(4999)).toBe('small');
  });

  it('returns medium at the exact 5000 lower boundary and upper 50000 boundary', () => {
    expect(invoiceBand(5000)).toBe('medium');
    expect(invoiceBand(5001)).toBe('medium');
    expect(invoiceBand(49999)).toBe('medium');
    expect(invoiceBand(50000)).toBe('medium');
  });

  it('returns large at 50001, just above the <= 50000 boundary', () => {
    expect(invoiceBand(50001)).toBe('large');
    expect(invoiceBand(50002)).toBe('large');
    expect(invoiceBand(1000000)).toBe('large');
  });
});
