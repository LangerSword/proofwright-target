import { describe, expect, it } from 'vitest';
import { bottomN } from '../../src/collections/topN';

describe('bottomN', () => {
  it('returns the smallest values in ascending order', () => {
    expect(bottomN([3, 1, 4, 2], 2)).toEqual([1, 2]);
    expect(bottomN([5, 9, 2, 7, 1], 3)).toEqual([1, 2, 5]);
  });

  it('returns an empty array for non-positive counts without touching the input', () => {
    const values = [4, 1, 3];
    expect(bottomN(values, 0)).toEqual([]);
    expect(bottomN(values, -2)).toEqual([]);
    expect(bottomN([], 0)).toEqual([]);
    expect(bottomN([], 3)).toEqual([]);
    expect(values).toEqual([4, 1, 3]);
  });

  it('handles counts larger than the input and does not mutate the caller array', () => {
    const values = [8, 2, 6];
    expect(bottomN(values, 10)).toEqual([2, 6, 8]);
    expect(bottomN(values, 1)).toEqual([2]);
    expect(values).toEqual([8, 2, 6]);
  });

  it('preserves duplicates in sorted order', () => {
    expect(bottomN([2, 2, 1, 1], 3)).toEqual([1, 1, 2]);
  });
});
