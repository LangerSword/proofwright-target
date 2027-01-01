import { describe, expect, it } from 'vitest';
import { depthOf, flattenDeep, flattenOnce, flattenStrings } from '../../src/collections/flatten';

describe('flatten helpers (src/collections/flatten.ts lines 1-25)', () => {
  it('flattens exactly one level and keeps scalars in place', () => {
    expect(flattenOnce([1, [2, 3], [4], 5])).toEqual([1, 2, 3, 4, 5]);
    expect(flattenOnce([])).toEqual([]);
    expect(flattenOnce([[1, [2]]])).toEqual([1, [2]]); // one level only
  });

  it('deep-flattens nested arrays and drops empty arrays', () => {
    expect(flattenDeep([1, [2, [3, [4]]], 5])).toEqual([1, 2, 3, 4, 5]);
    expect(flattenDeep([])).toEqual([]);
    expect(flattenDeep([[], [[]], 1])).toEqual([1]);
  });

  it('computes depth, with 0 for non-arrays and empty arrays', () => {
    expect(depthOf(1)).toBe(0);
    expect(depthOf('x')).toBe(0);
    expect(depthOf([])).toBe(0);
    expect(depthOf([1, [2, [3]]])).toBe(3);
    expect(depthOf([[]])).toBe(1);
  });

  it('flattenStrings flattens one level and drops empty strings', () => {
    expect(flattenStrings(['a', ['b', ''], ['c']])).toEqual(['a', 'b', 'c']);
    expect(flattenStrings([])).toEqual([]);
    expect(flattenStrings(['', ['']])).toEqual([]);
  });
});
