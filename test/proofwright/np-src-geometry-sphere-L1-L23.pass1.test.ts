import { describe, expect, it } from 'vitest';
import {
  hemisphereVolume,
  sphereFitsInCube,
  sphereRadiusFromVolume,
  sphereSurfaceArea,
  sphereVolume,
} from '../../src/geometry/sphere';

describe('sphere helpers (src/geometry/sphere.ts lines 1-23)', () => {
  it('sphereVolume returns 0 for non-positive radius and rounds to 2 decimals', () => {
    expect(sphereVolume(0)).toBe(0);
    expect(sphereVolume(-1)).toBe(0);
    expect(sphereVolume(1)).toBe(4.19);
    expect(sphereVolume(10)).toBe(4188.79);
  });

  it('sphereSurfaceArea returns 0 for non-positive radius and rounds to 2 decimals', () => {
    expect(sphereSurfaceArea(0)).toBe(0);
    expect(sphereSurfaceArea(-2)).toBe(0);
    expect(sphereSurfaceArea(1)).toBe(12.57);
    expect(sphereSurfaceArea(3)).toBe(113.1);
  });

  it('sphereFitsInCube requires a positive radius and side >= 2r', () => {
    expect(sphereFitsInCube(1, 2)).toBe(true);
    expect(sphereFitsInCube(1, 1.99)).toBe(false);
    expect(sphereFitsInCube(0, 10)).toBe(false);
    expect(sphereFitsInCube(-1, 10)).toBe(false);
  });

  it('hemisphereVolume is half the sphere and sphereRadiusFromVolume inverts it', () => {
    expect(hemisphereVolume(0)).toBe(0);
    expect(hemisphereVolume(1)).toBe(2.1);
    expect(sphereRadiusFromVolume(0)).toBeNull();
    expect(sphereRadiusFromVolume(-5)).toBeNull();
    expect(sphereRadiusFromVolume(4.19)).toBe(1);
  });
});
