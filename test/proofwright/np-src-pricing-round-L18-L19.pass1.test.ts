import { describe, expect, it } from 'vitest';
import { roundToNearest } from '../../src/pricing/round';

describe('roundToNearest (src/pricing/round.ts lines 18-19)', () => {
  it('throws RangeError with the exact message when step is negative', () => {
    expect(() => roundToNearest(10, -1)).toThrow(new RangeError('step must be positive'));
    expect(() => roundToNearest(10, -0.5)).toThrow(new RangeError('step must be positive'));
    expect(() => roundToNearest(0, -2)).toThrow(new RangeError('step must be positive'));
  });

  it('throws at the zero step boundary (step <= 0 true for zero)', () => {
    expect(() => roundToNearest(10, 0)).toThrow(new RangeError('step must be positive'));
    expect(() => roundToNearest(0, 0)).toThrow(new RangeError('step must be positive'));
    expect(() => roundToNearest(-10, 0)).toThrow(new RangeError('step must be positive'));
  });

  it('throws for negative zero step because -0 <= 0', () => {
    expect(() => roundToNearest(10, -0)).toThrow(new RangeError('step must be positive'));
  });

  it('accepts the smallest positive boundary step without throwing and returns an exact multiple', () => {
    expect(roundToNearest(10, 1)).toBe(10);
    expect(roundToNearest(10, 0.5)).toBe(10);
  });

  it('snaps to the nearest multiple for positive values with step 1', () => {
    expect(roundToNearest(0, 1)).toBe(0);
    expect(roundToNearest(2.49, 1)).toBe(2);
    expect(roundToNearest(2.5, 1)).toBe(3);
    expect(roundToNearest(2.51, 1)).toBe(3);
  });

  it('snaps to nearest multiple with non-unit steps', () => {
    expect(roundToNearest(12, 5)).toBe(10);
    expect(roundToNearest(12.5, 5)).toBe(15);
    expect(roundToNearest(13, 5)).toBe(15);
    expect(roundToNearest(0.2, 1)).toBe(0);
    expect(roundToNearest(0.6, 1)).toBe(1);
  });

  it('uses Math.round half-up toward +Infinity for fractional steps (exact binary values)', () => {
    expect(roundToNearest(3.25, 0.5)).toBe(3.5);
    expect(roundToNearest(3.75, 0.5)).toBe(4);
    expect(roundToNearest(1.5, 0.5)).toBe(1.5);
    expect(roundToNearest(1.375, 0.25)).toBe(1.5);
  });

  it('rounds negative halfway values toward +Infinity (Math.round semantics)', () => {
    expect(roundToNearest(-3.25, 0.5)).toBe(-3);
    expect(roundToNearest(-3.75, 0.5)).toBe(-3.5);
    expect(roundToNearest(-2.5, 1)).toBe(-2);
    expect(roundToNearest(-2.51, 1)).toBe(-3);
  });
});
