import { describe, expect, it } from 'vitest';
import { zipIsBalanced } from '../../src/collections/zip';

describe('zipIsBalanced (src/collections/zip.ts line 28)', () => {
  it('returns true when both arrays have equal non-empty lengths', () => {
    expect(zipIsBalanced([1], ['a'])).toBe(true);
    expect(zipIsBalanced([1, 2, 3], ['a', 'b', 'c'])).toBe(true);
  });

  it('returns false when both arrays are empty (equal lengths, but length > 0 is false)', () => {
    expect(zipIsBalanced([], [])).toBe(false);
  });

  it('returns false when lengths differ, in either direction', () => {
    expect(zipIsBalanced([1, 2], ['a'])).toBe(false);
    expect(zipIsBalanced([1], ['a', 'b'])).toBe(false);
    expect(zipIsBalanced([], ['a'])).toBe(false);
    expect(zipIsBalanced(['a'], [])).toBe(false);
  });
});
