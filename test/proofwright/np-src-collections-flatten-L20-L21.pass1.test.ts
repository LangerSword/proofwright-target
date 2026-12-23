import { describe, expect, it } from 'vitest';
import { depthOf } from '../../src/collections/flatten';

describe('depthOf', () => {
  it('returns 0 for non-array values (first sub-condition alone true)', () => {
    expect(depthOf(42)).toBe(0);
    expect(depthOf('abc')).toBe(0);
    expect(depthOf(null)).toBe(0);
    expect(depthOf(undefined)).toBe(0);
    expect(depthOf({ a: [1, [2]] })).toBe(0);
    expect(depthOf(true)).toBe(0);
  });

  it('returns 0 for empty arrays (second sub-condition alone true)', () => {
    expect(depthOf([])).toBe(0);
    expect(depthOf(new Array<unknown>())).toBe(0);
  });

  it('returns 1 for flat non-empty arrays', () => {
    expect(depthOf([1])).toBe(1);
    expect(depthOf([1, 2, 3])).toBe(1);
    expect(depthOf(['a', null, undefined, {}])).toBe(1);
  });

  it('returns 1 for a non-empty array of empty arrays', () => {
    expect(depthOf([[]])).toBe(1);
    expect(depthOf([[], []])).toBe(1);
  });

  it('returns the nesting depth for nested arrays', () => {
    expect(depthOf([1, [2, 3]])).toBe(2);
    expect(depthOf([[[]]])).toBe(2);
    expect(depthOf([1, [2, [3, [4]]]])).toBe(4);
  });

  it('uses the maximum depth among siblings', () => {
    expect(depthOf([[], [[], [1]]])).toBe(3);
    expect(depthOf([[[1]], [2]])).toBe(3);
  });

  it('does not mutate the input array', () => {
    const input: unknown[] = [1, [2, [3]]];
    expect(depthOf(input)).toBe(3);
    expect(input).toEqual([1, [2, [3]]]);
  });
});
