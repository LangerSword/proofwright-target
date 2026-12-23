import { describe, expect, it } from 'vitest';
import { isRefundEligible } from '../../src/pricing/refundPolicy';

describe('isRefundEligible (src/pricing/refundPolicy.ts line 15)', () => {
  it('returns true for a positive total within the 30-day window and unopened', () => {
    expect(isRefundEligible(1000, 0)).toBe(true);
    expect(isRefundEligible(1000, 7)).toBe(true);
  });

  it('flips only the first operand at the totalCents boundary (0 vs 1)', () => {
    expect(isRefundEligible(0, 10)).toBe(false);
    expect(isRefundEligible(-1, 10)).toBe(false);
    expect(isRefundEligible(1, 10)).toBe(true);
  });

  it('flips only the second operand at the daysSincePurchase boundary (30 vs 31)', () => {
    expect(isRefundEligible(1000, 29)).toBe(true);
    expect(isRefundEligible(1000, 30)).toBe(true);
    expect(isRefundEligible(1000, 31)).toBe(false);
    expect(isRefundEligible(1000, -1)).toBe(true);
  });

  it('flips only the third operand when opened is true (explicit and default)', () => {
    expect(isRefundEligible(1000, 10, false)).toBe(true);
    expect(isRefundEligible(1000, 10, true)).toBe(false);
    expect(isRefundEligible(0, 10, true)).toBe(false);
    expect(isRefundEligible(1000, 31, true)).toBe(false);
  });

  it('requires all three operands to hold at exact boundaries', () => {
    expect(isRefundEligible(1, 30, false)).toBe(true);
    expect(isRefundEligible(0, 30, false)).toBe(false);
    expect(isRefundEligible(1, 31, false)).toBe(false);
    expect(isRefundEligible(1, 30, true)).toBe(false);
  });
});
