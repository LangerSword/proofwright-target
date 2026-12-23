import { describe, expect, it } from 'vitest';
import { isSubset } from '../../src/collections/setOps';

describe('isSubset (src/collections/setOps.ts lines 16-17)', () => {
  it('returns false when small is empty, even if big is empty or non-empty', () => {
    expect(isSubset<string>([], [])).toBe(false);
    expect(isSubset<string>([], ['a', 'b'])).toBe(false);
    expect(isSubset<number>([], [1])).toBe(false);
  });

  it('returns true when every item of small is present in big', () => {
    expect(isSubset(['a'], ['a'])).toBe(true);
    expect(isSubset(['a'], ['a', 'b', 'c'])).toBe(true);
    expect(isSubset([1, 3], [3, 2, 1])).toBe(true);
    expect(isSubset([2, 2, 2], [2])).toBe(true);
  });

  it('returns false when any single item of small is absent from big', () => {
    expect(isSubset(['a'], ['b'])).toBe(false);
    expect(isSubset(['a', 'b'], ['a'])).toBe(false);
    expect(isSubset(['a', 'b'], ['a', 'z'])).toBe(false);
    expect(isSubset([1, 2, 3], [1, 3])).toBe(false);
  });

  it('returns false when big is empty and small is non-empty', () => {
    expect(isSubset(['a'], [])).toBe(false);
    expect(isSubset([1], [])).toBe(false);
  });

  it('distinguishes same-size equal and unequal arrays', () => {
    expect(isSubset([1, 2], [1, 2])).toBe(true);
    expect(isSubset([1, 2], [2, 1])).toBe(true);
    expect(isSubset([1, 2], [1, 3])).toBe(false);
  });
});
