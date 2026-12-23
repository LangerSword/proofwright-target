import { describe, expect, it } from 'vitest';
import { isLongitudeBoundary } from '../../src/validators/longitude';

describe('isLongitudeBoundary (src/validators/longitude.ts line 30)', () => {
  it('returns true exactly at the minimum boundary -180', () => {
    expect(isLongitudeBoundary(-180)).toBe(true);
  });

  it('returns false at min+1 (-179) and min-1 (-181)', () => {
    expect(isLongitudeBoundary(-179)).toBe(false);
    expect(isLongitudeBoundary(-181)).toBe(false);
  });

  it('returns true exactly at the maximum boundary 180', () => {
    expect(isLongitudeBoundary(180)).toBe(true);
  });

  it('returns false at max-1 (179) and max+1 (181)', () => {
    expect(isLongitudeBoundary(179)).toBe(false);
    expect(isLongitudeBoundary(181)).toBe(false);
  });

  it('returns false for interior and out-of-range values', () => {
    expect(isLongitudeBoundary(0)).toBe(false);
    expect(isLongitudeBoundary(-0)).toBe(false);
    expect(isLongitudeBoundary(90)).toBe(false);
    expect(isLongitudeBoundary(-90)).toBe(false);
    expect(isLongitudeBoundary(360)).toBe(false);
    expect(isLongitudeBoundary(-360)).toBe(false);
  });

  it('returns false for non-finite values, including NaN and infinities', () => {
    expect(isLongitudeBoundary(Number.NaN)).toBe(false);
    expect(isLongitudeBoundary(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isLongitudeBoundary(Number.NEGATIVE_INFINITY)).toBe(false);
  });

  it('returns false for fractional values adjacent to each boundary', () => {
    expect(isLongitudeBoundary(-180.001)).toBe(false);
    expect(isLongitudeBoundary(-179.999)).toBe(false);
    expect(isLongitudeBoundary(179.999)).toBe(false);
    expect(isLongitudeBoundary(180.001)).toBe(false);
  });
});
