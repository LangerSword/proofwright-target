import { describe, expect, it } from 'vitest';
import { isRightTriangle } from '../../src/geometry/triangle';

describe('isRightTriangle (src/geometry/triangle.ts lines 24-26)', () => {
  it('returns true for exact Pythagorean triples', () => {
    expect(isRightTriangle(3, 4, 5)).toBe(true);
    expect(isRightTriangle(5, 12, 13)).toBe(true);
    expect(isRightTriangle(6, 8, 10)).toBe(true);
  });

  it('returns false for non-right positive triangles', () => {
    expect(isRightTriangle(2, 3, 4)).toBe(false);
    expect(isRightTriangle(3, 4, 6)).toBe(false);
  });

  it('returns false when the smallest side is zero (exact line 25 boundary)', () => {
    expect(isRightTriangle(0, 3, 5)).toBe(false);
    expect(isRightTriangle(0, 4, 5)).toBe(false);
  });

  it('returns false when any side is negative', () => {
    expect(isRightTriangle(-1, 3, 5)).toBe(false);
    expect(isRightTriangle(3, -4, 5)).toBe(false);
    expect(isRightTriangle(3, 4, -5)).toBe(false);
  });

  it('returns true when the computed difference is just inside 1e-9', () => {
    expect(isRightTriangle(0.00001, 0.00002, 0.00003872983346207415)).toBe(true);
  });

  it('returns false when |a^2 + b^2 - c^2| is exactly 1e-9 (exact equality at line 26)', () => {
    const a = 0.00001;
    const b = 0.00002;
    const c = 0.00003872983346207417;
    const sides = [a, b, c].sort((x, y) => x - y);
    expect(sides[0] > 0).toBe(true);
    expect(Math.abs(sides[0] ** 2 + sides[1] ** 2 - sides[2] ** 2)).toBe(1e-9);
    expect(isRightTriangle(a, b, c)).toBe(false);
  });
});
