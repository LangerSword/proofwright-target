import { describe, expect, it } from 'vitest';
import { doublingYears } from '../../src/math/interest';

describe('doublingYears boundary at line 20', () => {
  it('returns null at the boundary where ratePercent is zero', () => {
    expect(doublingYears(0)).toBeNull();
  });

  it('returns null for negative rates', () => {
    expect(doublingYears(-1)).toBeNull();
    expect(doublingYears(-12.5)).toBeNull();
  });

  it('computes the rounded doubling time for positive rates', () => {
    expect(doublingYears(8)).toBe(9);
    expect(doublingYears(10)).toBe(7.2);
    expect(doublingYears(7)).toBe(10.3);
    expect(doublingYears(5)).toBe(14.4);
  });
});
