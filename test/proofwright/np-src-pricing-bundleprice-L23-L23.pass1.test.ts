import { describe, expect, it } from 'vitest';
import { isBundleEligible } from '../../src/pricing/bundlePrice';

describe('isBundleEligible (src/pricing/bundlePrice.ts line 23)', () => {
  it('returns true at the quantity boundary of 2 with member false', () => {
    expect(isBundleEligible(2, false)).toBe(true);
    expect(isBundleEligible(2)).toBe(true);
  });

  it('returns true above the quantity boundary', () => {
    expect(isBundleEligible(3, false)).toBe(true);
    expect(isBundleEligible(10, false)).toBe(true);
  });

  it('returns false one step below the boundary when member is false', () => {
    expect(isBundleEligible(1, false)).toBe(false);
    expect(isBundleEligible(0, false)).toBe(false);
    expect(isBundleEligible(1)).toBe(false);
  });

  it('returns true via member alone when quantity is below the boundary', () => {
    expect(isBundleEligible(1, true)).toBe(true);
    expect(isBundleEligible(0, true)).toBe(true);
  });

  it('returns true when both operands are truthy', () => {
    expect(isBundleEligible(2, true)).toBe(true);
    expect(isBundleEligible(5, true)).toBe(true);
  });

  it('handles negative quantities with member true and false', () => {
    expect(isBundleEligible(-1, false)).toBe(false);
    expect(isBundleEligible(-1, true)).toBe(true);
  });
});
