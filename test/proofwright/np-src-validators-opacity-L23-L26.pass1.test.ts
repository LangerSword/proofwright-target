import { describe, expect, it } from 'vitest';
import { assertValidOpacity } from '../../src/validators/opacity';

describe('assertValidOpacity (src/validators/opacity.ts lines 23-26)', () => {
  it('returns the exact value at the inclusive lower boundary 0 and upper boundary 1', () => {
    expect(assertValidOpacity(0)).toBe(0);
    expect(assertValidOpacity(1)).toBe(1);
  });

  it('returns interior values unchanged', () => {
    expect(assertValidOpacity(0.25)).toBe(0.25);
    expect(assertValidOpacity(0.5)).toBe(0.5);
    expect(assertValidOpacity(0.75)).toBe(0.75);
  });

  it('throws RangeError for values strictly below 0', () => {
    expect(() => assertValidOpacity(-0.001)).toThrow(new RangeError('opacity out of range'));
    expect(() => assertValidOpacity(-1)).toThrow(new RangeError('opacity out of range'));
  });

  it('throws RangeError for values strictly above 1', () => {
    expect(() => assertValidOpacity(1.001)).toThrow(new RangeError('opacity out of range'));
    expect(() => assertValidOpacity(2)).toThrow(new RangeError('opacity out of range'));
  });

  it('throws RangeError for non-finite inputs alone', () => {
    expect(() => assertValidOpacity(Number.NaN)).toThrow(new RangeError('opacity out of range'));
    expect(() => assertValidOpacity(Number.POSITIVE_INFINITY)).toThrow(
      new RangeError('opacity out of range'),
    );
    expect(() => assertValidOpacity(Number.NEGATIVE_INFINITY)).toThrow(
      new RangeError('opacity out of range'),
    );
  });
});
