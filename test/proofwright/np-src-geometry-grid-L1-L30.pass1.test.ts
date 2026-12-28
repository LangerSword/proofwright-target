import { describe, expect, it } from 'vitest';
import {
  gridDiagonalDistance,
  gridDistance,
  gridNeighbors,
  isGridAdjacent,
  isInsideGrid,
  isSameCell,
} from '../../src/geometry/grid';

describe('grid helpers (src/geometry/grid.ts lines 1-30)', () => {
  it('gridDistance is Manhattan and symmetric', () => {
    expect(gridDistance({ row: 0, col: 0 }, { row: 0, col: 0 })).toBe(0);
    expect(gridDistance({ row: 0, col: 0 }, { row: 3, col: 4 })).toBe(7);
    expect(gridDistance({ row: 3, col: 4 }, { row: 0, col: 0 })).toBe(7);
    expect(gridDistance({ row: -1, col: 2 }, { row: 2, col: -3 })).toBe(8);
  });

  it('isGridAdjacent is exactly distance 1', () => {
    expect(isGridAdjacent({ row: 1, col: 1 }, { row: 1, col: 2 })).toBe(true);
    expect(isGridAdjacent({ row: 1, col: 1 }, { row: 2, col: 1 })).toBe(true);
    expect(isGridAdjacent({ row: 1, col: 1 }, { row: 2, col: 2 })).toBe(false); // diagonal
    expect(isGridAdjacent({ row: 1, col: 1 }, { row: 1, col: 1 })).toBe(false);
  });

  it('gridNeighbors returns the four orthogonal neighbors in order', () => {
    expect(gridNeighbors({ row: 1, col: 2 })).toEqual([
      { row: 0, col: 2 },
      { row: 2, col: 2 },
      { row: 1, col: 1 },
      { row: 1, col: 3 },
    ]);
    // no bounds clamping at the edges
    expect(gridNeighbors({ row: 0, col: 0 })[0]).toEqual({ row: -1, col: 0 });
  });

  it('isInsideGrid is inclusive of the far corner and exclusive of one past it', () => {
    expect(isInsideGrid(0, 0, 3, 4)).toBe(true);
    expect(isInsideGrid(2, 3, 3, 4)).toBe(true);
    expect(isInsideGrid(-1, 0, 3, 4)).toBe(false);
    expect(isInsideGrid(3, 0, 3, 4)).toBe(false);
    expect(isInsideGrid(0, 4, 3, 4)).toBe(false);
  });

  it('gridDiagonalDistance is Chebyshev and isSameCell compares both coordinates', () => {
    expect(gridDiagonalDistance({ row: 0, col: 0 }, { row: 3, col: 4 })).toBe(4);
    expect(gridDiagonalDistance({ row: 5, col: 5 }, { row: 5, col: 5 })).toBe(0);
    expect(isSameCell({ row: 1, col: 2 }, { row: 1, col: 2 })).toBe(true);
    expect(isSameCell({ row: 1, col: 2 }, { row: 1, col: 3 })).toBe(false);
  });
});
