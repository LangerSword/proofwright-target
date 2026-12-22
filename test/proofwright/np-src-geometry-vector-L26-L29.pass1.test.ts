import { describe, expect, it } from 'vitest';
import { vectorAngleDegrees } from '../../src/geometry/vector';

describe('vectorAngleDegrees (src/geometry/vector.ts lines 26-29)', () => {
  it('returns null when either vector has zero length', () => {
    expect(vectorAngleDegrees({ x: 0, y: 0 }, { x: 1, y: 0 })).toBeNull();
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: 0, y: 0 })).toBeNull();
    expect(vectorAngleDegrees({ x: 0, y: 0 }, { x: 0, y: 0 })).toBeNull();
  });

  it('returns exact angles on non-zero vectors', () => {
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: 1, y: 0 })).toBe(0);
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: 0, y: 1 })).toBe(90);
    expect(vectorAngleDegrees({ x: 0, y: 1 }, { x: -1, y: 0 })).toBe(90);
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: -1, y: 0 })).toBe(180);
  });

  it('rounds the result to two decimal places', () => {
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: 1, y: 1 })).toBe(44.99);
    expect(vectorAngleDegrees({ x: 3, y: 4 }, { x: 0, y: 1 })).toBe(36.87);
    expect(vectorAngleDegrees({ x: 1, y: 0 }, { x: -1, y: -1 })).toBe(135.01);
  });

  it('clamps a cosine just above 1 to produce 0 degrees', () => {
    expect(vectorAngleDegrees({ x: 1, y: 1 }, { x: 1, y: 1 })).toBe(0);
    expect(vectorAngleDegrees({ x: 2, y: 2 }, { x: 2, y: 2 })).toBe(0);
  });

  it('clamps a cosine just below -1 to produce 180 degrees', () => {
    expect(vectorAngleDegrees({ x: 1, y: 1 }, { x: -1, y: -1 })).toBe(180);
    expect(vectorAngleDegrees({ x: 2, y: 2 }, { x: -2, y: -2 })).toBe(180);
  });

  it('is symmetric in the two vectors and independent of their lengths', () => {
    const a = { x: 3, y: 0 };
    const b = { x: 3, y: 4 };
    const longB = { x: 6, y: 8 };
    expect(vectorAngleDegrees(a, b)).toBe(53.13);
    expect(vectorAngleDegrees(b, a)).toBe(53.13);
    expect(vectorAngleDegrees(a, longB)).toBe(53.13);
    expect(vectorAngleDegrees({ x: 2, y: 0 }, { x: 1, y: 1 })).toBe(44.99);
    expect(vectorAngleDegrees({ x: 2, y: 0 }, { x: 1, y: -1 })).toBe(44.99);
  });

  it('treats vectors shorter than 0.001 per axis as zero length', () => {
    expect(vectorAngleDegrees({ x: 0.0001, y: 0 }, { x: 1, y: 0 })).toBeNull();
    expect(vectorAngleDegrees({ x: 0.0004, y: 0 }, { x: 1, y: 0 })).toBeNull();
    expect(vectorAngleDegrees({ x: 0.0006, y: 0 }, { x: 1, y: 0 })).toBe(53.13);
  });
});
