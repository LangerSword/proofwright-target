import { describe, expect, it } from 'vitest';
import { isWrappedWithin } from '../../src/strings/wrap';

describe('isWrappedWithin line 36 boundary', () => {
  it('returns true when width equals the longest line length', () => {
    expect(isWrappedWithin('abc', 3)).toBe(true);
    expect(isWrappedWithin('ab\nabc', 3)).toBe(true);
  });

  it('returns false when width is one below the longest line length', () => {
    expect(isWrappedWithin('abc', 2)).toBe(false);
    expect(isWrappedWithin('ab\nabcd', 3)).toBe(false);
  });

  it('returns true when width is one above the longest line length, and false for non-positive width', () => {
    expect(isWrappedWithin('abc', 4)).toBe(true);
    expect(isWrappedWithin('', 1)).toBe(true);
    expect(isWrappedWithin('', 0)).toBe(false);
    expect(isWrappedWithin('abc', -1)).toBe(false);
  });
});
