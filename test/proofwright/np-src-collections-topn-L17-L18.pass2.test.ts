import { describe, expect, it } from 'vitest';
import { isTopPercentile } from '../../src/collections/topN';

describe('isTopPercentile (src/collections/topN.ts lines 17-18)', () => {
  it('returns false for an empty values array', () => {
    expect(isTopPercentile(100, [], 50)).toBe(false);
    expect(isTopPercentile(0, [], 0)).toBe(false);
    expect(isTopPercentile(-5, [], 100)).toBe(false);
  });

  it('distinguishes cutoff.length > 0 from cutoff.length >= 0 when both sides are zero', () => {
    // With an empty cutoff, cutoff[-1] reads the inherited "-1" property; making it 0
    // makes the second comparison true so only the first ">" guards the result.
    const previous = Object.getOwnPropertyDescriptor(Array.prototype, '-1');
    Object.defineProperty(Array.prototype, '-1', {
      value: 0,
      configurable: true,
      writable: true,
    });
    try {
      expect(isTopPercentile(0, [], 50)).toBe(false);
    } finally {
      if (previous) {
        Object.defineProperty(Array.prototype, '-1', previous);
      } else {
        Reflect.deleteProperty(Array.prototype, '-1');
      }
    }
  });

  it('treats a value equal to the cutoff threshold as top percentile (>=, not >)', () => {
    // length 4, 50% -> ceil(2) = 2 -> cutoff [10, 8], threshold 8
    expect(isTopPercentile(8, [10, 8, 6, 4], 50)).toBe(true);
    expect(isTopPercentile(10, [10, 8, 6, 4], 50)).toBe(true);
    expect(isTopPercentile(8.01, [10, 8, 6, 4], 50)).toBe(true);
  });

  it('returns false when the first condition is true and the second is false (&& branch isolation)', () => {
    // cutoff [10, 8] is non-empty, but 7.99 is below the threshold 8
    expect(isTopPercentile(7.99, [10, 8, 6, 4], 50)).toBe(false);
    expect(isTopPercentile(4, [10, 8, 6, 4], 50)).toBe(false);
  });

  it('uses Math.ceil on the percentile count and applies the exact threshold', () => {
    // length 3, 50% -> ceil(1.5) = 2 -> cutoff [10, 8], threshold 8
    expect(isTopPercentile(8, [6, 10, 8], 50)).toBe(true);
    expect(isTopPercentile(7, [6, 10, 8], 50)).toBe(false);
    // length 5, 20% -> ceil(1) = 1 -> cutoff [10], threshold 10
    expect(isTopPercentile(10, [1, 10, 7, 3, 5], 20)).toBe(true);
    expect(isTopPercentile(9.99, [1, 10, 7, 3, 5], 20)).toBe(false);
  });

  it('uses the minimum as the threshold at the 100th percentile and clamps low percentiles to 1', () => {
    expect(isTopPercentile(2, [10, 8, 6, 4, 2], 100)).toBe(true);
    expect(isTopPercentile(1.99, [10, 8, 6, 4, 2], 100)).toBe(false);
    // 0% clamps the cutoff count to Math.max(1, 0) = 1 -> cutoff [10]
    expect(isTopPercentile(10, [10, 5, 1], 0)).toBe(true);
    expect(isTopPercentile(9.99, [10, 5, 1], 0)).toBe(false);
  });

  it('handles duplicates, ties, and negative values at the cutoff boundary', () => {
    // length 3, 50% -> cutoff [5, 5], threshold 5
    expect(isTopPercentile(5, [5, 5, 5], 50)).toBe(true);
    expect(isTopPercentile(4.999, [5, 5, 5], 50)).toBe(false);
    // length 4, 50% -> cutoff [-1, -2], threshold -2
    expect(isTopPercentile(-2, [-5, -1, -2, -9], 50)).toBe(true);
    expect(isTopPercentile(-2.01, [-5, -1, -2, -9], 50)).toBe(false);
  });

  it('does not mutate the input array', () => {
    const values = [3, 9, 1];
    expect(isTopPercentile(3, values, 100)).toBe(true);
    expect(values).toEqual([3, 9, 1]);
  });
});
