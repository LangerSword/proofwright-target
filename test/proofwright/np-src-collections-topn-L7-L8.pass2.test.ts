import { describe, expect, it } from 'vitest';
import { topN, bottomN } from '../../src/collections/topN';

describe('topN (src/collections/topN.ts lines 7-8)', () => {
  it('returns [] at the exact boundary count === 0 without touching the sort path', () => {
    expect(topN([3, 1, 2], 0)).toEqual([]);
    expect(topN([], 0)).toEqual([]);
  });

  it('returns [] just below the boundary at count === -1 (kills <= -> <)', () => {
    expect(topN([4, 2, 9], -1)).toEqual([]);
    expect(topN([5], -1)).toEqual([]);
    expect(topN([], -1)).toEqual([]);
  });

  it('returns [] well below the boundary at larger negative counts', () => {
    expect(topN([1, 2, 3], -2)).toEqual([]);
    expect(topN([1, 2, 3], -99)).toEqual([]);
  });

  it('returns the single largest value just above the boundary at count === 1', () => {
    expect(topN([3, 1, 2], 1)).toEqual([3]);
    expect(topN([-5, -1, -10], 1)).toEqual([-1]);
  });

  it('executes the line-8 sort/slice body and returns exact descending order', () => {
    expect(topN([3, 1, 2], 2)).toEqual([3, 2]);
    expect(topN([10, 20, 30], 3)).toEqual([30, 20, 10]);
    expect(topN([5, 5, 1], 2)).toEqual([5, 5]);
  });

  it('clamps the slice when count exceeds the array length', () => {
    expect(topN([2, 8], 5)).toEqual([8, 2]);
    expect(topN([], 3)).toEqual([]);
  });

  it('does not mutate the input array on the line-8 path', () => {
    const input = [3, 1, 2];
    expect(topN(input, 2)).toEqual([3, 2]);
    expect(input).toEqual([3, 1, 2]);
  });

  it('bottomN shares the same boundary behavior: <= 0 short-circuits, positive sorts ascending', () => {
    expect(bottomN([3, 1, 2], 0)).toEqual([]);
    expect(bottomN([4, 2, 9], -1)).toEqual([]);
    expect(bottomN([3, 1, 2], 1)).toEqual([1]);
    expect(bottomN([3, 1, 2], 2)).toEqual([1, 2]);
  });
});
