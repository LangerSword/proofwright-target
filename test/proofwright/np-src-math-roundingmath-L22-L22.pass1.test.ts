import { describe, expect, it } from 'vitest';
import { isMultipleOf } from '../../src/math/roundingMath';

describe('isMultipleOf (src/math/roundingMath.ts line 22)', () => {
  it('returns true when value is exactly zero for any positive step', () => {
    expect(isMultipleOf(0, 1)).toBe(true);
    expect(isMultipleOf(0, 2)).toBe(true);
    expect(isMultipleOf(0, 0.5)).toBe(true);
  });

  it('returns true on the exact value === step boundary and false at ±1', () => {
    expect(isMultipleOf(2, 2)).toBe(true);
    expect(isMultipleOf(1, 2)).toBe(false);
    expect(isMultipleOf(3, 2)).toBe(false);
  });

  it('returns true for positive multiples and false for adjacent non-multiples', () => {
    expect(isMultipleOf(4, 2)).toBe(true);
    expect(isMultipleOf(6, 2)).toBe(true);
    expect(isMultipleOf(5, 2)).toBe(false);
    expect(isMultipleOf(7, 2)).toBe(false);
    expect(isMultipleOf(12, 3)).toBe(true);
    expect(isMultipleOf(11, 3)).toBe(false);
    expect(isMultipleOf(13, 3)).toBe(false);
  });

  it('treats negative values by exact remainder equality', () => {
    expect(isMultipleOf(-4, 2)).toBe(true);
    expect(isMultipleOf(-6, 3)).toBe(true);
    expect(isMultipleOf(-3, 2)).toBe(false);
    expect(isMultipleOf(-1, 2)).toBe(false);
  });

  it('returns false for step = 0 even when value itself is 0', () => {
    expect(isMultipleOf(4, 0)).toBe(false);
    expect(isMultipleOf(0, 0)).toBe(false);
  });

  it('returns false for negative step even when value % step === 0', () => {
    expect(isMultipleOf(4, -2)).toBe(false);
    expect(isMultipleOf(2, -1)).toBe(false);
    expect(isMultipleOf(1, -1)).toBe(false);
    expect(isMultipleOf(0, -2)).toBe(false);
    expect(isMultipleOf(3, -2)).toBe(false);
    expect(isMultipleOf(1, -0.5)).toBe(false);
  });

  it('returns true at step = 1 for integer values including negatives', () => {
    expect(isMultipleOf(1, 1)).toBe(true);
    expect(isMultipleOf(-1, 1)).toBe(true);
    expect(isMultipleOf(2, 1)).toBe(true);
    expect(isMultipleOf(1.5, 1)).toBe(false);
  });

  it('handles fractional steps and values exactly', () => {
    expect(isMultipleOf(0.5, 0.25)).toBe(true);
    expect(isMultipleOf(0.75, 0.25)).toBe(true);
    expect(isMultipleOf(0.25, 0.5)).toBe(false);
    expect(isMultipleOf(0.6, 0.25)).toBe(false);
  });

  it('returns false when value is NaN regardless of positive step', () => {
    expect(isMultipleOf(Number.NaN, 2)).toBe(false);
    expect(isMultipleOf(Number.NaN, 1)).toBe(false);
  });

  it('returns false when step is NaN because step > 0 is false', () => {
    expect(isMultipleOf(4, Number.NaN)).toBe(false);
    expect(isMultipleOf(0, Number.NaN)).toBe(false);
  });

  it('returns false for infinite value and pins zero with infinite step', () => {
    expect(isMultipleOf(Number.POSITIVE_INFINITY, 2)).toBe(false);
    expect(isMultipleOf(4, Number.POSITIVE_INFINITY)).toBe(false);
    expect(isMultipleOf(0, Number.POSITIVE_INFINITY)).toBe(true);
  });
});
