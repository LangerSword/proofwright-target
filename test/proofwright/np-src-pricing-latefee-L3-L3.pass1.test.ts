import { describe, expect, it } from 'vitest';
import { lateFeeCents } from '../../src/pricing/lateFee';

describe('lateFeeCents (src/pricing/lateFee.ts line 3)', () => {
  it('returns 0 when amountCents is at or below the zero boundary', () => {
    expect(lateFeeCents(0, 10)).toBe(0);
    expect(lateFeeCents(-1, 10)).toBe(0);
    expect(lateFeeCents(-1000, 10)).toBe(0);
  });

  it('computes the fee once amountCents is just above zero (boundary 1)', () => {
    // raw = Math.round(1 * 100 * 5 / 100) = 5; cap = Math.round(1 * 20 / 100) = 0 -> min = 0
    expect(lateFeeCents(1, 100)).toBe(0);
    // raw = Math.round(1000 * 10 * 5 / 100) = 500; cap = Math.round(1000 * 20 / 100) = 200 -> 200
    expect(lateFeeCents(1000, 10)).toBe(200);
    // raw = Math.round(1000 * 1 * 5 / 100) = 50; cap = 200 -> 50
    expect(lateFeeCents(1000, 1)).toBe(50);
    // raw = Math.round(2000 * 10 * 5 / 100) = 1000; cap = Math.round(2000 * 20 / 100) = 400 -> 400
    expect(lateFeeCents(2000, 10)).toBe(400);
  });

  it('returns 0 when daysLate is at or below zero regardless of amountCents', () => {
    expect(lateFeeCents(1000, 0)).toBe(0);
    expect(lateFeeCents(1000, -1)).toBe(0);
    expect(lateFeeCents(0, 0)).toBe(0);
  });

  it('applies an explicit capPercent', () => {
    // raw = 500; cap = Math.round(1000 * 10 / 100) = 100 -> 100
    expect(lateFeeCents(1000, 10, 10)).toBe(100);
    // raw = 500; cap = Math.round(1000 * 50 / 100) = 500 -> 500
    expect(lateFeeCents(1000, 10, 50)).toBe(500);
  });
});
