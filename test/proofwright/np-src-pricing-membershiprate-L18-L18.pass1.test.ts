import { describe, expect, it } from 'vitest';
import { qualifiesForFreeShipping } from '../../src/pricing/membershipRate';

describe('qualifiesForFreeShipping (src/pricing/membershipRate.ts line 18)', () => {
  it('evaluates the 5000 orderCents boundary for a non-gold tier', () => {
    expect(qualifiesForFreeShipping('silver', 4999)).toBe(false);
    expect(qualifiesForFreeShipping('silver', 5000)).toBe(true);
    expect(qualifiesForFreeShipping('silver', 5001)).toBe(true);
  });

  it('evaluates the 2500 orderCents boundary for a gold tier (first operand false)', () => {
    expect(qualifiesForFreeShipping('gold', 2499)).toBe(false);
    expect(qualifiesForFreeShipping('gold', 2500)).toBe(true);
    expect(qualifiesForFreeShipping('gold', 2501)).toBe(true);
  });

  it('returns true from the left operand alone at exactly 5000 for any tier', () => {
    expect(qualifiesForFreeShipping('bronze', 5000)).toBe(true);
    expect(qualifiesForFreeShipping('', 5000)).toBe(true);
  });

  it('returns false when the left operand is false and the tier is not gold', () => {
    expect(qualifiesForFreeShipping('bronze', 2500)).toBe(false);
    expect(qualifiesForFreeShipping('silver', 4999)).toBe(false);
    expect(qualifiesForFreeShipping('GOLD', 2500)).toBe(false);
  });

  it('returns true from the right operand alone for gold between 2500 and 4999', () => {
    expect(qualifiesForFreeShipping('gold', 2500)).toBe(true);
    expect(qualifiesForFreeShipping('gold', 4999)).toBe(true);
  });

  it('handles values below the 2500 threshold and zero', () => {
    expect(qualifiesForFreeShipping('gold', 0)).toBe(false);
    expect(qualifiesForFreeShipping('gold', 2499)).toBe(false);
    expect(qualifiesForFreeShipping('gold', 2500)).toBe(true);
  });
});
