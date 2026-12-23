import { describe, expect, it } from 'vitest';
import { isSeverelyLate } from '../../src/pricing/lateFee';

describe('isSeverelyLate (src/pricing/lateFee.ts line 17)', () => {
  it('returns true only when daysLate > 30 AND amountCents >= 1000', () => {
    expect(isSeverelyLate(31, 1000)).toBe(true);
    expect(isSeverelyLate(60, 5000)).toBe(true);
  });

  it('returns false at the daysLate boundary (30 is not > 30, 31 is)', () => {
    expect(isSeverelyLate(30, 1000)).toBe(false);
    expect(isSeverelyLate(31, 1000)).toBe(true);
  });

  it('returns false just below the amountCents boundary (999) and true at 1000', () => {
    expect(isSeverelyLate(31, 999)).toBe(false);
    expect(isSeverelyLate(31, 1000)).toBe(true);
  });

  it('isolates && from || on each side independently', () => {
    // daysLate side true, amount side false -> false (not ||)
    expect(isSeverelyLate(31, 0)).toBe(false);
    expect(isSeverelyLate(31, 999)).toBe(false);
    // daysLate side false, amount side true -> false (not ||)
    expect(isSeverelyLate(0, 1000)).toBe(false);
    expect(isSeverelyLate(30, 1000)).toBe(false);
    // both false -> false
    expect(isSeverelyLate(30, 999)).toBe(false);
    expect(isSeverelyLate(0, 0)).toBe(false);
  });

  it('handles negative inputs deterministically as not severely late', () => {
    expect(isSeverelyLate(-1, 1000)).toBe(false);
    expect(isSeverelyLate(31, -1)).toBe(false);
  });
});
