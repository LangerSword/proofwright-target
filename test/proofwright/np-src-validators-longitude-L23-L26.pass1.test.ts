import { describe, expect, it } from 'vitest';
import { assertValidLongitude } from '../../src/validators/longitude';

describe('assertValidLongitude', () => {
  it('returns the exact value for valid finite longitudes at and inside the boundaries', () => {
    expect(assertValidLongitude(-180)).toBe(-180);
    expect(assertValidLongitude(180)).toBe(180);
    expect(assertValidLongitude(0)).toBe(0);
    expect(assertValidLongitude(-179.9)).toBe(-179.9);
    expect(assertValidLongitude(179.9)).toBe(179.9);
    expect(assertValidLongitude(12.345)).toBe(12.345);
  });

  it('throws RangeError with the exact message for finite out-of-range longitudes', () => {
    expect(() => assertValidLongitude(-181)).toThrow(RangeError);
    expect(() => assertValidLongitude(-181)).toThrow('longitude out of range');
    expect(() => assertValidLongitude(181)).toThrow(RangeError);
    expect(() => assertValidLongitude(181)).toThrow('longitude out of range');
    expect(() => assertValidLongitude(-180.0001)).toThrow(new RangeError('longitude out of range'));
    expect(() => assertValidLongitude(180.0001)).toThrow(new RangeError('longitude out of range'));
  });

  it('throws RangeError with the exact message for non-finite values', () => {
    expect(() => assertValidLongitude(Number.NaN)).toThrow(new RangeError('longitude out of range'));
    expect(() => assertValidLongitude(Number.POSITIVE_INFINITY)).toThrow(
      new RangeError('longitude out of range'),
    );
    expect(() => assertValidLongitude(Number.NEGATIVE_INFINITY)).toThrow(
      new RangeError('longitude out of range'),
    );
  });

  it('uses strict comparisons at both bounds so exact boundaries do not throw', () => {
    expect(() => assertValidLongitude(-180)).not.toThrow();
    expect(() => assertValidLongitude(180)).not.toThrow();
  });
});
