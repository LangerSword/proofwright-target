import { describe, expect, it } from 'vitest';
import { refundCents } from '../../src/pricing/prorate';

// Target: src/pricing/prorate.ts lines 20-22
// 20: if (feePercent < 0 || feePercent > 100) throw new RangeError('feePercent out of range');
// 21: const remaining = remainingCents(totalCents, usedDays, days);
// 22: return Math.round(remaining * (1 - feePercent / 100));
describe('refundCents (src/pricing/prorate.ts lines 20-22)', () => {
  describe('line 20: feePercent range guard', () => {
    it('throws exact RangeError when feePercent is one step below 0 (-0.01)', () => {
      expect(() => refundCents(1000, 10, 20, -0.01)).toThrow(
        new RangeError('feePercent out of range'),
      );
    });

    it('throws exact RangeError for feePercent = -1 (left side alone)', () => {
      expect(() => refundCents(1000, 10, 20, -1)).toThrow(
        new RangeError('feePercent out of range'),
      );
    });

    it('accepts feePercent exactly at the 0 boundary', () => {
      expect(refundCents(1000, 10, 20, 0)).toBe(500);
    });

    it('accepts feePercent exactly at the 100 boundary', () => {
      expect(refundCents(1000, 10, 20, 100)).toBe(0);
    });

    it('throws exact RangeError when feePercent is one step above 100 (100.01)', () => {
      expect(() => refundCents(1000, 10, 20, 100.01)).toThrow(
        new RangeError('feePercent out of range'),
      );
    });

    it('throws exact RangeError for feePercent = 101 (right side alone)', () => {
      expect(() => refundCents(1000, 10, 20, 101)).toThrow(
        new RangeError('feePercent out of range'),
      );
    });

    it('does not throw when both guard conditions are false (feePercent = 50)', () => {
      // Which would fail if || were replaced by && (-1/101 would not throw).
      expect(refundCents(1000, 10, 20, 50)).toBe(250);
    });
  });

  describe('lines 21-22: remaining calculation and fee math', () => {
    it('computes remaining half at feePercent 0 for 1000 cents over 10/20 days', () => {
      expect(refundCents(1000, 10, 20, 0)).toBe(500);
    });

    it('applies 25 percent fee to 500 remaining cents as exactly 375', () => {
      expect(refundCents(1000, 10, 20, 25)).toBe(375);
    });

    it('applies 10 percent fee to 500 remaining cents as exactly 450', () => {
      expect(refundCents(1000, 10, 20, 10)).toBe(450);
    });

    it('returns 0 among remaining refund when usedDays equals days', () => {
      expect(refundCents(1000, 20, 20, 0)).toBe(0);
    });

    it('returns 0 when days is 0 because usedDays >= days counts as fully used', () => {
      expect(refundCents(1000, 0, 0, 10)).toBe(0);
      expect(refundCents(1000, 1, 0, 10)).toBe(0);
    });

    it('rounds the fee-adjusted remaining to the nearest cent (750 * 0.9 = 675; 999*... )', () => {
      // 1000 * (10/20) = 500 remaining; 500 * (1 - 33/100) = 335 exact
      expect(refundCents(1000, 10, 20, 33)).toBe(335);
      // remaining 999 - round(999*1/3)=999-333=666; 666 * 0.5 = 333 exact
      expect(refundCents(999, 1, 3, 50)).toBe(333);
      // remaining 500; 500 * (1 - 33.3/100) = 333.5 -> Math.round gives 334
      expect(refundCents(1000, 10, 20, 33.3)).toBe(334);
    });
  });
});
