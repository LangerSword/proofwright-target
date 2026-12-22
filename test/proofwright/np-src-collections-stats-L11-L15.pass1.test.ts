import { describe, expect, it } from 'vitest';
import { median } from '../../src/collections/stats';

describe('median (src/collections/stats.ts lines 11-15)', () => {
  it('returns null for an empty array (line 11 true branch)', () => {
    expect(median([])).toBeNull();
  });

  it('returns the only element for a single-element array (odd length boundary)', () => {
    expect(median([42])).toBe(42);
    expect(median([-7])).toBe(-7);
    expect(median([0])).toBe(0);
  });

  it('returns the middle element for odd lengths (line 14 true branch)', () => {
    expect(median([1, 2, 3])).toBe(2);
    expect(median([5, 1, 3])).toBe(3);
    expect(median([10, 20, 30, 40, 50])).toBe(30);
    expect(median([-3, -1, -2])).toBe(-2);
  });

  it('returns the exact average of the two middle elements for even lengths (line 14 false, line 15)', () => {
    expect(median([1, 2])).toBe(1.5);
    expect(median([2, 1])).toBe(1.5);
    expect(median([1, 2, 3, 4])).toBe(2.5);
    expect(median([4, 1, 3, 2])).toBe(2.5);
    expect(median([10, 20, 30, 40, 50, 60])).toBe(35);
  });

  it('sorts numerically, not lexicographically, before picking the middle', () => {
    expect(median([100, 2, 30])).toBe(30);
    expect(median([2, 100])).toBe(51);
    expect(median([10, 9, 100, 2])).toBe(9.5);
  });

  it('handles duplicates and fractional inputs exactly', () => {
    expect(median([4, 4, 4])).toBe(4);
    expect(median([4, 4])).toBe(4);
    expect(median([0.5, 1.5])).toBe(1);
    expect(median([1.25, 2.25, 3.25])).toBe(2.25);
  });

  it('does not mutate the input array', () => {
    const input = [3, 1, 2];
    expect(median(input)).toBe(2);
    expect(input).toEqual([3, 1, 2]);
  });

  it('treats length 1 vs length 2 as the odd/even parity boundary', () => {
    expect(median([8])).toBe(8);
    expect(median([8, 10])).toBe(9);
  });

  it('handles negative and mixed-sign middle values', () => {
    expect(median([-4, -2])).toBe(-3);
    expect(median([-4, 2])).toBe(-1);
    expect(median([-10, 0, 10])).toBe(0);
  });
});
