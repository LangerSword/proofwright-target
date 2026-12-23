import { describe, expect, it } from 'vitest';
import { isReversedPair } from '../../src/strings/reverse';

describe('isReversedPair (src/strings/reverse.ts line 14)', () => {
  it('returns false for the empty left side even when the right side is empty', () => {
    expect(isReversedPair('', '')).toBe(false);
  });

  it('returns false for the empty left side even when the right side is non-empty', () => {
    expect(isReversedPair('', 'a')).toBe(false);
    expect(isReversedPair('', 'cba')).toBe(false);
  });

  it('returns true for a single-character left side matching its reverse (length > 0 boundary)', () => {
    expect(isReversedPair('a', 'a')).toBe(true);
  });

  it('returns true when b is the exact reversal of a non-empty a', () => {
    expect(isReversedPair('ab', 'ba')).toBe(true);
    expect(isReversedPair('racecar', 'racecar')).toBe(true);
  });

  it('returns false when a is non-empty and b is not the reversal of a', () => {
    expect(isReversedPair('ab', 'ab')).toBe(false);
    expect(isReversedPair('ab', 'x')).toBe(false);
    expect(isReversedPair('abc', '')).toBe(false);
  });
});
