import { describe, expect, it } from 'vitest';
import { palindromeScore } from '../../src/strings/palindrome';

describe('palindromeScore (src/strings/palindrome.ts lines 11-18)', () => {
  it('normalizes before taking the clean.length < 2 branch on line 12', () => {
    expect(palindromeScore('')).toBe(0);
    expect(palindromeScore('   ')).toBe(0);
    expect(palindromeScore('!')).toBe(0);
    expect(palindromeScore('a')).toBe(100);
    expect(palindromeScore('A')).toBe(100);
    expect(palindromeScore('7')).toBe(100);
    expect(palindromeScore('a!')).toBe(100);
    expect(palindromeScore('Aa')).toBe(100);
    expect(palindromeScore('A man, a plan, a canal: Panama')).toBe(100);
  });

  it('returns 0 for normalized empty input and 100 for normalized one-character input', () => {
    expect(palindromeScore('')).toBe(0);
    expect(palindromeScore('---')).toBe(0);
    expect(palindromeScore('!')).toBe(0);
    expect(palindromeScore('a')).toBe(100);
    expect(palindromeScore('Z')).toBe(100);
    expect(palindromeScore('a!')).toBe(100);
  });

  it('handles both matching and mismatching adjacent pairs when half is 1', () => {
    expect(palindromeScore('aa')).toBe(100);
    expect(palindromeScore('ab')).toBe(0);
    expect(palindromeScore('aA')).toBe(100);
    expect(palindromeScore('a-b')).toBe(0);
  });

  it('uses i < half for the line 15 loop header, so the center character is not compared', () => {
    expect(palindromeScore('aba')).toBe(100);
    expect(palindromeScore('abcba')).toBe(100);
    expect(palindromeScore('abcde')).toBe(0);
  });

  it('counts every matching pair and takes the line 16 false branch at the innermost mismatch', () => {
    expect(palindromeScore('abba')).toBe(100);
    expect(palindromeScore('abca')).toBe(50);
    expect(palindromeScore('abcda')).toBe(50);
    expect(palindromeScore('abcxba')).toBe(67);
    expect(palindromeScore('abcdea')).toBe(33);
  });
});
