import { describe, expect, it } from 'vitest';
import { majorityPass, partition } from '../../src/collections/partition';

describe('majorityPass (src/collections/partition.ts lines 22-23)', () => {
  it('returns false on an exact tie (kills > to >= mutation)', () => {
    expect(majorityPass([1, 2], (value) => value === 1)).toBe(false);
    expect(majorityPass([1, 2], (value) => value === 2)).toBe(false);
    expect(majorityPass(['a', 'b', 'c', 'd'], (value) => value === 'a' || value === 'b')).toBe(false);
  });

  it('returns true with one more pass than fail', () => {
    expect(majorityPass([1, 2, 3], (value) => value !== 3)).toBe(true);
    expect(majorityPass(['x', 'x', 'y'], (value) => value === 'x')).toBe(true);
  });

  it('returns false with one fewer pass than fail', () => {
    expect(majorityPass([1, 2, 3], (value) => value === 3)).toBe(false);
    expect(majorityPass([true, false, false], (value) => value)).toBe(false);
  });

  it('returns false for an empty array', () => {
    expect(majorityPass([], () => true)).toBe(false);
  });

  it('handles single-element arrays on both sides', () => {
    expect(majorityPass([1], () => true)).toBe(true);
    expect(majorityPass([1], () => false)).toBe(false);
  });

  it('evaluates predicate once per item and respects item order', () => {
    const seen: number[] = [];
    const result = majorityPass([10, 20, 30, 40], (value) => {
      seen.push(value);
      return value % 20 === 0;
    });
    expect(seen).toEqual([10, 20, 30, 40]);
    expect(result).toBe(false);
  });

  it('is consistent with partition ordering and counts', () => {
    const [pass, fail] = partition([3, 4, 5, 6], (value) => value % 2 === 0);
    expect(pass).toEqual([4, 6]);
    expect(fail).toEqual([3, 5]);
    expect(majorityPass([3, 4, 5, 6], (value) => value % 2 === 0)).toBe(false);
  });
});
