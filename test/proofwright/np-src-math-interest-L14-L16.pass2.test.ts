import { describe, expect, it } from 'vitest';
import { effectiveAnnualRate } from '../../src/math/interest';

describe('effectiveAnnualRate (src/math/interest.ts lines 14-16)', () => {
  it('hits the <= 0 true branch exactly at periodsPerYear = 0 and returns 0', () => {
    expect(effectiveAnnualRate(5, 0)).toBe(0);
    expect(effectiveAnnualRate(12, 0)).toBe(0);
    expect(effectiveAnnualRate(0, 0)).toBe(0);
    expect(effectiveAnnualRate(-100, 0)).toBe(0);
    expect(effectiveAnnualRate(100, 0)).toBe(0);
  });

  it('returns 0 for periodsPerYear just outside the boundary (negative and -0)', () => {
    expect(effectiveAnnualRate(5, -0)).toBe(0);
    expect(effectiveAnnualRate(5, -1)).toBe(0);
    expect(effectiveAnnualRate(12, -12)).toBe(0);
    expect(effectiveAnnualRate(5, -0.01)).toBe(0);
    expect(effectiveAnnualRate(-100, -1)).toBe(0);
  });

  it('computes the annual rate just inside the boundary at periodsPerYear = 1', () => {
    expect(effectiveAnnualRate(5, 1)).toBe(5);
    expect(effectiveAnnualRate(100, 1)).toBe(100);
    expect(effectiveAnnualRate(-5, 1)).toBe(-5);
    expect(effectiveAnnualRate(0, 1)).toBe(0);
  });

  it('compounds over multiple periods with exact two-decimal rounding', () => {
    expect(effectiveAnnualRate(5, 2)).toBe(5.06);
    expect(effectiveAnnualRate(12, 12)).toBe(12.68);
    expect(effectiveAnnualRate(10, 0.5)).toBe(9.54);
    expect(effectiveAnnualRate(100, 4)).toBe(144.14);
    expect(effectiveAnnualRate(0, 12)).toBe(0);
  });

  it('returns 0 for a zero rate at a positive period count', () => {
    expect(effectiveAnnualRate(0, 1)).toBe(0);
    expect(effectiveAnnualRate(0, 4)).toBe(0);
    expect(effectiveAnnualRate(0, 12)).toBe(0);
  });
});
