import { describe, expect, it } from 'vitest';
import { remainingCents } from '../../src/pricing/prorate';

describe('remainingCents (src/pricing/prorate.ts lines 15-16)', () => {
  it('returns exact remainder when usedDays is strictly less than days', () => {
    expect(remainingCents(1000, 9, 10)).toBe(100);
    expect(remainingCents(1000, 4, 10)).toBe(600);
    expect(remainingCents(500, 1, 5)).toBe(400);
  });

  it('returns 0 at exact boundary usedDays === days', () => {
    expect(remainingCents(1000, 10, 10)).toBe(0);
    expect(remainingCents(700, 3, 3)).toBe(0);
  });

  it('returns 0 one step above boundary (usedDays = days + 1)', () => {
    expect(remainingCents(1000, 11, 10)).toBe(0);
    expect(remainingCents(700, 4, 3)).toBe(0);
  });

  it('returns 0 when both usedDays and days are 0 (boundary on zero days)', () => {
    expect(remainingCents(1000, 0, 0)).toBe(0);
  });

  it('handles rounding of prorateCents in the remainder', () => {
    expect(remainingCents(1001, 3, 7)).toBe(572);
    expect(remainingCents(999, 2, 3)).toBe(333);
  });

  it('returns full total when usedDays is negative (strictly less than days)', () => {
    expect(remainingCents(1000, -1, 10)).toBe(1000);
  });

  it('returns zero remainder when totalCents is 0 and usedDays < days', () => {
    expect(remainingCents(0, 2, 10)).toBe(0);
  });
});
