import { describe, expect, it } from 'vitest';
import { isOrigin } from '../../src/geometry/point';

// Target source: src/geometry/point.ts
// Uncovered line 18 (verbatim):
//   return point.x === 0 && point.y === 0;
// Exported symbol: isOrigin(point: Point): boolean
// Parameters feeding the condition: point.x (number), point.y (number)

describe('isOrigin (src/geometry/point.ts line 18: point.x === 0 && point.y === 0)', () => {
  it('returns true for point.x = 0 and point.y = 0 (both branches true)', () => {
    expect(isOrigin({ x: 0, y: 0 })).toBe(true);
  });

  it('returns false for point.x = 0 and point.y = 1 (left-true/right-false: kills && -> ||)', () => {
    expect(isOrigin({ x: 0, y: 1 })).toBe(false);
  });

  it('returns false for point.x = 1 and point.y = 0 (left-false/right-true: kills && -> ||)', () => {
    expect(isOrigin({ x: 1, y: 0 })).toBe(false);
  });

  it('returns false for point.x = 1 and point.y = 1 (both branches false)', () => {
    expect(isOrigin({ x: 1, y: 1 })).toBe(false);
  });

  it('returns true for -0 threshold-neighbor point.x = -0 and point.y = 0 (=== 0 matches -0)', () => {
    expect(isOrigin({ x: -0, y: 0 })).toBe(true);
  });

  it('returns false one step negative point.x = -0.001 and point.y = 0 (nearest adjacent unequal x)', () => {
    expect(isOrigin({ x: -0.001, y: 0 })).toBe(false);
  });

  it('returns false one step positive point.x = 0.001 and point.y = 0 (nearest adjacent unequal x)', () => {
    expect(isOrigin({ x: 0.001, y: 0 })).toBe(false);
  });

  it('returns false point.x = 0 and point.y = -0.001 (nearest adjacent unequal y)', () => {
    expect(isOrigin({ x: 0, y: -0.001 })).toBe(false);
  });

  it('returns false point.x = 0 and point.y = 0.001 (nearest adjacent unequal y)', () => {
    expect(isOrigin({ x: 0, y: 0.001 })).toBe(false);
  });

  it('returns false for negative coordinates point.x = -1 and point.y = -1', () => {
    expect(isOrigin({ x: -1, y: -1 })).toBe(false);
  });

  it('returns false for positive large coordinates point.x = 1e9 and point.y = 1e9', () => {
    expect(isOrigin({ x: 1e9, y: 1e9 })).toBe(false);
  });

  it('returns false for point.x = 0 and point.y = 1e-12 (strict equality rejects tiny non-zero y)', () => {
    expect(isOrigin({ x: 0, y: 1e-12 })).toBe(false);
  });

  it('returns false for NaN coordinates point.x = NaN and point.y = 0', () => {
    expect(isOrigin({ x: NaN, y: 0 })).toBe(false);
  });
});
