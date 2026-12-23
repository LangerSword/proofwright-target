import { describe, expect, it } from 'vitest';
import { canFormTriangle } from '../../src/geometry/triangle';

describe('canFormTriangle (src/geometry/triangle.ts line 12)', () => {
  it('returns true for a valid triangle', () => {
    expect(canFormTriangle(3, 4, 5)).toBe(true);
    expect(canFormTriangle(1, 1, 1)).toBe(true);
  });

  it('requires a > 0, b > 0 and c > 0 (0 is rejected, positive accepted)', () => {
    expect(canFormTriangle(0, 2, 2)).toBe(false);
    expect(canFormTriangle(2, 0, 2)).toBe(false);
    expect(canFormTriangle(2, 2, 0)).toBe(false);
    expect(canFormTriangle(-1, 2, 2)).toBe(false);
    expect(canFormTriangle(2, -1, 2)).toBe(false);
    expect(canFormTriangle(2, 2, -1)).toBe(false);
    expect(canFormTriangle(1, 2, 2)).toBe(true);
    expect(canFormTriangle(2, 1, 2)).toBe(true);
    expect(canFormTriangle(2, 2, 1)).toBe(true);
  });

  it('requires a + b > c, failing on the exact equality boundary and passing just above it', () => {
    expect(canFormTriangle(1, 2, 3)).toBe(false);
    expect(canFormTriangle(2, 3, 5)).toBe(false);
    expect(canFormTriangle(2, 3, 4.99)).toBe(true);
    expect(canFormTriangle(3, 4, 5)).toBe(true);
  });

  it('requires a + c > b, failing on the exact equality boundary and passing just above it', () => {
    expect(canFormTriangle(1, 3, 2)).toBe(false);
    expect(canFormTriangle(2, 5, 3)).toBe(false);
    expect(canFormTriangle(2, 4.99, 3)).toBe(true);
    expect(canFormTriangle(3, 5, 4)).toBe(true);
  });

  it('requires b + c > a, failing on the exact equality boundary and passing just above it', () => {
    expect(canFormTriangle(3, 1, 2)).toBe(false);
    expect(canFormTriangle(5, 2, 3)).toBe(false);
    expect(canFormTriangle(4.99, 2, 3)).toBe(true);
    expect(canFormTriangle(5, 3, 4)).toBe(true);
  });

  it('only rejects the single violated inequality when the other two hold', () => {
    expect(canFormTriangle(5, 3, 2)).toBe(false);
    expect(canFormTriangle(3, 2, 5)).toBe(false);
    expect(canFormTriangle(5, 4, 2)).toBe(true);
  });
});
