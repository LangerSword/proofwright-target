import { describe, expect, it } from 'vitest';
import { summarizeInts } from '../../src/parsers/intList';

describe('summarizeInts (src/parsers/intList.ts line 18)', () => {
  it('returns null for an empty list', () => {
    expect(summarizeInts([])).toBeNull();
  });

  it('handles a single-element list where the loop body never runs', () => {
    expect(summarizeInts([5])).toEqual({ min: 5, max: 5, sum: 5 });
    expect(summarizeInts([-7])).toEqual({ min: -7, max: -7, sum: -7 });
    expect(summarizeInts([0])).toEqual({ min: 0, max: 0, sum: 0 });
  });

  it('tracks min, max and sum across multiple values in input order', () => {
    expect(summarizeInts([3, 1, 2])).toEqual({ min: 1, max: 3, sum: 6 });
    expect(summarizeInts([10, -4, 7, 0])).toEqual({ min: -4, max: 10, sum: 13 });
  });

  it('visits every element of the loop body including the final iteration', () => {
    expect(summarizeInts([1, 2, 3, 4, 5])).toEqual({ min: 1, max: 5, sum: 15 });
    expect(summarizeInts([5, 4, 3, 2, 1])).toEqual({ min: 1, max: 5, sum: 15 });
  });

  it('preserves exact integer sums for negative and positive boundaries', () => {
    expect(summarizeInts([-100, -50, 50, 100])).toEqual({ min: -100, max: 100, sum: 0 });
    expect(summarizeInts([2147483647, -2147483648])).toEqual({
      min: -2147483648,
      max: 2147483647,
      sum: -1,
    });
  });

  it('updates min and max when values repeat', () => {
    expect(summarizeInts([2, 2, 2])).toEqual({ min: 2, max: 2, sum: 6 });
    expect(summarizeInts([4, 4, 1, 9, 9])).toEqual({ min: 1, max: 9, sum: 27 });
  });
});
