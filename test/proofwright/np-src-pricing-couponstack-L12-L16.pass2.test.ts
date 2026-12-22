import { describe, expect, it } from 'vitest';
import { bestCouponPercent } from '../../src/pricing/couponStack';

describe('bestCouponPercent (src/pricing/couponStack.ts lines 12-16)', () => {
  it('accepts 100 at the L === R boundary when X > Y (kills <= -> <)', () => {
    expect(bestCouponPercent([100])).toBe(100);
    expect(bestCouponPercent([50, 100])).toBe(100);
  });

  it('keeps the fallback when percent equals best (X === Y, kills > -> >=)', () => {
    expect(bestCouponPercent([10, 10])).toBe(10);
    const result = bestCouponPercent([-0]);
    expect(result).toBe(0);
    expect(Object.is(result, 0)).toBe(true);
  });

  it('keeps the fallback when L < R is true but X <= Y is false (kills && -> ||)', () => {
    expect(bestCouponPercent([30, 20])).toBe(30);
    expect(bestCouponPercent([50, 25])).toBe(50);
  });

  it('ignores values above 100 when X > Y is true (kills && -> || on right-only true)', () => {
    expect(bestCouponPercent([150])).toBe(0);
    expect(bestCouponPercent([10, 150])).toBe(10);
  });

  it('returns 0 for an empty coupon list', () => {
    expect(bestCouponPercent([])).toBe(0);
  });
});
