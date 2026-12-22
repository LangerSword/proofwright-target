import { describe, expect, it } from 'vitest';
import { isAxisAlignedBox } from '../../src/geometry/polygon';

describe('isAxisAlignedBox (src/geometry/polygon.ts lines 26-29)', () => {
  it('returns false when points.length is below 4 (3 points)', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 1, y: 1 },
      ]),
    ).toBe(false);
  });

  it('returns false when points.length is above 4 (5 points)', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 1, y: 1 },
        { x: 0, y: 1 },
        { x: 0, y: 0 },
      ]),
    ).toBe(false);
  });

  it('returns false for an empty array', () => {
    expect(isAxisAlignedBox([])).toBe(false);
  });

  it('returns true for a 4-point axis-aligned box with exactly 2 distinct x and 2 distinct y', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 4, y: 3 },
        { x: 0, y: 3 },
      ]),
    ).toBe(true);
  });

  it('returns false when xs.size === 2 but ys.size === 1 (second && operand false)', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 5 },
        { x: 4, y: 5 },
        { x: 4, y: 5 },
        { x: 0, y: 5 },
      ]),
    ).toBe(false);
  });

  it('returns false when xs.size === 1 and ys.size === 2 (first && operand false)', () => {
    expect(
      isAxisAlignedBox([
        { x: 2, y: 0 },
        { x: 2, y: 4 },
        { x: 2, y: 4 },
        { x: 2, y: 0 },
      ]),
    ).toBe(false);
  });

  it('returns false when xs.size > 2 and ys.size === 2 (comparison boundary 3 for xs)', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 1 },
        { x: 0, y: 1 },
      ]),
    ).toBe(false);
  });

  it('returns false when xs.size === 2 and ys.size > 2 (comparison boundary 3 for ys)', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 0, y: 1 },
      ]),
    ).toBe(false);
  });

  it('returns false when xs.size === 1 and ys.size === 1 (both operands false)', () => {
    expect(
      isAxisAlignedBox([
        { x: 7, y: -7 },
        { x: 7, y: -7 },
        { x: 7, y: -7 },
        { x: 7, y: -7 },
      ]),
    ).toBe(false);
  });

  it('is order-independent and handles negative and fractional coordinates', () => {
    expect(
      isAxisAlignedBox([
        { x: 1.5, y: 2.5 },
        { x: -1.5, y: 2.5 },
        { x: 1.5, y: -2.5 },
        { x: -1.5, y: -2.5 },
      ]),
    ).toBe(true);
  });

  it('accepts a rectangle with repeated corner points (4 points, still 2 distinct x and 2 distinct y)', () => {
    expect(
      isAxisAlignedBox([
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 10, y: 7 },
        { x: 10, y: 7 },
      ]),
    ).toBe(true);
  });
});
