import { describe, expect, it } from 'vitest';
import { isOpacityBoundary } from '../../src/validators/opacity';

describe('isOpacityBoundary (src/validators/opacity.ts line 30)', () => {
  it('returns true at the OPACITY_MIN boundary (0)', () => {
    expect(isOpacityBoundary(0)).toBe(true);
  });

  it('returns true at the OPACITY_MAX boundary (1)', () => {
    expect(isOpacityBoundary(1)).toBe(true);
  });

  it('returns false just inside and outside both boundaries', () => {
    expect(isOpacityBoundary(0.0001)).toBe(false);
    expect(isOpacityBoundary(-0.0001)).toBe(false);
    expect(isOpacityBoundary(0.9999)).toBe(false);
    expect(isOpacityBoundary(1.0001)).toBe(false);
  });

  it('returns false for interior and out-of-range values', () => {
    expect(isOpacityBoundary(0.25)).toBe(false);
    expect(isOpacityBoundary(0.5)).toBe(false);
    expect(isOpacityBoundary(0.75)).toBe(false);
    expect(isOpacityBoundary(-1)).toBe(false);
    expect(isOpacityBoundary(2)).toBe(false);
  });

  it('returns false for non-finite values', () => {
    expect(isOpacityBoundary(NaN)).toBe(false);
    expect(isOpacityBoundary(Infinity)).toBe(false);
    expect(isOpacityBoundary(-Infinity)).toBe(false);
  });
});
