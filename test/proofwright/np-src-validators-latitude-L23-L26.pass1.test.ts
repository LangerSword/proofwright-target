import { describe, expect, it } from 'vitest';
import { assertValidLatitude } from '../../src/validators/latitude';

describe('assertValidLatitude (src/validators/latitude.ts lines 23-26)', () => {
  it('returns the exact value at both inclusive boundaries -90 and 90', () => {
    expect(assertValidLatitude(-90)).toBe(-90);
    expect(assertValidLatitude(90)).toBe(90);
  });

  it('returns in-range values unchanged, including 0 and fractional values', () => {
    expect(assertValidLatitude(0)).toBe(0);
    expect(assertValidLatitude(45.5)).toBe(45.5);
    expect(assertValidLatitude(-89.999)).toBe(-89.999);
    expect(assertValidLatitude(89.999)).toBe(89.999);
  });

  it('throws RangeError with exact message immediately below -90', () => {
    expect(() => assertValidLatitude(-90.001)).toThrow(new RangeError('latitude out of range'));
    expect(() => assertValidLatitude(-91)).toThrow(new RangeError('latitude out of range'));
  });

  it('throws RangeError with exact message immediately above 90', () => {
    expect(() => assertValidLatitude(90.001)).toThrow(new RangeError('latitude out of range'));
    expect(() => assertValidLatitude(91)).toThrow(new RangeError('latitude out of range'));
  });

  it('rejects non-finite values with RangeError and exact message', () => {
    expect(() => assertValidLatitude(Number.NaN)).toThrow(new RangeError('latitude out of range'));
    expect(() => assertValidLatitude(Number.POSITIVE_INFINITY)).toThrow(
      new RangeError('latitude out of range'),
    );
    expect(() => assertValidLatitude(Number.NEGATIVE_INFINITY)).toThrow(
      new RangeError('latitude out of range'),
    );
  });

  it('isolates the non-finite operand: NaN fails the finite check', () => {
    expect(() => assertValidLatitude(Number.NaN)).toThrow(RangeError);
    expect(() => assertValidLatitude(Number.NaN)).toThrow('latitude out of range');
  });

  it('does not throw for valid values (returns number)', () => {
    expect(assertValidLatitude(1)).toBe(1);
    expect(assertValidLatitude(-1)).toBe(-1);
  });
});
