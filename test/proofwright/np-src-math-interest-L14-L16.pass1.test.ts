import { describe, expect, it } from 'vitest';
import { effectiveAnnualRate } from '../../src/math/interest';

describe('effectiveAnnualRate (src/math/interest.ts lines 14-16)', () => {
  it('returns 0 when periodsPerYear is zero (false side of <= 0 boundary)', () => {
    expect(effectiveAnnualRate(12, 0)).toBe(0);
    expect(effectiveAnnualRate(0, 0)).toBe(0);
  });

  it('returns 0 when periodsPerYear is negative (true side of <= 0 branch)', () => {
    expect(effectiveAnnualRate(12, -1)).toBe(0);
    expect(effectiveAnnualRate(25, -12)).toBe(0);
  });

  it('compounds once for periodsPerYear = 1 (exact map to ratePercent)', () => {
    expect(effectiveAnnualRate(5, 1)).toBe(5);
    expect(effectiveAnnualRate(12, 1)).toBe(12);
    expect(effectiveAnnualRate(0, 1)).toBe(0);
  });

  it('computes and rounds monthly compounding (periodsPerYear = 12)', () => {
    // rate = 12/100/12 = 0.01; 1.01^12 - 1 = 0.1268250301..., *10000 = 1268.2503 -> 1268 -> 12.68
    expect(effectiveAnnualRate(12, 12)).toBe(12.68);
  });

  it('computes semi-annual compounding (periodsPerYear = 2)', () => {
    // rate = 10/100/2 = 0.05; 1.05^2 - 1 = 0.1025, *10000 = 1025 -> 1025 -> 10.25
    expect(effectiveAnnualRate(10, 2)).toBe(10.25);
  });

  it('rounds to two decimal places of percent and handles tiny percent', () => {
    // rate = 2/100/1 = 0.02; (1.02)^1 - 1 = 0.02, *10000 = 200 -> 200 -> 2
    expect(effectiveAnnualRate(2, 1)).toBe(2);
    // 0.01% annually: rate = 0.0001, *10000 = 1 -> 1 -> 0.01
    expect(effectiveAnnualRate(0.01, 1)).toBe(0.01);
  });
});
