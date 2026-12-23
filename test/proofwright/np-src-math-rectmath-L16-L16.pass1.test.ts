import { describe, expect, it } from 'vitest';
import { rectsOverlap, type Rect } from '../../src/math/rectMath';

const rect = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height });

describe('rectsOverlap (src/math/rectMath.ts line 16)', () => {
  it('returns true for overlapping rectangles (all four clauses true)', () => {
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(5, 5, 10, 10))).toBe(true);
    expect(rectsOverlap(rect(0, 0, 4, 4), rect(1, 1, 4, 4))).toBe(true);
  });

  it('returns true for identical rectangles', () => {
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(0, 0, 10, 10))).toBe(true);
  });

  it('returns false when edges touch exactly (boundary: strict < vs <=)', () => {
    // a.x === b.x + b.width
    expect(rectsOverlap(rect(10, 0, 10, 10), rect(0, 0, 10, 10))).toBe(false);
    // b.x === a.x + a.width
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(10, 0, 10, 10))).toBe(false);
    // a.y === b.y + b.height
    expect(rectsOverlap(rect(0, 10, 10, 10), rect(0, 0, 10, 10))).toBe(false);
    // b.y === a.y + a.height
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(0, 10, 10, 10))).toBe(false);
  });

  it('returns true when overlapping by one unit just past the boundary', () => {
    // a.x < b.x + b.width holds by 1
    expect(rectsOverlap(rect(9, 0, 10, 10), rect(0, 0, 10, 10))).toBe(true);
    // b.x < a.x + a.width holds by 1
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(9, 0, 10, 10))).toBe(true);
    // a.y < b.y + b.height holds by 1
    expect(rectsOverlap(rect(0, 9, 10, 10), rect(0, 0, 10, 10))).toBe(true);
    // b.y < a.y + a.height holds by 1
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(0, 9, 10, 10))).toBe(true);
  });

  it('returns false when separated horizontally (either x clause alone fails)', () => {
    // clause 1 fails: a.x >= b.x + b.width, other clauses hold
    expect(rectsOverlap(rect(20, 0, 10, 10), rect(0, 0, 10, 10))).toBe(false);
    // clause 2 fails: b.x >= a.x + a.width
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(20, 0, 10, 10))).toBe(false);
  });

  it('returns false when separated vertically (either y clause alone fails)', () => {
    // clause 3 fails: a.y >= b.y + b.height, x clauses hold
    expect(rectsOverlap(rect(0, 20, 10, 10), rect(0, 0, 10, 10))).toBe(false);
    // clause 4 fails: b.y >= a.y + a.height
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(0, 20, 10, 10))).toBe(false);
  });

  it('handles zero-width and zero-height rectangles using strict comparisons', () => {
    // zero-width line strictly inside the other rect: all four clauses hold
    expect(rectsOverlap(rect(5, 5, 0, 10), rect(0, 0, 10, 10))).toBe(true);
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(5, 5, 0, 10))).toBe(true);
    // zero-width line on the left/top edge: b.x < a.x + a.width fails (0 < 0)
    expect(rectsOverlap(rect(0, 5, 0, 10), rect(0, 0, 10, 10))).toBe(false);
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(0, 5, 0, 10))).toBe(false);
    // zero-width line on the right edge: a.x < b.x + b.width fails (10 < 10)
    expect(rectsOverlap(rect(10, 5, 0, 10), rect(0, 0, 10, 10))).toBe(false);
    // zero-height line strictly inside: all four clauses hold
    expect(rectsOverlap(rect(5, 5, 10, 0), rect(0, 0, 10, 10))).toBe(true);
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(5, 5, 10, 0))).toBe(true);
    // zero-height line on the top/bottom edge: strict < fails
    expect(rectsOverlap(rect(5, 0, 10, 0), rect(0, 0, 10, 10))).toBe(false);
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(5, 10, 10, 0))).toBe(false);
  });

  it('is symmetric for overlapping and touching rectangles', () => {
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(5, 5, 10, 10))).toBe(true);
    expect(rectsOverlap(rect(5, 5, 10, 10), rect(0, 0, 10, 10))).toBe(true);
    expect(rectsOverlap(rect(0, 0, 10, 10), rect(10, 10, 10, 10))).toBe(false);
    expect(rectsOverlap(rect(10, 10, 10, 10), rect(0, 0, 10, 10))).toBe(false);
  });
});
