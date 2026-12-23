import { describe, expect, it } from 'vitest';
import { isExactAnagram } from '../../src/strings/anagram';

// Target line 30: `return a !== b && isAnagram(a, b);`
// Line 30 uses short-circuit `&&`: the right operand `isAnagram(a, b)` only runs
// when `a !== b` is true, so reachability of the second operand requires two
// literally distinct strings whose sorted-letter forms match.
describe('isExactAnagram line 30: a !== b && isAnagram(a, b)', () => {
  it('boundary triple on the anagram relation: equal text, one-letter off, and exact anagram', () => {
    // Identical strings: a !== b is false, so the result is false.
    expect(isExactAnagram('abc', 'abc')).toBe(false);
    // One letter off: a !== b is true but isAnagram is false.
    expect(isExactAnagram('abc', 'abd')).toBe(false);
    // Distinct strings with identical sorted letters: both operands true.
    expect(isExactAnagram('abc', 'cba')).toBe(true);
  });

  it('returns true for distinct anagram pair "listen" / "silent" (reaches line 30 right operand)', () => {
    // 'listen' !== 'silent' passes the left operand, so isAnagram runs on line 30.
    expect(isExactAnagram('listen', 'silent')).toBe(true);
  });

  it('is symmetric for both argument orders of "listen" / "silent"', () => {
    expect(isExactAnagram('listen', 'silent')).toBe(true);
    expect(isExactAnagram('silent', 'listen')).toBe(true);
  });

  it('branch isolation (left false, right true): identical strings give false even though isAnagram is true', () => {
    // a === b so left operand is false; isAnagram('listen', 'listen') would be true.
    // Kills `&&` -> `||` (which would return true) and removal of `a !== b`.
    expect(isExactAnagram('listen', 'listen')).toBe(false);
    expect(isExactAnagram('', '')).toBe(false);
  });

  it('branch isolation (left true, right false): non-anagram distinct strings give false', () => {
    // a !== b is true; isAnagram('listen', 'google') is false.
    // Kills `&&` -> `||` (which would return true) and removal of isAnagram.
    expect(isExactAnagram('listen', 'google')).toBe(false);
  });

  it('compares normalized strings: case and punctuation differences make it exact', () => {
    // Raw strings differ (a !== b true) and normalized forms both sort to 'eilnst'.
    expect(isExactAnagram('Listen', 'silent')).toBe(true);
    expect(isExactAnagram('listen!', 'silent')).toBe(true);
  });

  it('rejects distinct inputs that normalize to empty (length guard inside isAnagram)', () => {
    expect(isExactAnagram('', '!')).toBe(false);
    expect(isExactAnagram('123', '456')).toBe(false);
  });
});
