import { describe, expect, it } from 'vitest';
import { intRange } from '../../src/parsers/intList';

describe('intRange (src/parsers/intList.ts lines 29-31)', () => {
  it('returns 0 for an empty list (length 0 boundary, line 29 true branch)', () => {
    expect(intRange([])).toBe(0);
  });

  it('returns 0 for a single-element list (max - min = 0, line 30/31 non-empty path)', () => {
    expect(intRange([5])).toBe(0);
    expect(intRange([-3])).toBe(0);
    expect(intRange([0])).toBe(0);
  });

  it('returns max - min for two elements at boundary around zero', () => {
    expect(intRange([0, 1])).toBe(1);
    expect(intRange([1, 0])).toBe(1);
    expect(intRange([-1, 0])).toBe(1);
  });

  it('returns max - min for unsorted multi-element lists', () => {
    expect(intRange([3, 1, 2])).toBe(2);
    expect(intRange([10, -5, 3])).toBe(15);
    expect(intRange([-10, -2, -7])).toBe(8);
  });

  it('uses the full span of large and repeated values', () => {
    expect(intRange([100, 100, 100])).toBe(0);
    expect(intRange([0, 1000, 500])).toBe(1000);
    expect(intRange([-1000, 1000])).toBe(2000);
  });
});
