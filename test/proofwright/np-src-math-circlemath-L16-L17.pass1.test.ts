import { describe, expect, it } from 'vitest';
import { circleSectorArea } from '../../src/math/circleMath';

describe('circleSectorArea (src/math/circleMath.ts lines 16-17)', () => {
  it('returns 0 when radius is negative (radius < 0 branch alone)', () => {
    expect(circleSectorArea(-1, 90)).toBe(0);
    expect(circleSectorArea(-0.01, 180)).toBe(0);
    expect(circleSectorArea(-100, 360)).toBe(0);
  });

  it('returns 0 when degrees is negative (degrees < 0 branch alone)', () => {
    expect(circleSectorArea(2, -1)).toBe(0);
    expect(circleSectorArea(2, -0.01)).toBe(0);
    expect(circleSectorArea(10, -180)).toBe(0);
  });

  it('returns 0 when degrees is greater than 360 (degrees > 360 branch alone)', () => {
    expect(circleSectorArea(2, 360.01)).toBe(0);
    expect(circleSectorArea(2, 361)).toBe(0);
    expect(circleSectorArea(2, 720)).toBe(0);
  });

  it('returns 0 when multiple guard conditions hold together', () => {
    expect(circleSectorArea(-1, -1)).toBe(0);
    expect(circleSectorArea(-1, 361)).toBe(0);
    expect(circleSectorArea(2, -1)).toBe(0);
  });

  it('treats radius 0 and degrees 0 as valid inputs on the pass-through path', () => {
    expect(circleSectorArea(0, 90)).toBe(0);
    expect(circleSectorArea(1, 0)).toBe(0);
    expect(circleSectorArea(0, 0)).toBe(0);
    expect(circleSectorArea(0, 360)).toBe(0);
  });

  it('accepts the exact boundary degrees=360 and computes the full-circle area', () => {
    expect(circleSectorArea(1, 360)).toBe(3.14);
    expect(circleSectorArea(2, 360)).toBe(12.57);
  });

  it('computes rounded sector areas for interior inputs', () => {
    expect(circleSectorArea(1, 90)).toBe(0.79);
    expect(circleSectorArea(2, 180)).toBe(6.28);
    expect(circleSectorArea(10, 45)).toBe(39.27);
  });
});
