import { describe, expect, it } from 'vitest';
import { centroid } from '../../src/geometry/polygon';

describe('centroid (src/geometry/polygon.ts lines 33-36)', () => {
  it('returns null for an empty point list (points.length === 0 boundary)', () => {
    expect(centroid([])).toBeNull();
  });

  it('returns the exact single point for a one-element list', () => {
    expect(centroid([{ x: 4, y: -7 }])).toEqual({ x: 4, y: -7 });
  });

  it('averages x and y independently across a rectangle', () => {
    const points = [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 2 },
      { x: 0, y: 2 },
    ];
    expect(centroid(points)).toEqual({ x: 2, y: 1 });
  });

  it('computes exact fractional coordinates and handles negative values', () => {
    const points = [
      { x: -1, y: 3 },
      { x: 2, y: -3 },
      { x: 2, y: 0 },
    ];
    expect(centroid(points)).toEqual({ x: 1, y: 0 });
  });

  it('returns the exact midpoint for two points', () => {
    expect(centroid([{ x: 1, y: 1 }, { x: 2, y: 4 }])).toEqual({ x: 1.5, y: 2.5 });
  });

  it('does not mutate the input point list', () => {
    const points = [{ x: 1, y: 2 }, { x: 3, y: 4 }];
    expect(centroid(points)).toEqual({ x: 2, y: 3 });
    expect(points).toEqual([{ x: 1, y: 2 }, { x: 3, y: 4 }]);
  });
});
