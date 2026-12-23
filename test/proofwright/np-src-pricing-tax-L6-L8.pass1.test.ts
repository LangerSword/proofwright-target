import { describe, expect, it } from 'vitest';
import { taxInclusiveCents, taxBreakdown } from '../../src/pricing/tax';

describe('taxInclusiveCents (src/pricing/tax.ts lines 6-8)', () => {
  it('returns grossCents unchanged when rateBps is 0 (<= 0 boundary)', () => {
    expect(taxInclusiveCents(1000, 0)).toBe(1000);
    expect(taxInclusiveCents(0, 0)).toBe(0);
    expect(taxInclusiveCents(1999, 0)).toBe(1999);
  });

  it('returns grossCents unchanged when rateBps is negative', () => {
    expect(taxInclusiveCents(1000, -1)).toBe(1000);
    expect(taxInclusiveCents(1000, -825)).toBe(1000);
  });

  it('computes inclusive tax at rateBps=1 (threshold+1 above 0)', () => {
    // 10000 * 1 / 10001 = 0.9999 -> rounds to 1
    expect(taxInclusiveCents(10000, 1)).toBe(1);
    // 5000 * 1 / 10001 = 0.49995 -> rounds to 0
    expect(taxInclusiveCents(5000, 1)).toBe(0);
  });

  it('computes inclusive tax at common rates with exact rounding', () => {
    // 10825 * 825 / 10825 = 825
    expect(taxInclusiveCents(10825, 825)).toBe(825);
    // 1999 * 825 / 10825 = 152.35... -> 152
    expect(taxInclusiveCents(1999, 825)).toBe(152);
    // 100 * 5000 / 15000 = 33.33... -> 33
    expect(taxInclusiveCents(100, 5000)).toBe(33);
  });

  it('handles the 10000 rate threshold (>= 10000 throws exact RangeError)', () => {
    expect(() => taxInclusiveCents(1000, 10000)).toThrow(new RangeError('rate must be below 100%'));
    expect(() => taxInclusiveCents(1000, 9999)).not.toThrow();
  });

  it('handles threshold+1 above 10000 by throwing', () => {
    expect(() => taxInclusiveCents(1000, 10001)).toThrow(new RangeError('rate must be below 100%'));
  });

  it('computes inclusive tax at rateBps=9999 (threshold-1)', () => {
    // 10000 * 9999 / 19999 = 4999.75... -> 5000
    expect(taxInclusiveCents(10000, 9999)).toBe(5000);
    // 19999 * 9999 / 19999 = 9999
    expect(taxInclusiveCents(19999, 9999)).toBe(9999);
  });
});

describe('taxBreakdown (src/pricing/tax.ts lines 10-14 through taxInclusiveCents)', () => {
  it('splits gross into net and tax at rate 825', () => {
    expect(taxBreakdown(10825, 825)).toEqual({ netCents: 10000, taxCents: 825 });
    expect(taxBreakdown(1999, 825)).toEqual({ netCents: 1847, taxCents: 152 });
  });

  it('treats taxInclusiveCents output as tax when rateBps is 0 or negative (net = gross - tax)', () => {
    expect(taxBreakdown(1000, 0)).toEqual({ netCents: 0, taxCents: 1000 });
    expect(taxBreakdown(1000, -5)).toEqual({ netCents: 0, taxCents: 1000 });
  });

  it('throws RangeError from taxInclusiveCents at rateBps >= 10000', () => {
    expect(() => taxBreakdown(1000, 10000)).toThrow(new RangeError('rate must be below 100%'));
  });
});
