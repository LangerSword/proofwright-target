import { describe, expect, it } from 'vitest';
import { asciiRatio } from '../../src/encoding/unicodeEscape';

describe('asciiRatio (src/encoding/unicodeEscape.ts lines 16-18)', () => {
  it('returns 1 for the empty string (input.length === 0 takes the early return)', () => {
    expect(asciiRatio('')).toBe(1);
  });

  it('returns 1 for non-empty all-ASCII input (input.length === 0 is false, every code <= 0x7e)', () => {
    expect(asciiRatio('a')).toBe(1);
    expect(asciiRatio('plain')).toBe(1);
  });

  it('treats 0x7e (tilde) as ASCII and 0x7f as non-ASCII at the exact boundary', () => {
    expect(asciiRatio('~')).toBe(1);
    expect(asciiRatio('a~')).toBe(1);
    expect(asciiRatio('\x7f')).toBe(0);
    expect(asciiRatio('a\x7f')).toBe(0.5);
  });

  it('counts control characters including NUL as ASCII (code 0 is <= 0x7e)', () => {
    expect(asciiRatio('\u0000')).toBe(1);
    expect(asciiRatio('\n\t ')).toBe(1);
  });

  it('returns 0 when no character is ASCII', () => {
    expect(asciiRatio('é')).toBe(0);
    expect(asciiRatio('éé')).toBe(0);
    expect(asciiRatio('😀')).toBe(0);
  });

  it('computes exact mixed ratios', () => {
    expect(asciiRatio('aé')).toBe(0.5);
    expect(asciiRatio('café')).toBe(0.75);
    expect(asciiRatio('éab')).toBe(0.67);
  });

  it('counts code points but divides by UTF-16 length for astral characters', () => {
    // 'a😀' has length 3 (surrogate pair) and 1 ASCII code point out of 2 code points.
    expect(asciiRatio('a😀')).toBe(0.33);
    expect(asciiRatio('😀a')).toBe(0.33);
  });

  it('rounds the percentage half-up at exact .5 boundaries', () => {
    // 1/8 = 12.5% -> 13 -> 0.13
    expect(asciiRatio('aééééééé')).toBe(0.13);
    // 7/8 = 87.5% -> 88 -> 0.88
    expect(asciiRatio('abcdefgé')).toBe(0.88);
    // 3/8 = 37.5% -> 38 -> 0.38
    expect(asciiRatio('abcééééé')).toBe(0.38);
  });

  it('rounds down below .5 and up above .5', () => {
    // 1/3 = 33.33% -> 0.33
    expect(asciiRatio('aéé')).toBe(0.33);
    // 2/3 = 66.67% -> 0.67
    expect(asciiRatio('abé')).toBe(0.67);
  });
});
