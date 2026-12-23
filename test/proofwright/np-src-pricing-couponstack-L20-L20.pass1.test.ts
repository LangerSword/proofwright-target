import { describe, expect, it } from 'vitest';
import { couponIsStackable } from '../../src/pricing/couponStack';

describe('couponIsStackable (src/pricing/couponStack.ts line 20)', () => {
  it('returns true inside all thresholds (percent 1..50, count <= 3)', () => {
    expect(couponIsStackable(1, 1)).toBe(true);
    expect(couponIsStackable(25, 2)).toBe(true);
    expect(couponIsStackable(50, 3)).toBe(true);
  });

  it('applies percent > 0 strictly: 0 and negatives are false, 1 is true', () => {
    expect(couponIsStackable(-1, 1)).toBe(false);
    expect(couponIsStackable(-0.5, 1)).toBe(false);
    expect(couponIsStackable(0, 1)).toBe(false);
    expect(couponIsStackable(0.5, 1)).toBe(true);
    expect(couponIsStackable(1, 1)).toBe(true);
  });

  it('applies percent <= 50 inclusively: 49/50 are true, 50.01 and 51 are false', () => {
    expect(couponIsStackable(49, 1)).toBe(true);
    expect(couponIsStackable(50, 1)).toBe(true);
    expect(couponIsStackable(50.01, 1)).toBe(false);
    expect(couponIsStackable(51, 1)).toBe(false);
    expect(couponIsStackable(100, 1)).toBe(false);
  });

  it('applies count <= 3 inclusively: 0..3 are true, 4 and above are false', () => {
    expect(couponIsStackable(10, 0)).toBe(true);
    expect(couponIsStackable(10, 2)).toBe(true);
    expect(couponIsStackable(10, 3)).toBe(true);
    expect(couponIsStackable(10, 4)).toBe(false);
    expect(couponIsStackable(10, 5)).toBe(false);
  });

  it('short-circuits to false when any single operand fails (proves && over ||)', () => {
    expect(couponIsStackable(0, 1)).toBe(false);
    expect(couponIsStackable(51, 1)).toBe(false);
    expect(couponIsStackable(10, 4)).toBe(false);
    expect(couponIsStackable(0, 4)).toBe(false);
    expect(couponIsStackable(0, 0)).toBe(false);
    expect(couponIsStackable(100, 100)).toBe(false);
  });
});
