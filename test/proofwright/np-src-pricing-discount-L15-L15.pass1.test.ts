import { describe, expect, it } from 'vitest';
import { isDiscountValid } from '../../src/pricing/discount';

describe('isDiscountValid (src/pricing/discount.ts line 15)', () => {
  it('rejects the lower boundary percent=0 and accepts just above it', () => {
    expect(isDiscountValid(0)).toBe(false);
    expect(isDiscountValid(1)).toBe(true);
  });

  it('accepts the upper boundary percent=100 and rejects just above it', () => {
    expect(isDiscountValid(100)).toBe(true);
    expect(isDiscountValid(101)).toBe(false);
  });
});
