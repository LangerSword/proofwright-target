import { describe, expect, it } from 'vitest';
import { lateFeeCents } from '../../src/pricing/lateFee';

describe('lateFeeCents (src/pricing/lateFee.ts line 3)', () => {
  it('returns 0 when daysLate is exactly 0 (equality boundary of daysLate <= 0)', () => {
    expect(lateFeeCents(1000, 0)).toBe(0);
    expect(lateFeeCents(0, 0)).toBe(0);
  });

  it('returns 0 when daysLate is below 0', () => {
    expect(lateFeeCents(1000, -1)).toBe(0);
    expect(lateFeeCents(1000, -30)).toBe(0);
  });

  it('computes a non-zero fee when daysLate is just above 0', () => {
    expect(lateFeeCents(1000, 1)).toBe(50);
    expect(lateFeeCents(1000, 2)).toBe(100);
  });
});
