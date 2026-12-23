import { describe, expect, it } from 'vitest';
import { coneRadiusFromSlant } from '../../src/geometry/cone';

describe('coneRadiusFromSlant (src/geometry/cone.ts lines 22-23)', () => {
  it('returns null when slant is exactly zero (slant <= 0 boundary)', () => {
    expect(coneRadiusFromSlant(0, 3)).toBeNull();
  });

  it('returns null when slant is negative (below slant <= 0 boundary)', () => {
    expect(coneRadiusFromSlant(-1, 3)).toBeNull();
    expect(coneRadiusFromSlant(-0.01, 3)).toBeNull();
  });

  it('returns null when height is exactly zero (height <= 0 boundary)', () => {
    expect(coneRadiusFromSlant(5, 0)).toBeNull();
  });

  it('returns null when height is negative (below height <= 0 boundary)', () => {
    expect(coneRadiusFromSlant(5, -1)).toBeNull();
    expect(coneRadiusFromSlant(5, -0.01)).toBeNull();
  });

  it('returns null when height equals slant (height >= slant boundary)', () => {
    expect(coneRadiusFromSlant(5, 5)).toBeNull();
  });

  it('returns null when height exceeds slant (above height >= slant boundary)', () => {
    expect(coneRadiusFromSlant(5, 6)).toBeNull();
    expect(coneRadiusFromSlant(5, 5.001)).toBeNull();
  });

  it('returns null when slant and height are both non-positive', () => {
    expect(coneRadiusFromSlant(0, 0)).toBeNull();
    expect(coneRadiusFromSlant(-1, -1)).toBeNull();
    expect(coneRadiusFromSlant(-1, 0)).toBeNull();
  });

  it('computes the radius for positive height just below slant', () => {
    expect(coneRadiusFromSlant(5, 4.999)).toBe(0.1);
  });

  it('computes exact Pythagorean radii with 3-decimal rounding on line 23', () => {
    expect(coneRadiusFromSlant(5, 3)).toBe(4);
    expect(coneRadiusFromSlant(5, 4)).toBe(3);
    expect(coneRadiusFromSlant(13, 5)).toBe(12);
    expect(coneRadiusFromSlant(13, 12)).toBe(5);
  });

  it('rounds non-integer results to three decimal places', () => {
    expect(coneRadiusFromSlant(2, 1)).toBe(1.732);
    expect(coneRadiusFromSlant(5, 4.9)).toBe(0.995);
  });
});
