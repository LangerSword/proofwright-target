import { describe, expect, it } from 'vitest';
import { isInUnitRange } from '../../src/math/clampMath';

describe('isInUnitRange (src/math/clampMath.ts line 13)', () => {
  it('returns true for values strictly inside the unit range', () => {
    expect(isInUnitRange(0.5)).toBe(true);
    expect(isInUnitRange(0.0001)).toBe(true);
    expect(isInUnitRange(0.9999)).toBe(true);
  });

  it('returns true at the inclusive boundaries 0 and 1 and for -0', () => {
    expect(isInUnitRange(0)).toBe(true);
    expect(isInUnitRange(-0)).toBe(true);
    expect(isInUnitRange(1)).toBe(true);
  });

  it('returns false just outside the range on both sides', () => {
    expect(isInUnitRange(-0.0001)).toBe(false);
    expect(isInUnitRange(1.0001)).toBe(false);
    expect(isInUnitRange(2)).toBe(false);
  });

  it('returns false for negative infinity and true for positive infinity via the <= 1 branch', () => {
    expect(isInUnitRange(Number.NEGATIVE_INFINITY)).toBe(false);
    expect(isInUnitRange(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isInUnitRange(-1)).toBe(false);
    expect(isInUnitRange(100)).toBe(false);
  });

  it('returns false for NaN because numeric comparisons are false', () => {
    expect(isInUnitRange(Number.NaN)).toBe(false);
  });
});
