import { describe, expect, it } from 'vitest';
import { sphereFitsInCube } from '../../src/geometry/sphere';

describe('sphereFitsInCube (src/geometry/sphere.ts lines 16-17)', () => {
  it('returns true when the cube side equals the sphere diameter', () => {
    expect(sphereFitsInCube(1, 2)).toBe(true);
    expect(sphereFitsInCube(2, 4)).toBe(true);
    expect(sphereFitsInCube(0.5, 1)).toBe(true);
  });

  it('returns true when the cube side exceeds the sphere diameter', () => {
    expect(sphereFitsInCube(1, 3)).toBe(true);
    expect(sphereFitsInCube(0.001, 10)).toBe(true);
    expect(sphereFitsInCube(2.5, 5.01)).toBe(true);
  });

  it('returns false when the cube side is just below the sphere diameter', () => {
    expect(sphereFitsInCube(1, 1.99)).toBe(false);
    expect(sphereFitsInCube(2.5, 4.999)).toBe(false);
    expect(sphereFitsInCube(1, 0)).toBe(false);
  });

  it('returns false for a zero radius regardless of a large cube', () => {
    expect(sphereFitsInCube(0, 100)).toBe(false);
    expect(sphereFitsInCube(0, 0)).toBe(false);
  });

  it('returns false for a negative radius even when the side is large enough', () => {
    expect(sphereFitsInCube(-1, 100)).toBe(false);
    expect(sphereFitsInCube(-0.5, 2)).toBe(false);
  });

  it('returns false for a negative side', () => {
    expect(sphereFitsInCube(1, -2)).toBe(false);
    expect(sphereFitsInCube(1, -10)).toBe(false);
  });
});
