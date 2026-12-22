import { describe, expect, it } from 'vitest';
import { interpolateY } from '../../src/geometry/line';

describe('interpolateY (src/geometry/line.ts lines 18-20)', () => {
  it('returns null for a vertical line where a.x === b.x (m === null true branch)', () => {
    expect(interpolateY({ x: 2, y: 3 }, { x: 2, y: 9 }, 5)).toBeNull();
    expect(interpolateY({ x: 0, y: 0 }, { x: 0, y: 10 }, 0)).toBeNull();
    expect(interpolateY({ x: -1, y: 7 }, { x: -1, y: -4 }, 100)).toBeNull();
  });

  it('returns null when both points share the same x and y', () => {
    expect(interpolateY({ x: 4, y: 4 }, { x: 4, y: 4 }, 4)).toBeNull();
  });

  it('computes a.y + m * (x - a.x) exactly for a positive integer slope', () => {
    // m = (11 - 2) / (4 - 1) = 3; result = 2 + 3 * (6 - 1) = 17
    expect(interpolateY({ x: 1, y: 2 }, { x: 4, y: 11 }, 6)).toBe(17);
  });

  it('returns a.y at the exact boundary x === a.x', () => {
    // m = 3; result = 2 + 3 * (1 - 1) = 2
    expect(interpolateY({ x: 1, y: 2 }, { x: 4, y: 11 }, 1)).toBe(2);
  });

  it('reproduces b.y at the exact boundary x === b.x', () => {
    // m = 3; result = 2 + 3 * (4 - 1) = 11
    expect(interpolateY({ x: 1, y: 2 }, { x: 4, y: 11 }, 4)).toBe(11);
  });

  it('handles a negative slope with exact fractional arithmetic', () => {
    // m = (1 - 5) / (2 - 0) = -2; result = 5 + (-2) * (3 - 0) = -1
    expect(interpolateY({ x: 0, y: 5 }, { x: 2, y: 1 }, 3)).toBe(-1);
  });

  it('handles an exact half slope', () => {
    // m = (3 - 1) / (4 - 0) = 0.5; result = 1 + 0.5 * (3 - 0) = 2.5
    expect(interpolateY({ x: 0, y: 1 }, { x: 4, y: 3 }, 3)).toBe(2.5);
  });

  it('returns the constant y for a horizontal line (m === 0)', () => {
    // m = 0; result = 4 + 0 * (10 - 1) = 4
    expect(interpolateY({ x: 1, y: 4 }, { x: 5, y: 4 }, 10)).toBe(4);
  });

  it('extrapolates left of a when x < a.x', () => {
    // m = 3; result = 2 + 3 * (-2 - 1) = 2 + 3 * (-3) = -7
    expect(interpolateY({ x: 1, y: 2 }, { x: 4, y: 11 }, -2)).toBe(-7);
  });
});
