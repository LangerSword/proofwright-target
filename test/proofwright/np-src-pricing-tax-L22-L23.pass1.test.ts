import { describe, expect, it } from 'vitest';
import { effectiveRateBps } from '../../src/pricing/tax';

describe('effectiveRateBps (src/pricing/tax.ts lines 22-23)', () => {
  it('returns 0 at the threshold netCents = 0 even when taxCents is non-zero (line 22 return, not line 23)', () => {
    expect(effectiveRateBps(0, 0)).toBe(0);
    expect(effectiveRateBps(0, 500)).toBe(0);
    expect(effectiveRateBps(0, -500)).toBe(0);
  });

  it('returns 0 below the threshold (negative netCents) without computing a rate', () => {
    expect(effectiveRateBps(-1, 500)).toBe(0);
    expect(effectiveRateBps(-1, -500)).toBe(0);
    expect(effectiveRateBps(-0.01, 500)).toBe(0);
    expect(effectiveRateBps(-100, 500)).toBe(0);
  });

  it('computes the rate one step above the threshold (netCents = 1)', () => {
    expect(effectiveRateBps(1, 0)).toBe(0);
    expect(effectiveRateBps(1, 500)).toBe(5_000_000);
    expect(effectiveRateBps(1, 1)).toBe(10_000);
  });

  it('computes the rounded basis-point rate on the line 23 path', () => {
    expect(effectiveRateBps(10_000, 825)).toBe(825);
    expect(effectiveRateBps(100, 5)).toBe(500);
    expect(effectiveRateBps(2, 1)).toBe(5_000);
    expect(effectiveRateBps(3, 1)).toBe(3_333);
    expect(effectiveRateBps(6, 1)).toBe(1_667);
    expect(effectiveRateBps(10, 5)).toBe(5_000);
  });

  it('rounds and handles negative taxCents on the line 23 path', () => {
    expect(effectiveRateBps(1000, -50)).toBe(-500);
    expect(effectiveRateBps(1000, 50)).toBe(500);
    expect(effectiveRateBps(7, 1)).toBe(1_429);
  });
});
