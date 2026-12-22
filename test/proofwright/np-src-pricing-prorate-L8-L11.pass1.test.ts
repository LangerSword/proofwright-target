import { describe, expect, it } from 'vitest';
import { prorateCents } from '../../src/pricing/prorate';

describe('prorateCents (src/pricing/prorate.ts lines 8-11)', () => {
  describe('line 8: days <= 0 early return', () => {
    it('returns 0 when days is negative', () => {
      expect(prorateCents(1000, 5, -1)).toBe(0);
      expect(prorateCents(1000, 5, -7)).toBe(0);
      expect(prorateCents(1000, 1, -100)).toBe(0);
    });

    it('returns 0 on the exact boundary days = 0', () => {
      expect(prorateCents(1000, 5, 0)).toBe(0);
      expect(prorateCents(-1000, 5, 0)).toBe(0);
      expect(prorateCents(0, 5, 0)).toBe(0);
    });

    it('does not treat days = 1 as non-positive', () => {
      expect(prorateCents(1000, 1, 1)).toBe(1000);
    });
  });

  describe('line 9: usedDays <= 0 early return', () => {
    it('returns 0 when usedDays is negative', () => {
      expect(prorateCents(1000, -1, 10)).toBe(0);
      expect(prorateCents(1000, -10, 10)).toBe(0);
      expect(prorateCents(1000, -0.5, 10)).toBe(0);
    });

    it('returns +0 on the exact boundary usedDays = 0', () => {
      expect(prorateCents(1000, 0, 10)).toBe(0);
      expect(prorateCents(-1000, 0, 10)).toBe(0);
    });

    it('does not treat usedDays = 1 as non-positive', () => {
      expect(prorateCents(1000, 1, 10)).toBe(100);
    });
  });

  describe('line 10: usedDays >= days early return of totalCents', () => {
    it('returns totalCents when usedDays exceeds days', () => {
      expect(prorateCents(1000, 6, 5)).toBe(1000);
      expect(prorateCents(-500, 11, 10)).toBe(-500);
    });

    it('returns totalCents unchanged on the exact boundary usedDays = days', () => {
      expect(prorateCents(1000, 5, 5)).toBe(1000);
      expect(prorateCents(0, 3, 3)).toBe(0);
    });

    it('returns non-integer totalCents unchanged on the exact boundary usedDays = days', () => {
      expect(prorateCents(10.5, 7, 7)).toBe(10.5);
      expect(prorateCents(10.4, 3, 3)).toBe(10.4);
    });

    it('proceeds to proration at one day below the boundary (usedDays = days - 1)', () => {
      expect(prorateCents(1000, 4, 5)).toBe(800);
      expect(prorateCents(1000, 9, 10)).toBe(900);
    });
  });

  describe('line 11: rounded proportional proration', () => {
    it('multiplies before dividing and divides by days', () => {
      expect(prorateCents(1000, 2, 4)).toBe(500);
      expect(prorateCents(1000, 3, 5)).toBe(600);
    });

    it('rounds half up', () => {
      expect(prorateCents(1001, 1, 2)).toBe(501);
      expect(prorateCents(1000, 1, 3)).toBe(333);
      expect(prorateCents(1000, 1, 6)).toBe(167);
      expect(prorateCents(1000, 3, 7)).toBe(429);
    });

    it('returns 0 for zero totalCents on the proration path', () => {
      expect(prorateCents(0, 1, 3)).toBe(0);
      expect(prorateCents(0, 2, 5)).toBe(0);
    });
  });
});
