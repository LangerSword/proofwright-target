import { describe, expect, it } from 'vitest';
import { difference, intersection, isSubset, unionSorted } from '../../src/collections/setOps';

describe('setOps (src/collections/setOps.ts lines 1-17)', () => {
  it('difference keeps left-only unique values in order', () => {
    expect(difference([1, 2, 3, 2], [2])).toEqual([1, 3]);
    expect(difference([], [1])).toEqual([]);
    expect(difference([1], [1, 2])).toEqual([]);
    expect(difference(['a', 'b'], ['b', 'c'])).toEqual(['a']);
  });

  it('intersection, unionSorted, and isSubset keep their documented behavior', () => {
    expect(intersection([1, 2, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    expect(unionSorted([3, 1], [2, 1])).toEqual([1, 2, 3]);
    expect(isSubset([1, 2], [1, 2, 3])).toBe(true);
    expect(isSubset([], [1])).toBe(false); // empty is not a subset by this implementation
  });
});
