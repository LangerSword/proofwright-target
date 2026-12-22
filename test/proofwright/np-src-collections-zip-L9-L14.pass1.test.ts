import { describe, expect, it } from 'vitest';
import { zipLongest } from '../../src/collections/zip';

describe('zipLongest (src/collections/zip.ts lines 9-14)', () => {
  it('returns an empty array when both inputs are empty', () => {
    expect(zipLongest<number, string>([], [])).toEqual([]);
  });

  it('truncates to the shorter side when lengths are equal with no fill needed', () => {
    expect(zipLongest([1, 2], ['a', 'b'])).toEqual([
      [1, 'a'],
      [2, 'b'],
    ]);
    expect(zipLongest([], ['a', 'b'])).toEqual([
      [null, 'a'],
      [null, 'b'],
    ]);
  });

  it('pads the right side with null when left is longer', () => {
    expect(zipLongest([1, 2, 3], ['a'])).toEqual([
      [1, 'a'],
      [2, null],
      [3, null],
    ]);
  });

  it('pads the left side with null when right is longer', () => {
    expect(zipLongest(['a'], [1, 2, 3])).toEqual([
      ['a', 1],
      [null, 2],
      [null, 3],
    ]);
  });

  it('uses the exact length boundary so the first missing index is filled', () => {
    expect(zipLongest([0, 1], [10])).toEqual([
      [0, 10],
      [1, null],
    ]);
    expect(zipLongest([0], [10, 11])).toEqual([
      [0, 10],
      [null, 11],
    ]);
  });

  it('pads both sides with the provided fill value when supplied', () => {
    expect(zipLongest([1, 2, 3], ['a', 'b'], 0)).toEqual([
      [1, 'a'],
      [2, 'b'],
      [3, 0],
    ]);
    expect(zipLongest(['a', 'b'], [1, 2, 3], 0)).toEqual([
      ['a', 1],
      ['b', 2],
      [0, 3],
    ]);
  });

  it('returns distinct pairs without mutating the inputs', () => {
    const left = [1, 2];
    const right = [10, 20, 30];
    const result = zipLongest(left, right, -1);
    expect(result).toEqual([
      [1, 10],
      [2, 20],
      [-1, 30],
    ]);
    expect(left).toEqual([1, 2]);
    expect(right).toEqual([10, 20, 30]);
  });
});
