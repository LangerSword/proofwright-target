import { describe, expect, it } from 'vitest';
import { lateFeeWaiverCents } from '../../src/pricing/lateFee';

describe('lateFeeWaiverCents (src/pricing/lateFee.ts line 24)', () => {
  it('returns a 10% rounded waiver when daysLate is in the 0..3 window', () => {
    expect(lateFeeWaiverCents(1000, 0)).toBe(100);
    expect(lateFeeWaiverCents(1000, 1)).toBe(100);
    expect(lateFeeWaiverCents(1000, 2)).toBe(100);
    expect(lateFeeWaiverCents(1000, 3)).toBe(100);
  });

  it('rounds the waiver with Math.round at the half-cent boundary', () => {
    expect(lateFeeWaiverCents(5, 1)).toBe(1);
    expect(lateFeeWaiverCents(4, 1)).toBe(0);
    expect(lateFeeWaiverCents(15, 2)).toBe(2);
    expect(lateFeeWaiverCents(25, 3)).toBe(3);
  });

  it('returns 0 when daysLate is just past the <= 3 boundary', () => {
    expect(lateFeeWaiverCents(1000, 4)).toBe(0);
    expect(lateFeeWaiverCents(10000, 30)).toBe(0);
  });

  it('returns 0 for negative amountCents or daysLate', () => {
    expect(lateFeeWaiverCents(-1, 1)).toBe(0);
    expect(lateFeeWaiverCents(1000, -1)).toBe(0);
    expect(lateFeeWaiverCents(-1000, -1)).toBe(0);
  });

  it('returns 0 for zero amountCents', () => {
    expect(lateFeeWaiverCents(0, 0)).toBe(0);
    expect(lateFeeWaiverCents(0, 3)).toBe(0);
  });
});
