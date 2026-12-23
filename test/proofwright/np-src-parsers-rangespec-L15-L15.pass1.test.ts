import { describe, expect, it } from 'vitest';
import { rangeContainsValue } from '../../src/parsers/rangeSpec';

describe('rangeContainsValue (src/parsers/rangeSpec.ts line 15)', () => {
  it('returns true exactly on the lower bound (value >= from)', () => {
    expect(rangeContainsValue('3-5', 3)).toBe(true);
    expect(rangeContainsValue('0-2', 0)).toBe(true);
  });

  it('returns false just below the lower bound (value >= from is false)', () => {
    expect(rangeContainsValue('3-5', 2)).toBe(false);
    expect(rangeContainsValue('3-5', 0)).toBe(false);
    expect(rangeContainsValue('3-5', -1)).toBe(false);
  });

  it('returns true exactly on the upper bound (value <= to)', () => {
    expect(rangeContainsValue('3-5', 5)).toBe(true);
    expect(rangeContainsValue('0-2', 2)).toBe(true);
  });

  it('returns false just above the upper bound (value <= to is false)', () => {
    expect(rangeContainsValue('3-5', 6)).toBe(false);
    expect(rangeContainsValue('3-5', 100)).toBe(false);
  });

  it('returns true inside the range and false outside both sides', () => {
    expect(rangeContainsValue('3-5', 4)).toBe(true);
    expect(rangeContainsValue('10-20', 15)).toBe(true);
    expect(rangeContainsValue('10-20', 9)).toBe(false);
    expect(rangeContainsValue('10-20', 21)).toBe(false);
  });

  it('handles single-value ranges at their exact value and neighbors', () => {
    expect(rangeContainsValue('7', 7)).toBe(true);
    expect(rangeContainsValue('7', 6)).toBe(false);
    expect(rangeContainsValue('7', 8)).toBe(false);
  });

  it('returns false for invalid or empty range specs before reaching the bound check', () => {
    expect(rangeContainsValue('', 0)).toBe(false);
    expect(rangeContainsValue('x', 3)).toBe(false);
    expect(rangeContainsValue('5-2', 4)).toBe(false);
  });

  it('trims surrounding whitespace on the range spec', () => {
    expect(rangeContainsValue(' 3-5 ', 3)).toBe(true);
    expect(rangeContainsValue(' 3-5 ', 5)).toBe(true);
    expect(rangeContainsValue(' 3-5 ', 2)).toBe(false);
    expect(rangeContainsValue(' 3-5 ', 6)).toBe(false);
  });

  it('distinguishes inclusive bounds from exclusive ones with a fractional value', () => {
    expect(rangeContainsValue('0-3', 2.999)).toBe(true);
    expect(rangeContainsValue('0-3', 3.001)).toBe(false);
  });
});
