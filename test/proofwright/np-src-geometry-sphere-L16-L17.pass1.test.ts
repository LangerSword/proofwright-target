import { describe, expect, it } from 'vitest';
import { sphereSurfaceArea } from '../../src/geometry/sphere';

describe('sphereSurfaceArea (src/geometry/sphere.ts lines 16-17)', () => {
  it('evaluates the comparison at line 16 at equality (radius = 0) and returns 0', () => {
    expect(sphereSurfaceArea(0)).toBe(0);
  });

  it('returns 0 for inputs immediately below the boundary (negative and -0)', () => {
    expect(sphereSurfaceArea(-0.01)).toBe(0);
    expect(sphereSurfaceArea(-1)).toBe(0);
    expect(sphereSurfaceArea(-0)).toBe(0);
  });

  it('returns the exact rounded surface area for inputs immediately above the boundary (radius = 0.01)', () => {
    expect(sphereSurfaceArea(0.01)).toBe(0);
  });

  it('returns exact rounded values for positive radii', () => {
    expect(sphereSurfaceArea(0.5)).toBe(3.14);
    expect(sphereSurfaceArea(1)).toBe(12.57);
    expect(sphereSurfaceArea(2)).toBe(50.27);
  });
});
