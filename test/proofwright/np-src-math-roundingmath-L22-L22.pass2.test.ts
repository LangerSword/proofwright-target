import { describe, expect, it } from 'vitest';
import { isMultipleOf } from '../../src/math/roundingMath';

describe('isMultipleOf (src/math/roundingMath.ts line 22)', () => {
  it('returns false on the equality boundary step === 0 (guard false branch)', () => {
    expect(isMultipleOf(0, 0)).toBe(false);
    expect(isMultipleOf(4, 0)).toBe(false);
    expect(isMultipleOf(-4, 0)).toBe(false);
    expect(isMultipleOf(0, -0)).toBe(false);
  });

  it('returns false for negative step when the remainder comparison would be true', () => {
    expect(isMultipleOf(4, -2)).toBe(false);
    expect(isMultipleOf(6, -3)).toBe(false);
    expect(isMultipleOf(0, -2)).toBe(false);
  });

  it('returns true when step > 0 and value % step === 0 (comparison true)', () => {
    expect(isMultipleOf(0, 1)).toBe(true);
    expect(isMultipleOf(0, 2)).toBe(true);
    expect(isMultipleOf(4, 2)).toBe(true);
    expect(isMultipleOf(2, 2)).toBe(true);
    expect(isMultipleOf(-4, 2)).toBe(true);
    expect(isMultipleOf(12, 3)).toBe(true);
  });

  it('returns false when step > 0 and value % step !== 0 (comparison false, sibling true)', () => {
    expect(isMultipleOf(1, 2)).toBe(false);
    expect(isMultipleOf(3, 2)).toBe(false);
    expect(isMultipleOf(5, 2)).toBe(false);
    expect(isMultipleOf(11, 3)).toBe(false);
    expect(isMultipleOf(-1, 2)).toBe(false);
    expect(isMultipleOf(-3, 2)).toBe(false);
    expect(isMultipleOf(1.5, 1)).toBe(false);
  });

  it('handles fractional steps with exact binary remainders', () => {
    expect(isMultipleOf(0, 0.5)).toBe(true);
    expect(isMultipleOf(0.5, 0.25)).toBe(true);
    expect(isMultipleOf(0.75, 0.25)).toBe(true);
    expect(isMultipleOf(0.25, 0.5)).toBe(false);
    expect(isMultipleOf(0.6, 0.25)).toBe(false);
  });

  it('returns false for NaN value with positive step', () => {
    expect(isMultipleOf(Number.NaN, 2)).toBe(false);
    expect(isMultipleOf(Number.NaN, 1)).toBe(false);
  });

  it('returns false for NaN step because step > 0 is false', () => {
    expect(isMultipleOf(4, Number.NaN)).toBe(false);
    expect(isMultipleOf(0, Number.NaN)).toBe(false);
  });

  it('pins infinity behavior through the public API', () => {
    expect(isMultipleOf(Number.POSITIVE_INFINITY, 2)).toBe(false);
    expect(isMultipleOf(4, Number.POSITIVE_INFINITY)).toBe(false);
    expect(isMultipleOf(0, Number.POSITIVE_INFINITY)).toBe(true);
  });
});
