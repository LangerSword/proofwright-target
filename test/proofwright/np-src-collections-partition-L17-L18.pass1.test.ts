import { describe, expect, it } from 'vitest';
import { oddEvenSplit } from '../../src/collections/partition';

describe('oddEvenSplit (src/collections/partition.ts lines 17-18)', () => {
  it('routes odd integers to odd and even integers to even, preserving order', () => {
    expect(oddEvenSplit([1, 2, 3, 4])).toStrictEqual({ odd: [1, 3], even: [2, 4] });
    expect(oddEvenSplit([2, 4, 1, 3])).toStrictEqual({ odd: [1, 3], even: [2, 4] });
  });

  it('treats absent predicate matches as empty arrays and still returns both keys', () => {
    expect(oddEvenSplit([])).toStrictEqual({ odd: [], even: [] });
    expect(oddEvenSplit([2, 4, 6])).toStrictEqual({ odd: [], even: [2, 4, 6] });
    expect(oddEvenSplit([1, 3, 5])).toStrictEqual({ odd: [1, 3, 5], even: [] });
  });

  it('pins the zero boundary: 0 and -0 are even and one step either side differs', () => {
    expect(oddEvenSplit([0])).toStrictEqual({ odd: [], even: [0] });
    expect(oddEvenSplit([-0])).toStrictEqual({ odd: [], even: [-0] });
    expect(oddEvenSplit([-1, 0, 1])).toStrictEqual({ odd: [-1, 1], even: [0] });
    expect(oddEvenSplit([-2, 2])).toStrictEqual({ odd: [], even: [-2, 2] });
  });

  it('uses Math.abs so negative odd integers are classified as odd', () => {
    expect(oddEvenSplit([-3, -2, -1])).toStrictEqual({ odd: [-3, -1], even: [-2] });
  });

  it('classifies non-integer and NaN values as failing the exact === 1 check, so they go to even', () => {
    expect(oddEvenSplit([1.5, 2.5, 3, 4])).toStrictEqual({ odd: [3], even: [1.5, 2.5, 4] });
    expect(oddEvenSplit([Number.NaN, 1])).toStrictEqual({ odd: [1], even: [Number.NaN] });
    expect(oddEvenSplit([Number.POSITIVE_INFINITY])).toStrictEqual({
      odd: [],
      even: [Number.POSITIVE_INFINITY],
    });
  });

  it('does not mutate the input array', () => {
    const input = [3, 1, 2, 4];
    const result = oddEvenSplit(input);
    expect(result).toStrictEqual({ odd: [3, 1], even: [2, 4] });
    expect(input).toStrictEqual([3, 1, 2, 4]);
  });
});
