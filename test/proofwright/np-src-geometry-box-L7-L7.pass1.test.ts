import { describe, expect, it } from 'vitest';
import { boxSurfaceArea } from '../../src/geometry/box';

describe('boxSurfaceArea guard at src/geometry/box.ts line 7 (length <= 0 || width <= 0 || height <= 0)', () => {
  it('returns 0 when length is the zero boundary', () => {
    expect(boxSurfaceArea(0, 2, 3)).toBe(0);
  });

  it('returns 0 when width is the zero boundary', () => {
    expect(boxSurfaceArea(2, 0, 3)).toBe(0);
  });

  it('returns 0 when height is the zero boundary', () => {
    expect(boxSurfaceArea(2, 3, 0)).toBe(0);
  });

  it('returns 0 just below zero and for strongly negative dims on each operand', () => {
    expect(boxSurfaceArea(-1, 2, 3)).toBe(0);
    expect(boxSurfaceArea(2, -1, 3)).toBe(0);
    expect(boxSurfaceArea(2, 3, -1)).toBe(0);
    expect(boxSurfaceArea(-5, -6, -7)).toBe(0);
  });

  it('returns non-zero just above zero on each operand (1x2x3 => 2*(2+3+6)=22)', () => {
    expect(boxSurfaceArea(1, 2, 3)).toBe(22);
    expect(boxSurfaceArea(2, 1, 3)).toBe(22);
    expect(boxSurfaceArea(2, 3, 1)).toBe(22);
  });

  it('computes rounded surface area for positive inputs', () => {
    expect(boxSurfaceArea(2.5, 1.5, 0.5)).toBe(11.5);
    expect(boxSurfaceArea(1, 1, 1)).toBe(6);
  });
});
