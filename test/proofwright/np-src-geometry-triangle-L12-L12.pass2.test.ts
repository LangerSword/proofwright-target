import { describe, expect, it } from 'vitest';
import { canFormTriangle } from '../../src/geometry/triangle';

describe('canFormTriangle (src/geometry/triangle.ts line 12)', () => {
  it('returns false when a is exactly 0 (a > 0 guard boundary)', () => {
    expect(canFormTriangle(0, 5, 5)).toBe(false);
  });

  it('returns false when b is exactly 0 (b > 0 guard boundary)', () => {
    expect(canFormTriangle(5, 0, 5)).toBe(false);
  });

  it('returns false when c is exactly 0 (c > 0 guard boundary)', () => {
    expect(canFormTriangle(5, 5, 0)).toBe(false);
  });

  it('returns true for strictly positive sides satisfying the triangle inequality', () => {
    expect(canFormTriangle(1, 1, 1)).toBe(true);
    expect(canFormTriangle(3, 4, 5)).toBe(true);
  });

  it('returns false when a + b equals c exactly (a + b > c guard boundary)', () => {
    expect(canFormTriangle(1, 2, 3)).toBe(false);
    expect(canFormTriangle(5, 5, 10)).toBe(false);
  });

  it('returns false when a + c equals b exactly (a + c > b guard boundary)', () => {
    expect(canFormTriangle(2, 5, 3)).toBe(false);
    expect(canFormTriangle(5, 10, 5)).toBe(false);
  });

  it('returns false when b + c equals a exactly (b + c > a guard boundary)', () => {
    expect(canFormTriangle(3, 1, 2)).toBe(false);
    expect(canFormTriangle(10, 5, 5)).toBe(false);
  });

  it('returns true when a + b is strictly greater than c', () => {
    expect(canFormTriangle(1, 3, 3)).toBe(true);
    expect(canFormTriangle(5, 6, 10)).toBe(true);
  });

  it('returns false for negative or zero sides on any position', () => {
    expect(canFormTriangle(-1, 5, 5)).toBe(false);
    expect(canFormTriangle(5, -1, 5)).toBe(false);
    expect(canFormTriangle(5, 5, -1)).toBe(false);
    expect(canFormTriangle(0, 0, 0)).toBe(false);
  });

  it('returns false when one side exceeds the sum of the other two', () => {
    expect(canFormTriangle(10, 1, 1)).toBe(false);
    expect(canFormTriangle(1, 10, 1)).toBe(false);
    expect(canFormTriangle(1, 1, 10)).toBe(false);
  });
});
