import { describe, expect, it } from 'vitest';
import {
  coneRadiusFromSlant,
  coneSlantHeight,
  coneSurfaceArea,
  coneVolume,
  isFlatCone,
} from '../../src/geometry/cone';

describe('cone geometry (np-src-geometry-cone-L18-L18)', () => {
  it('computes cone volume with two-decimal rounding', () => {
    expect(coneVolume(3, 4)).toBe(37.7);
    expect(coneVolume(2, 5)).toBe(20.94);
    expect(coneVolume(1, 1)).toBe(1.05);
  });

  it('returns zero volume for non-positive radius or height', () => {
    expect(coneVolume(0, 4)).toBe(0);
    expect(coneVolume(-1, 4)).toBe(0);
    expect(coneVolume(3, 0)).toBe(0);
    expect(coneVolume(3, -1)).toBe(0);
  });

  it('computes cone slant height with three-decimal rounding', () => {
    expect(coneSlantHeight(3, 4)).toBe(5);
    expect(coneSlantHeight(5, 12)).toBe(13);
    expect(coneSlantHeight(1, 1)).toBe(1.414);
    expect(coneSlantHeight(2, 3)).toBe(3.606);
  });

  it('returns zero slant height for non-positive radius or height', () => {
    expect(coneSlantHeight(0, 4)).toBe(0);
    expect(coneSlantHeight(-3, 4)).toBe(0);
    expect(coneSlantHeight(3, 0)).toBe(0);
    expect(coneSlantHeight(3, -4)).toBe(0);
  });

  it('computes cone surface area with two-decimal rounding', () => {
    expect(coneSurfaceArea(3, 4)).toBe(75.4);
    expect(coneSurfaceArea(1, 2)).toBe(10.17);
    expect(coneSurfaceArea(2, 3)).toBe(35.22);
  });

  it('returns zero surface area for non-positive radius or height', () => {
    expect(coneSurfaceArea(0, 4)).toBe(0);
    expect(coneSurfaceArea(-2, 4)).toBe(0);
    expect(coneSurfaceArea(3, 0)).toBe(0);
    expect(coneSurfaceArea(3, -2)).toBe(0);
  });

  it('detects flat cones strictly between zero and a quarter of the radius', () => {
    expect(isFlatCone(4, 0.9)).toBe(true);
    expect(isFlatCone(4, 1)).toBe(false);
    expect(isFlatCone(4, 1.5)).toBe(false);
    expect(isFlatCone(8, 1.9)).toBe(true);
    expect(isFlatCone(8, 2)).toBe(false);
    expect(isFlatCone(100, 24.99)).toBe(true);
    expect(isFlatCone(100, 25)).toBe(false);
  });

  it('rejects zero, negative, tall, and negative-radius combinations in isFlatCone', () => {
    expect(isFlatCone(4, 0)).toBe(false);
    expect(isFlatCone(4, 5)).toBe(false);
    expect(isFlatCone(-4, 0.5)).toBe(false);
    expect(isFlatCone(0, 0.5)).toBe(false);
  });

  it('derives radius from slant and height with three-decimal rounding', () => {
    expect(coneRadiusFromSlant(5, 4)).toBe(3);
    expect(coneRadiusFromSlant(5, 3)).toBe(4);
    expect(coneRadiusFromSlant(2, 1)).toBe(1.732);
    expect(coneRadiusFromSlant(5, 1)).toBe(4.899);
  });

  it('returns null for invalid slant or height in coneRadiusFromSlant', () => {
    expect(coneRadiusFromSlant(5, 5)).toBeNull();
    expect(coneRadiusFromSlant(5, 6)).toBeNull();
    expect(coneRadiusFromSlant(0, 1)).toBeNull();
    expect(coneRadiusFromSlant(-1, 0.5)).toBeNull();
    expect(coneRadiusFromSlant(5, 0)).toBeNull();
    expect(coneRadiusFromSlant(5, -1)).toBeNull();
  });
});
