import { describe, expect, it } from 'vitest';
import { isInRange } from '../../src/collections/range';

describe('isInRange (src/collections/range.ts line 20)', () => {
  it('includes the start boundary (value === start)', () => {
    expect(isInRange(5, 5, 10)).toBe(true);
    expect(isInRange(0, 0, 1)).toBe(true);
  });

  it('excludes values just below the start boundary', () => {
    expect(isInRange(4, 5, 10)).toBe(false);
    expect(isInRange(-1, 0, 1)).toBe(false);
  });

  it('includes values just above the start boundary', () => {
    expect(isInRange(6, 5, 10)).toBe(true);
  });

  it('excludes the end boundary (value === end)', () => {
    expect(isInRange(10, 5, 10)).toBe(false);
    expect(isInRange(1, 0, 1)).toBe(false);
  });

  it('includes values just below the end boundary', () => {
    expect(isInRange(9, 5, 10)).toBe(true);
    expect(isInRange(0.999, 0, 1)).toBe(true);
  });

  it('excludes values just above the end boundary', () => {
    expect(isInRange(11, 5, 10)).toBe(false);
  });

  it('exercises each side of the && independently', () => {
    // lower bound false, upper bound true -> overall false
    expect(isInRange(0, 5, 10)).toBe(false);
    // lower bound true, upper bound false -> overall false
    expect(isInRange(20, 5, 10)).toBe(false);
    // both true -> true
    expect(isInRange(7, 5, 10)).toBe(true);
    // both false -> false
    expect(isInRange(20, 5, 10)).toBe(false);
  });

  it('returns false for an empty range where start === end', () => {
    expect(isInRange(5, 5, 5)).toBe(false);
    expect(isInRange(4, 5, 5)).toBe(false);
    expect(isInRange(6, 5, 5)).toBe(false);
  });

  it('handles negative intervals', () => {
    expect(isInRange(-5, -10, -1)).toBe(true);
    expect(isInRange(-10, -10, -1)).toBe(true);
    expect(isInRange(-1, -10, -1)).toBe(false);
    expect(isInRange(-11, -10, -1)).toBe(false);
  });
});
