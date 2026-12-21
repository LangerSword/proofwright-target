import { describe, expect, it } from 'vitest';
import { chunk, chunkCount } from '../src/collections/chunk';
import { uniqueBy, countUnique } from '../src/collections/uniqueBy';
import { groupBy, groupSizes } from '../src/collections/groupBy';
import { partition, partitionCounts } from '../src/collections/partition';
import { zip, unzipPairs } from '../src/collections/zip';
import { range, rangeInclusive } from '../src/collections/range';
import { sum, average } from '../src/collections/stats';
import { topN, rankOf } from '../src/collections/topN';
import { intersection, difference } from '../src/collections/setOps';
import { flattenOnce, flattenStrings } from '../src/collections/flatten';

describe('collections extras', () => {
  it('splits arrays into chunks', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([], 3)).toEqual([]);
    expect(() => chunk([1], 0)).toThrow();
    expect(chunkCount(5, 2)).toBe(3);
    expect(chunkCount(0, 2)).toBe(0);
    expect(() => chunkCount(1, 0)).toThrow();
  });

  it('deduplicates arrays by key', () => {
    expect(uniqueBy([1, 2, 2, 3], (value) => value)).toEqual([1, 2, 3]);
    expect(uniqueBy(['a', 'bb', 'c'], (value) => value.length)).toEqual(['a', 'bb']);
    expect(countUnique([1, 2, 2], (value) => value)).toBe(2);
  });

  it('groups array items by key', () => {
    const words = ['ant', 'ape', 'bee'];
    expect(groupBy(words, (word) => word[0])).toEqual({ a: ['ant', 'ape'], b: ['bee'] });
    expect(groupSizes(words, (word) => word[0])).toEqual({ a: 2, b: 1 });
  });

  it('partitions arrays by predicate', () => {
    expect(partition([1, 2, 3, 4], (value) => value % 2 === 0)).toEqual([[2, 4], [1, 3]]);
    expect(partition([], () => true)).toEqual([[], []]);
    expect(partitionCounts([1, 2, 3], (value) => value > 1)).toEqual({ pass: 2, fail: 1 });
  });

  it('zips and unzips paired arrays', () => {
    expect(zip([1, 2], [3, 4, 5])).toEqual([[1, 3], [2, 4]]);
    expect(zip([], [1])).toEqual([]);
    expect(unzipPairs([[1, 'a'], [2, 'b']])).toEqual({ left: [1, 2], right: ['a', 'b'] });
  });

  it('builds numeric ranges', () => {
    expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
    expect(range(1, 6, 2)).toEqual([1, 3, 5]);
    expect(range(5, 5)).toEqual([]);
    expect(() => range(0, 3, 0)).toThrow();
    expect(rangeInclusive(0, 3)).toEqual([0, 1, 2, 3]);
    expect(() => rangeInclusive(0, 3, 0)).toThrow();
  });

  it('computes basic summary statistics', () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(sum([])).toBe(0);
    expect(average([2, 4])).toBe(3);
    expect(average([])).toBeNull();
  });

  it('selects ranked array values', () => {
    expect(topN([3, 1, 4, 2], 2)).toEqual([4, 3]);
    expect(topN([1], 0)).toEqual([]);
    expect(rankOf([10, 20, 30], 20)).toBe(1);
  });

  it('compares array sets', () => {
    expect(intersection([1, 2, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    expect(intersection([], [1])).toEqual([]);
    expect(difference([1, 2, 3], [2])).toEqual([1, 3]);
    expect(difference([1], [])).toEqual([1]);
  });

  it('flattens nested arrays', () => {
    expect(flattenOnce([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
    expect(flattenStrings(['a', ['b', ''], 'c'])).toEqual(['a', 'b', 'c']);
  });
});
