import { describe, expect, it } from 'vitest';
import { isSameCell } from '../../src/geometry/grid';

describe('isSameCell row/col equality boundary (grid.ts line 29)', () => {
  it('returns true for a cell exactly equal to itself', () => {
    const cell = { row: 3, col: 4 };
    expect(isSameCell(cell, { row: 3, col: 4 })).toBe(true);
  });

  it('returns true for equal negative coordinates', () => {
    expect(isSameCell({ row: -1, col: -2 }, { row: -1, col: -2 })).toBe(true);
  });

  it('returns false when row matches but col is one step below', () => {
    expect(isSameCell({ row: 3, col: 4 }, { row: 3, col: 3 })).toBe(false);
  });

  it('returns false when row matches but col is one step above', () => {
    expect(isSameCell({ row: 3, col: 4 }, { row: 3, col: 5 })).toBe(false);
  });

  it('returns false when col matches but row is one step below', () => {
    expect(isSameCell({ row: 3, col: 4 }, { row: 2, col: 4 })).toBe(false);
  });

  it('returns false when col matches but row is one step above', () => {
    expect(isSameCell({ row: 3, col: 4 }, { row: 4, col: 4 })).toBe(false);
  });

  it('returns false when both coordinates differ', () => {
    expect(isSameCell({ row: 0, col: 0 }, { row: 1, col: 1 })).toBe(false);
  });
});
