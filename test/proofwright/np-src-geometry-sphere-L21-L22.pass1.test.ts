import { describe, expect, it } from 'vitest';
import { sphereRadiusFromVolume } from '../../src/geometry/sphere';

describe('sphereRadiusFromVolume (src/geometry/sphere.ts lines 21-22)', () => {
  it('returns null at zero and for negative volumes (boundary <= 0)', () => {
    expect(sphereRadiusFromVolume(0)).toBeNull();
    expect(sphereRadiusFromVolume(-1)).toBeNull();
    expect(sphereRadiusFromVolume(-0.01)).toBeNull();
  });

  it('computes the radius for positive volumes (branch after the guard)', () => {
    expect(sphereRadiusFromVolume(1)).toBe(0.62);
    expect(sphereRadiusFromVolume(8)).toBe(1.241);
    expect(sphereRadiusFromVolume((4 * Math.PI) / 3)).toBe(1);
    expect(sphereRadiusFromVolume(100)).toBe(2.879);
  });

  it('handles the smallest positive volume without falling into the zero guard', () => {
    expect(sphereRadiusFromVolume(0.001)).toBe(0.062);
    expect(sphereRadiusFromVolume(0.0042)).toBe(0.1);
  });

  it('treats the tiny positive boundary just above zero as non-null', () => {
    expect(sphereRadiusFromVolume(Number.MIN_VALUE)).toBe(0);
    expect(sphereRadiusFromVolume(1e-12) === null).toBe(false);
  });
});
