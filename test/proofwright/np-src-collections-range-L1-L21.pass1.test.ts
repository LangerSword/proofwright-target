import { describe, expect, it } from 'vitest';
import { isInRange, range, rangeInclusive, rangeSum } from '../../src/collections/range';

describe('range helpers (src/collections/range.ts lines 1-21)', () => {
  it('range is end-exclusive and honours the step', () => {
    expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
    expect(range(0, 10, 3)).toEqual([0, 3, 6, 9]);
    expect(range(5, 5)).toEqual([]);
    expect(range(5, 1)).toEqual([]);
    expect(range(0, 1, 0.25)).toEqual([0, 0.25, 0.5, 0.75]);
  });

  it('range throws on a non-positive step with an exact message', () => {
    expect(() => range(0, 5, 0)).toThrow(RangeError);
    expect(() => range(0, 5, 0)).toThrow('step must be positive');
    expect(() => range(0, 5, -2)).toThrow('step must be positive');
  });

  it('rangeInclusive includes the end and throws the same way', () => {
    expect(rangeInclusive(0, 3)).toEqual([0, 1, 2, 3]);
    expect(rangeInclusive(0, 10, 4)).toEqual([0, 4, 8]);
    expect(() => rangeInclusive(0, 3, 0)).toThrow('step must be positive');
  });

  it('rangeSum and isInRange use the same bounds as range', () => {
    expect(rangeSum(1, 5)).toBe(10);
    expect(rangeSum(0, 10, 3)).toBe(18);
    expect(isInRange(0, 0, 5)).toBe(true);
    expect(isInRange(4, 0, 5)).toBe(true);
    expect(isInRange(5, 0, 5)).toBe(false);
    expect(isInRange(-1, 0, 5)).toBe(false);
  });
});
