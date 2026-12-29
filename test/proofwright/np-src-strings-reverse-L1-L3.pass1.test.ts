import { describe, expect, it } from 'vitest';
import { reverseChars } from '../../src/strings/reverse';

describe('reverseChars (src/strings/reverse.ts lines 1-3)', () => {
  it('reverses code units, including spaces and punctuation', () => {
    expect(reverseChars('abc')).toBe('cba');
    expect(reverseChars('')).toBe('');
    expect(reverseChars('a')).toBe('a');
    expect(reverseChars('ab c')).toBe('c ba');
    expect(reverseChars('a,b!')).toBe('!b,a');
  });

  it('is an involution', () => {
    expect(reverseChars(reverseChars('hello world'))).toBe('hello world');
  });
});
