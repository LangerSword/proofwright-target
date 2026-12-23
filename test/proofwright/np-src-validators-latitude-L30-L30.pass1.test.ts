import { describe, expect, it } from 'vitest';
import {
  assertValidLatitude,
  clampLatitude,
  isLatitudeBoundary,
  isValidLatitude,
  latitudeBand,
} from '../../src/validators/latitude';

describe('latitude validators (src/validators/latitude.ts line 30)', () => {
  it('isLatitudeBoundary returns true only for -90 and 90', () => {
    expect(isLatitudeBoundary(-90)).toBe(true);
    expect(isLatitudeBoundary(90)).toBe(true);
  });

  it('isLatitudeBoundary returns false for interior and out-of-range values', () => {
    expect(isLatitudeBoundary(-89.999)).toBe(false);
    expect(isLatitudeBoundary(0)).toBe(false);
    expect(isLatitudeBoundary(89.999)).toBe(false);
    expect(isLatitudeBoundary(-91)).toBe(false);
    expect(isLatitudeBoundary(91)).toBe(false);
    expect(isLatitudeBoundary(-90.0001)).toBe(false);
    expect(isLatitudeBoundary(90.0001)).toBe(false);
  });

  it('isLatitudeBoundary returns false for non-finite and non-numeric edge values', () => {
    expect(isLatitudeBoundary(Number.NaN)).toBe(false);
    expect(isLatitudeBoundary(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isLatitudeBoundary(Number.NEGATIVE_INFINITY)).toBe(false);
  });

  it('isValidLatitude accepts inclusive range and rejects outside it', () => {
    expect(isValidLatitude(-90)).toBe(true);
    expect(isValidLatitude(90)).toBe(true);
    expect(isValidLatitude(0)).toBe(true);
    expect(isValidLatitude(-90.5)).toBe(false);
    expect(isValidLatitude(90.5)).toBe(false);
    expect(isValidLatitude(Number.NaN)).toBe(false);
    expect(isValidLatitude(Number.POSITIVE_INFINITY)).toBe(false);
  });

  it('clampLatitude clamps to the inclusive bounds and leaves interior values unchanged', () => {
    expect(clampLatitude(-100)).toBe(-90);
    expect(clampLatitude(-90)).toBe(-90);
    expect(clampLatitude(45)).toBe(45);
    expect(clampLatitude(90)).toBe(90);
    expect(clampLatitude(100)).toBe(90);
  });

  it('latitudeBand maps boundaries to the documented bands', () => {
    expect(latitudeBand(-90)).toBe('polar-south');
    expect(latitudeBand(-60.001)).toBe('polar-south');
    expect(latitudeBand(-60)).toBe('southern');
    expect(latitudeBand(0)).toBe('southern');
    expect(latitudeBand(0.001)).toBe('northern');
    expect(latitudeBand(60)).toBe('northern');
    expect(latitudeBand(60.001)).toBe('polar-north');
    expect(latitudeBand(90)).toBe('polar-north');
  });

  it('assertValidLatitude returns valid values and throws RangeError with exact message otherwise', () => {
    expect(assertValidLatitude(-90)).toBe(-90);
    expect(assertValidLatitude(0)).toBe(0);
    expect(assertValidLatitude(90)).toBe(90);
    expect(() => assertValidLatitude(-90.1)).toThrow(new RangeError('latitude out of range'));
    expect(() => assertValidLatitude(90.1)).toThrow(new RangeError('latitude out of range'));
    expect(() => assertValidLatitude(Number.NaN)).toThrow(new RangeError('latitude out of range'));
    expect(() => assertValidLatitude(Number.POSITIVE_INFINITY)).toThrow(
      new RangeError('latitude out of range'),
    );
  });
});
