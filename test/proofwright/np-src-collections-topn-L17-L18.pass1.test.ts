import { describe, expect, it } from 'vitest';
import { isTopPercentile } from '../../src/collections/topN';

describe('isTopPercentile (src/collections/topN.ts lines 17-18)', () => {
  it('returns false for empty values regardless of value or percentile', () => {
    expect(isTopPercentile(100, [], 50)).toBe(false);
    expect(isTopPercentile(0, [], 0)).toBe(false);
    expect(isTopPercentile(-5, [], 100)).toBe(false);
  });

  it('clamps the cutoff count to at least 1 when percentile resolves to 0', () => {
    expect(isTopPercentile(10, [10, 5, 1], 0)).toBe(true);
    expect(isTopPercentile(9.99, [10, 5, 1], 0)).toBe(false);
    expect(isTopPercentile(5, [10, 5, 1], 0)).toBe(false);
  });

  it('accepts values exactly equal to the cutoff and rejects just-below values', () => {
    // length 4, 50% -> ceil(2) = 2 -> cutoff [10, 8], threshold 8
    expect(isTopPercentile(10, [10, 8, 6, 4], 50)).toBe(true);
    expect(isTopPercentile(8, [10, 8, 6, 4], 50)).toBe(true);
    expect(isTopPercentile(8.01, [10, 8, 6, 4], 50)).toBe(true);
    expect(isTopPercentile(7.99, [10, 8, 6, 4], 50)).toBe(false);
    expect(isTopPercentile(4, [10, 8, 6, 4], 50)).toBe(false);
  });

  it('rounds the percentile count up with Math.ceil (length 3, 50% -> 2)', () => {
    // ceil(1.5) = 2 -> cutoff [10, 8], threshold 8 (not 10 and not 6)
    expect(isTopPercentile(8, [6, 10, 8], 50)).toBe(true);
    expect(isTopPercentile(7, [6, 10, 8], 50)).toBe(false);
  });

  it('handles an exact integer percentile count without rounding past it', () => {
    // length 5, 20% -> ceil(1) = 1 -> cutoff [10], threshold 10
    expect(isTopPercentile(10, [1, 10, 7, 3, 5], 20)).toBe(true);
    expect(isTopPercentile(9.99, [1, 10, 7, 3, 5], 20)).toBe(false);
  });

  it('uses the minimum value as threshold at the 100th percentile', () => {
    expect(isTopPercentile(2, [10, 8, 6, 4, 2], 100)).toBe(true);
    expect(isTopPercentile(2.01, [10, 8, 6, 4, 2], 100)).toBe(true);
    expect(isTopPercentile(1.99, [10, 8, 6, 4, 2], 100)).toBe(false);
  });

  it('handles duplicates and ties at the cutoff boundary', () => {
    // length 3, 50% -> ceil(1.5) = 2 -> cutoff [5, 5], threshold 5
    expect(isTopPercentile(5, [5, 5, 5], 50)).toBe(true);
    expect(isTopPercentile(4.999, [5, 5, 5], 50)).toBe(false);
  });

  it('handles negative values at the cutoff boundary', () => {
    // length 4, 50% -> cutoff [-1, -2], threshold -2
    expect(isTopPercentile(-2, [-5, -1, -2, -9], 50)).toBe(true);
    expect(isTopPercentile(-2.01, [-5, -1, -2, -9], 50)).toBe(false);
    expect(isTopPercentile(-1, [-5, -1, -2, -9], 50)).toBe(true);
  });

  it('does not mutate the input array', () => {
    const values = [3, 9, 1];
    expect(isTopPercentile(3, values, 100)).toBe(true);
    expect(values).toEqual([3, 9, 1]);
  });
});
