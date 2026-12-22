import { describe, expect, it } from 'vitest';
import { bulkDiscountPercent } from '../../src/pricing/discount';

describe('bulkDiscountPercent (src/pricing/discount.ts lines 19-22)', () => {
  it('returns 25 for quantities at and above the 100 boundary', () => {
    expect(bulkDiscountPercent(100)).toBe(25);
    expect(bulkDiscountPercent(101)).toBe(25);
  });

  it('returns 15 for quantities at and above the 50 boundary but below 100', () => {
    expect(bulkDiscountPercent(50)).toBe(15);
    expect(bulkDiscountPercent(51)).toBe(15);
    expect(bulkDiscountPercent(99)).toBe(15);
  });

  it('returns 5 for quantities at and above the 10 boundary but below 50', () => {
    expect(bulkDiscountPercent(10)).toBe(5);
    expect(bulkDiscountPercent(11)).toBe(5);
    expect(bulkDiscountPercent(49)).toBe(5);
  });

  it('returns 0 for quantities below the 10 boundary', () => {
    expect(bulkDiscountPercent(9)).toBe(0);
    expect(bulkDiscountPercent(0)).toBe(0);
    expect(bulkDiscountPercent(-1)).toBe(0);
  });
});
