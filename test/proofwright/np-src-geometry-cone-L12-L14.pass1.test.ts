import { describe, expect, it } from 'vitest';
import { coneSurfaceArea } from '../../src/geometry/cone';

describe('coneSurfaceArea (src/geometry/cone.ts lines 12-14)', () => {
  it('returns 0 when radius is zero with positive height (left side of ||)', () => {
    expect(coneSurfaceArea(0, 5)).toBe(0);
  });

  it('returns 0 when radius is negative with positive height (left side of ||)', () => {
    expect(coneSurfaceArea(-1, 5)).toBe(0);
    expect(coneSurfaceArea(-0.01, 5)).toBe(0);
  });

  it('returns 0 when radius is positive and height is zero (right side of ||)', () => {
    expect(coneSurfaceArea(5, 0)).toBe(0);
  });

  it('returns 0 when radius is positive and height is negative (right side of ||)', () => {
    expect(coneSurfaceArea(5, -1)).toBe(0);
    expect(coneSurfaceArea(5, -0.01)).toBe(0);
  });

  it('returns 0 when both radius and height are non-positive', () => {
    expect(coneSurfaceArea(0, 0)).toBe(0);
    expect(coneSurfaceArea(-1, -1)).toBe(0);
  });

  it('treats negative zero radius as non-positive', () => {
    expect(coneSurfaceArea(-0, 5)).toBe(0);
  });

  it('handles the smallest positive radius and height above the boundary (epsilon)', () => {
    // radius = EPSILON: slant rounds to 1, pi * EPSILON * (EPSILON + 1) ~ 6.98e-16 -> 0
    expect(coneSurfaceArea(Number.EPSILON, 1)).toBe(0);
    // height = EPSILON: slant rounds to 1, pi * 1 * (1 + 1) = 6.283185... -> 6.28
    expect(coneSurfaceArea(1, Number.EPSILON)).toBe(6.28);
    // both EPSILON: slant = 0.001, pi * EPSILON * (EPSILON + 0.001) ~ 6.98e-19 -> 0
    expect(coneSurfaceArea(Number.EPSILON, Number.EPSILON)).toBe(0);
  });

  it('computes surface area via slant height and rounds to two decimals (lines 13-14)', () => {
    // slant = round(sqrt(1^2 + 1^2) * 1000) / 1000 = 1.414
    // pi * 1 * (1 + 1.414) = 7.58407... -> 7.58
    expect(coneSurfaceArea(1, 1)).toBe(7.58);
  });

  it('produces exact integer slant for 3-4-5 triangle', () => {
    // slant = 5, pi * 3 * 8 = 75.398223... -> 75.4
    expect(coneSurfaceArea(3, 4)).toBe(75.4);
  });

  it('produces exact integer slant for 5-12-13 triangle', () => {
    // slant = 13, pi * 5 * 18 = 282.743338... -> 282.74
    expect(coneSurfaceArea(5, 12)).toBe(282.74);
  });

  it('rounds half up (not floor) on a value above .715 (kills truncation)', () => {
    // slant = 25, pi * 7 * 32 = 703.716754... -> 703.72 (floor/trunc would give 703.71)
    expect(coneSurfaceArea(7, 24)).toBe(703.72);
  });

  it('handles fractional radius and height', () => {
    // slant = 2.915, pi * 1.5 * (1.5 + 2.915) = 20.8097... -> 20.81
    expect(coneSurfaceArea(1.5, 2.5)).toBe(20.81);
    // slant = 1.118, pi * 0.5 * (0.5 + 1.118) = 2.541... -> 2.54
    expect(coneSurfaceArea(0.5, 1)).toBe(2.54);
  });

  it('handles large inputs consistently', () => {
    // slant = 141.421, pi * 100 * 241.421 = 75844.64...
    expect(coneSurfaceArea(100, 100)).toBe(75844.64);
  });

  it('covers small height with large radius', () => {
    // slant = 3.162, pi * 3 * (3 + 3.162) = 58.08...
    expect(coneSurfaceArea(3, 1)).toBe(58.08);
  });
});
