import { describe, expect, it } from 'vitest';
import { isAsciiText } from '../../src/encoding/unicodeEscape';

describe('isAsciiText (src/encoding/unicodeEscape.ts line 22)', () => {
  it('returns true for empty input', () => {
    expect(isAsciiText('')).toBe(true);
  });

  it('returns true for ASCII characters including the exact 0x7e boundary (~)', () => {
    expect(isAsciiText('\u0000')).toBe(true);
    expect(isAsciiText('A')).toBe(true);
    expect(isAsciiText('hello world 123 !@#')).toBe(true);
    expect(isAsciiText('}')).toBe(true);
    expect(isAsciiText('~')).toBe(true);
  });

  it('returns false one step outside the 0x7e boundary (0x7f DEL)', () => {
    expect(isAsciiText('\u007f')).toBe(false);
    expect(isAsciiText('\u0080')).toBe(false);
    expect(isAsciiText('a\u007f')).toBe(false);
    expect(isAsciiText('\u007fa')).toBe(false);
  });

  it('returns false for non-ASCII characters in multi-character strings', () => {
    expect(isAsciiText('abc')).toBe(true);
    expect(isAsciiText('abcé')).toBe(false);
    expect(isAsciiText('éabc')).toBe(false);
    expect(isAsciiText('a~b\u007fc')).toBe(false);
  });

  it('handles astral code points as non-ASCII', () => {
    expect(isAsciiText('\u{1f600}')).toBe(false);
    expect(isAsciiText('\u{10000}')).toBe(false);
  });

  it('returns false for characters just above the boundary in each non-ASCII class', () => {
    expect(isAsciiText('\u009f')).toBe(false);
    expect(isAsciiText('\u00a0')).toBe(false);
    expect(isAsciiText('\uffff')).toBe(false);
  });
});
