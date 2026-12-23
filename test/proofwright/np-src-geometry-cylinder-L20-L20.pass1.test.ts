import { describe, expect, it } from 'vitest';
import { cylinderFitsInCylinder } from '../../src/geometry/cylinder';

describe('cylinderFitsInCylinder (src/geometry/cylinder.ts line 20)', () => {
  it('returns true when all four predicates hold with exact equality at both bounds', () => {
    expect(cylinderFitsInCylinder(1, 1, 1, 1)).toBe(true);
    expect(cylinderFitsInCylinder(2, 3, 2, 3)).toBe(true);
    expect(cylinderFitsInCylinder(2, 2, 5, 5)).toBe(true);
  });

  it('returns false when innerR is at or below zero and the other predicates hold', () => {
    expect(cylinderFitsInCylinder(0, 1, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(-1, 1, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(-0.001, 1, 10, 10)).toBe(false);
  });

  it('returns false when innerH is at or below zero and the other predicates hold', () => {
    expect(cylinderFitsInCylinder(1, 0, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1, -1, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1, -0.001, 10, 10)).toBe(false);
  });

  it('returns false when innerR is strictly greater than outerR and the other predicates hold', () => {
    expect(cylinderFitsInCylinder(2, 1, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(3, 1, 2, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1.01, 1, 1, 1)).toBe(false);
  });

  it('returns false when innerH is strictly greater than outerH and the other predicates hold', () => {
    expect(cylinderFitsInCylinder(1, 2, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1, 3, 1, 2)).toBe(false);
    expect(cylinderFitsInCylinder(1, 1.01, 1, 1)).toBe(false);
  });

  it('treats each inner bound independently when outer bounds are larger', () => {
    expect(cylinderFitsInCylinder(1, 5, 2, 6)).toBe(true);
    expect(cylinderFitsInCylinder(0, 5, 2, 6)).toBe(false);
    expect(cylinderFitsInCylinder(1, 0, 2, 6)).toBe(false);
    expect(cylinderFitsInCylinder(1, 5, 0, 6)).toBe(false);
    expect(cylinderFitsInCylinder(1, 5, 2, 4)).toBe(false);
  });

  it('fails when any single predicate fails while the other three hold', () => {
    expect(cylinderFitsInCylinder(0, 1, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1, 0, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(2, 1, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1, 2, 1, 1)).toBe(false);
  });

  it('fails when only one predicate holds and the rest are false', () => {
    expect(cylinderFitsInCylinder(1, 0, 0, 0)).toBe(false);
    expect(cylinderFitsInCylinder(0, 1, 0, 0)).toBe(false);
    expect(cylinderFitsInCylinder(0, 0, 1, 1)).toBe(false);
    expect(cylinderFitsInCylinder(2, 0, 1, 1)).toBe(false);
  });

  it('treats zero on both inner and outer dimensions as not fitting', () => {
    expect(cylinderFitsInCylinder(0, 0, 0, 0)).toBe(false);
    expect(cylinderFitsInCylinder(0, 1, 0, 1)).toBe(false);
    expect(cylinderFitsInCylinder(1, 0, 1, 0)).toBe(false);
  });
});
