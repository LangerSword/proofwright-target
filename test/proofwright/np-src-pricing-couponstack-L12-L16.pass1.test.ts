import { describe, expect, it } from 'vitest';
import { stackCouponsCents } from '../../src/pricing/couponStack';

describe('stackCouponsCents (src/pricing/couponStack.ts lines 12-16)', () => {
  it('returns the subtotal unchanged for an empty coupon list (loop untaken)', () => {
    expect(stackCouponsCents(1000, [])).toBe(1000);
    expect(stackCouponsCents(0, [])).toBe(0);
  });

  it('skips percent exactly 0 because percent > 0 is false', () => {
    expect(stackCouponsCents(1000, [0])).toBe(1000);
  });

  it('applies a fractional percent just above 0', () => {
    expect(stackCouponsCents(1000, [0.01])).toBe(1000);
    expect(stackCouponsCents(10000, [0.5])).toBe(9950);
  });

  it('skips negative percents because percent > 0 is false while percent <= 100 is true', () => {
    expect(stackCouponsCents(1000, [-1])).toBe(1000);
    expect(stackCouponsCents(1000, [-100])).toBe(1000);
    expect(stackCouponsCents(1000, [-0.01])).toBe(1000);
  });

  it('applies percent 1 (just above the lower boundary)', () => {
    expect(stackCouponsCents(1000, [1])).toBe(990);
  });

  it('applies percent exactly 100 because percent <= 100 is true', () => {
    expect(stackCouponsCents(1000, [100])).toBe(0);
    expect(stackCouponsCents(1, [100])).toBe(0);
  });

  it('applies percent just below 100', () => {
    expect(stackCouponsCents(1000, [99.99])).toBe(0);
    expect(stackCouponsCents(10000, [99])).toBe(100);
  });

  it('skips percent above 100 because percent <= 100 is false while percent > 0 is true', () => {
    expect(stackCouponsCents(1000, [100.01])).toBe(1000);
    expect(stackCouponsCents(1000, [101])).toBe(1000);
    expect(stackCouponsCents(1000, [150])).toBe(1000);
  });

  it('rounds each step with Math.round, including exact halves', () => {
    expect(stackCouponsCents(999, [50])).toBe(500);
    expect(stackCouponsCents(1, [50])).toBe(1);
    expect(stackCouponsCents(3, [50])).toBe(2);
  });

  it('applies valid percents sequentially in array order with rounding at each step', () => {
    expect(stackCouponsCents(1000, [10, 10])).toBe(810);
    expect(stackCouponsCents(1000, [10, 20])).toBe(720);
    expect(stackCouponsCents(999, [10, 10])).toBe(809);
    expect(stackCouponsCents(1000, [50, 50])).toBe(250);
  });

  it('skips invalid percents between valid ones without changing the running total', () => {
    expect(stackCouponsCents(1000, [0, 10, -5, 101, 20, 100.01, 50])).toBe(360);
  });

  it('keeps zero subtotal at zero through applied coupons', () => {
    expect(stackCouponsCents(0, [10, 50, 100])).toBe(0);
  });

  it('handles negative subtotals permitted by the function', () => {
    expect(stackCouponsCents(-1000, [10])).toBe(-900);
    expect(stackCouponsCents(-1000, [50])).toBe(-500);
    expect(stackCouponsCents(-5, [50])).toBe(-2);
  });
});
