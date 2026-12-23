import { describe, expect, it } from 'vitest';
import { isCube } from '../../src/geometry/box';

describe('isCube (src/geometry/box.ts line 16)', () => {
  it('returns true only when length > 0 and all three dimensions are equal', () => {
    expect(isCube(1, 1, 1)).toBe(true);
    expect(isCube(5, 5, 5)).toBe(true);
  });

  it('rejects the length === 0 boundary even when all dimensions match', () => {
    expect(isCube(0, 0, 0)).toBe(false);
    expect(isCube(-0, -0, -0)).toBe(false);
  });

  it('rejects negative cubes via the length > 0 guard', () => {
    expect(isCube(-1, -1, -1)).toBe(false);
    expect(isCube(-2, -2, -2)).toBe(false);
  });

  it('rejects when length !== width alone (width === height still true)', () => {
    expect(isCube(2, 1, 1)).toBe(false);
    expect(isCube(0, 1, 1)).toBe(false);
  });

  it('rejects when width !== height alone (length === width still true)', () => {
    expect(isCube(1, 1, 2)).toBe(false);
    expect(isCube(2, 2, 1)).toBe(false);
  });

  it('rejects when length !== width and width !== height but length === height', () => {
    expect(isCube(1, 2, 1)).toBe(false);
    expect(isCube(2, 3, 2)).toBe(false);
  });

  it('rejects when all dimensions differ', () => {
    expect(isCube(1, 2, 3)).toBe(false);
    expect(isCube(3, 2, 1)).toBe(false);
  });
});
