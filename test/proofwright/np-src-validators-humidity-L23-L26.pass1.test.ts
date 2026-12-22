import { describe, expect, it } from 'vitest';
import { assertValidHumidity } from '../../src/validators/humidity';

describe('assertValidHumidity (src/validators/humidity.ts lines 23-26)', () => {
  it('returns the value unchanged for finite values inside the inclusive 0..100 range', () => {
    expect(assertValidHumidity(0)).toBe(0);
    expect(assertValidHumidity(100)).toBe(100);
    expect(assertValidHumidity(1)).toBe(1);
    expect(assertValidHumidity(99)).toBe(99);
    expect(assertValidHumidity(50)).toBe(50);
    expect(assertValidHumidity(49.5)).toBe(49.5);
  });

  it('throws RangeError with exact message below the lower boundary (0 - 1 and just below)', () => {
    expect(() => assertValidHumidity(-1)).toThrow(new RangeError('humidity out of range'));
    expect(() => assertValidHumidity(-0.01)).toThrow(new RangeError('humidity out of range'));
  });

  it('throws RangeError with exact message above the upper boundary (101 and just above)', () => {
    expect(() => assertValidHumidity(101)).toThrow(new RangeError('humidity out of range'));
    expect(() => assertValidHumidity(100.01)).toThrow(new RangeError('humidity out of range'));
  });

  it('throws RangeError with exact message for non-finite values (NaN, Infinity, -Infinity)', () => {
    expect(() => assertValidHumidity(Number.NaN)).toThrow(new RangeError('humidity out of range'));
    expect(() => assertValidHumidity(Number.POSITIVE_INFINITY)).toThrow(
      new RangeError('humidity out of range'),
    );
    expect(() => assertValidHumidity(Number.NEGATIVE_INFINITY)).toThrow(
      new RangeError('humidity out of range'),
    );
  });

  it('treats -0 as inside the lower boundary and preserves it as 0', () => {
    expect(Object.is(assertValidHumidity(-0), -0)).toBe(true);
  });
});
