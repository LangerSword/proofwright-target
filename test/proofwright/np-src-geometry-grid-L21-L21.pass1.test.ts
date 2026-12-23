import { describe, expect, it } from 'vitest';
import { isInsideGrid } from '../../src/geometry/grid';

describe('isInsideGrid (src/geometry/grid.ts line 21)', () => {
  it('returns true for the origin and the inclusive top-left boundary', () => {
    expect(isInsideGrid(0, 0, 3, 4)).toBe(true);
  });

  it('returns true for the inclusive bottom-right boundary (rows-1, cols-1)', () => {
    expect(isInsideGrid(2, 3, 3, 4)).toBe(true);
    expect(isInsideGrid(1, 2, 3, 4)).toBe(true);
  });

  it('rejects negative row alone while col is valid', () => {
    expect(isInsideGrid(-1, 0, 3, 4)).toBe(false);
    expect(isInsideGrid(-1, 2, 3, 4)).toBe(false);
  });

  it('rejects row == rows alone while col is valid', () => {
    expect(isInsideGrid(3, 0, 3, 4)).toBe(false);
    expect(isInsideGrid(3, 3, 3, 4)).toBe(false);
    expect(isInsideGrid(4, 0, 3, 4)).toBe(false);
  });

  it('rejects negative col alone while row is valid', () => {
    expect(isInsideGrid(0, -1, 3, 4)).toBe(false);
    expect(isInsideGrid(2, -1, 3, 4)).toBe(false);
  });

  it('rejects col == cols alone while row is valid', () => {
    expect(isInsideGrid(0, 4, 3, 4)).toBe(false);
    expect(isInsideGrid(2, 4, 3, 4)).toBe(false);
    expect(isInsideGrid(0, 5, 3, 4)).toBe(false);
  });

  it('returns false for empty grids (rows=0 or cols=0)', () => {
    expect(isInsideGrid(0, 0, 0, 4)).toBe(false);
    expect(isInsideGrid(0, 0, 3, 0)).toBe(false);
    expect(isInsideGrid(0, 0, 0, 0)).toBe(false);
  });

  it('returns false for a 1x1 grid except at (0, 0)', () => {
    expect(isInsideGrid(0, 0, 1, 1)).toBe(true);
    expect(isInsideGrid(0, 1, 1, 1)).toBe(false);
    expect(isInsideGrid(1, 0, 1, 1)).toBe(false);
    expect(isInsideGrid(-1, 0, 1, 1)).toBe(false);
    expect(isInsideGrid(0, -1, 1, 1)).toBe(false);
  });

  it('rejects when multiple conditions are false simultaneously', () => {
    expect(isInsideGrid(-1, -1, 3, 4)).toBe(false);
    expect(isInsideGrid(3, 4, 3, 4)).toBe(false);
  });
});
