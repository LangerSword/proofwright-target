import { describe, expect, it } from 'vitest';
import { isWithinLerp } from '../../src/math/lerp';

describe('isWithinLerp (src/math/lerp.ts line 19)', () => {
  it('returns true exactly at the lower boundary t = 0', () => {
    expect(isWithinLerp(0)).toBe(true);
  });

  it('returns true just inside the lower boundary', () => {
    expect(isWithinLerp(0.0001)).toBe(true);
    expect(isWithinLerp(Number.MIN_VALUE)).toBe(true);
  });

  it('returns false just below the lower boundary', () => {
    expect(isWithinLerp(-0.0001)).toBe(false);
    expect(isWithinLerp(-1)).toBe(false);
    expect(isWithinLerp(-Infinity)).toBe(false);
  });

  it('returns true exactly at the upper boundary t = 1', () => {
    expect(isWithinLerp(1)).toBe(true);
  });

  it('returns true just inside the upper boundary', () => {
    expect(isWithinLerp(0.9999)).toBe(true);
    expect(isWithinLerp(0.5)).toBe(true);
  });

  it('returns false just above the upper boundary', () => {
    expect(isWithinLerp(1.0001)).toBe(false);
    expect(isWithinLerp(2)).toBe(false);
    expect(isWithinLerp(Infinity)).toBe(false);
  });

  it('returns false for NaN', () => {
    expect(isWithinLerp(NaN)).toBe(false);
  });
});
