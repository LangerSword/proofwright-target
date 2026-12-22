import { describe, expect, it } from 'vitest';
import { sharedLetterCount } from '../../src/strings/anagram';

describe('sharedLetterCount', () => {
  it('counts a shared letter once when available is exactly 1', () => {
    expect(sharedLetterCount('a', 'a')).toBe(1);
    expect(sharedLetterCount('x', 'x!')).toBe(1);
  });

  it('stops counting a letter once its available count reaches 0', () => {
    expect(sharedLetterCount('a', 'aa')).toBe(1);
    expect(sharedLetterCount('a', 'aaa')).toBe(1);
    expect(sharedLetterCount('a', 'baab')).toBe(1);
  });

  it('returns 0 when the only letter in b is absent from a', () => {
    expect(sharedLetterCount('a', 'b')).toBe(0);
    expect(sharedLetterCount('abc', 'xyz')).toBe(0);
  });

  it('handles repeated letters with exact multiplicity', () => {
    expect(sharedLetterCount('aab', 'ab')).toBe(2);
    expect(sharedLetterCount('aa', 'a')).toBe(1);
    expect(sharedLetterCount('ab', 'aab')).toBe(2);
    expect(sharedLetterCount('aabbc', 'abcabc')).toBe(5);
  });

  it('is case-insensitive and ignores non-letters', () => {
    expect(sharedLetterCount('Listen', 'Silent')).toBe(6);
    expect(sharedLetterCount('a!1b', 'b?a')).toBe(2);
    expect(sharedLetterCount('...', '...')).toBe(0);
  });

  it('returns 0 for empty inputs on either side', () => {
    expect(sharedLetterCount('', 'abc')).toBe(0);
    expect(sharedLetterCount('abc', '')).toBe(0);
    expect(sharedLetterCount('', '')).toBe(0);
  });
});
