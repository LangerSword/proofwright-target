import { describe, expect, it } from 'vitest';
import { sphereFitsInCube } from '../../src/geometry/sphere';

describe('sphereFitsInCube boundary expression on line 12 (radius > 0 && side >= radius * 2)', () => {
  it('returns false at radius exactly 0 even with a large side (radius > 0 boundary)', () => {
    expect(sphereFitsInCube(0, 0)).toBe(false);
    expect(sphereFitsInCube(0, 10)).toBe(false);
  });

  it('returns false just below the radius boundary', () => {
    expect(sphereFitsInCube(-0.0001, 10)).toBe(false);
    expect(sphereFitsInCube(-1, 10)).toBe(false);
  });

  it('returns true just above the radius boundary when side is sufficient', () => {
    expect(sphereFitsInCube(0.0001, 1)).toBe(true);
    expect(sphereFitsInCube(1, 2)).toBe(true);
  });

  it('returns false when side is exactly radius * 2 - epsilon (side >= boundary, below)', () => {
    expect(sphereFitsInCube(1, 2 - 1e-9)).toBe(false);
    expect(sphereFitsInCube(2, 3.99)).toBe(false);
  });

  it('returns true exactly on the side boundary (side === radius * 2)', () => {
    expect(sphereFitsInCube(1, 2)).toBe(true);
    expect(sphereFitsInCube(2, 4)).toBe(true);
    expect(sphereFitsInCube(0.5, 1)).toBe(true);
  });

  it('returns true just above the side boundary', () => {
    expect(sphereFitsInCube(2, 4.01)).toBe(true);
    expect(sphereFitsInCube(0.5, 1 + 1e-9)).toBe(true);
  });

  it('distinguishes the two conjuncts: radius invalid side valid', () => {
    expect(sphereFitsInCube(0, 100)).toBe(false);
    expect(sphereFitsInCube(-2, 100)).toBe(false);
  });

  it('distinguishes the two conjuncts: radius valid side invalid', () => {
    expect(sphereFitsInCube(3, 5)).toBe(false);
    expect(sphereFitsInCube(1, 0)).toBe(false);
    expect(sphereFitsInCube(1, -10)).toBe(false);
  });

  it('returns false for NaN inputs on either operand', () => {
    expect(sphereFitsInCube(Number.NaN, 10)).toBe(false);
    expect(sphereFitsInCube(1, Number.NaN)).toBe(false);
  });
});
