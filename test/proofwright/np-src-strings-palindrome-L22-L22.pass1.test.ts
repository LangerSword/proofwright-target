import { describe, expect, it } from 'vitest';
import { isStrictPalindrome } from '../../src/strings/palindrome';

describe('isStrictPalindrome (src/strings/palindrome.ts line 22)', () => {
  it('returns false for an empty string (length boundary 0)', () => {
    expect(isStrictPalindrome('')).toBe(false);
  });

  it('returns true for a single-character string (length boundary 1)', () => {
    expect(isStrictPalindrome('a')).toBe(true);
  });

  it('returns true for two identical characters', () => {
    expect(isStrictPalindrome('aa')).toBe(true);
  });

  it('returns false for two distinct characters (length > 0 true, equality false)', () => {
    expect(isStrictPalindrome('ab')).toBe(false);
  });

  it('returns true for a multi-character palindrome', () => {
    expect(isStrictPalindrome('aba')).toBe(true);
    expect(isStrictPalindrome('abcba')).toBe(true);
  });

  it('returns false for a multi-character non-palindrome', () => {
    expect(isStrictPalindrome('abca')).toBe(false);
  });

  it('is strict about case (no normalization)', () => {
    expect(isStrictPalindrome('Aa')).toBe(false);
    expect(isStrictPalindrome('Aba')).toBe(false);
    expect(isStrictPalindrome('ABBA')).toBe(true);
  });

  it('is strict about punctuation and whitespace (no normalization)', () => {
    expect(isStrictPalindrome('a b')).toBe(false);
    expect(isStrictPalindrome(' aba')).toBe(false);
    expect(isStrictPalindrome('!a!')).toBe(true);
  });
});
