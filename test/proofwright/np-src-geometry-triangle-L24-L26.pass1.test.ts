import { describe, expect, it } from 'vitest';
import { isRightTriangle } from '../../src/geometry/triangle';

describe('isRightTriangle (src/geometry/triangle.ts lines 24-26)', () => {
  it('returns false when the shortest side is 0, even if the other two are equal (guard boundary)', () => {
    expect(isRightTriangle(0, 3, 3)).toBe(false);
    expect(isRightTriangle(3, 0, 3)).toBe(false);
    expect(isRightTriangle(3, 3, 0)).toBe(false);
    expect(isRightTriangle(0, 0, 0)).toBe(false);
  });

  it('returns false when the shortest side is negative', () => {
    expect(isRightTriangle(-3, 0, 3)).toBe(false);
    expect(isRightTriangle(-3, 4, 5)).toBe(false);
    expect(isRightTriangle(3, -4, 5)).toBe(false);
    expect(isRightTriangle(-1, -1, -1)).toBe(false);
  });

  it('returns true for exact Pythagorean triples in the sorted order', () => {
    expect(isRightTriangle(3, 4, 5)).toBe(true);
    expect(isRightTriangle(6, 8, 10)).toBe(true);
    expect(isRightTriangle(5, 12, 13)).toBe(true);
  });

  it('sorts the sides so the largest is always treated as the hypotenuse', () => {
    expect(isRightTriangle(5, 3, 4)).toBe(true);
    expect(isRightTriangle(4, 5, 3)).toBe(true);
    expect(isRightTriangle(5, 4, 3)).toBe(true);
    expect(isRightTriangle(10, 6, 8)).toBe(true);
  });

  it('returns false for non-right triangles with sides just off the hypotenuse', () => {
    expect(isRightTriangle(3, 4, 5.0001)).toBe(false);
    expect(isRightTriangle(3, 4, 4.9999)).toBe(false);
    expect(isRightTriangle(4, 5, 4)).toBe(false);
    expect(isRightTriangle(2, 3, 4)).toBe(false);
  });

  it('returns false for degenerate collinear sums and equilateral triangles', () => {
    expect(isRightTriangle(1, 2, 3)).toBe(false);
    expect(isRightTriangle(1, 1, 1)).toBe(false);
    expect(isRightTriangle(3, 3, 3)).toBe(false);
  });

  it('accepts floating-point right triangles inside the 1e-9 tolerance', () => {
    expect(isRightTriangle(0.03, 0.04, 0.05)).toBe(true);
    expect(isRightTriangle(1, 1, Math.SQRT2)).toBe(true);
    expect(isRightTriangle(1, 1, 1.414213562373095)).toBe(true);
  });

  it('uses the absolute difference so both small positive and small negative gaps pass', () => {
    // 1 + 1 - (1.414213562373095)^2 is a small positive gap
    const gapPositive = 1 ** 2 + 1 ** 2 - 1.414213562373095 ** 2;
    expect(gapPositive).toBeGreaterThan(0);
    expect(isRightTriangle(1, 1, 1.414213562373095)).toBe(true);

    // 1 + 1 - (Math.SQRT2)^2 is a small negative gap
    const gapNegative = 1 ** 2 + 1 ** 2 - Math.SQRT2 ** 2;
    expect(gapNegative).toBeLessThan(0);
    expect(isRightTriangle(1, 1, Math.SQRT2)).toBe(true);
  });

  it('rejects a gap that exceeds the 1e-9 tolerance', () => {
    // 3^2 + 4^2 - 5^2 = 0; perturb one side to create a gap well above 1e-9
    expect(isRightTriangle(3, 4, 5 + 1e-6)).toBe(false);
    expect(isRightTriangle(3, 4, 5 - 1e-6)).toBe(false);
    expect(isRightTriangle(3, 4, 5 + 1e-4)).toBe(false);
  });
});
