import { describe, expect, it } from 'vitest';
import { charFrequency } from '../../src/strings/charStats';

describe('charFrequency (src/strings/charStats.ts lines 12-16)', () => {
  it('returns an empty record for empty input', () => {
    expect(charFrequency('')).toEqual({});
  });

  it('counts each character of a simple lowercase word', () => {
    expect(charFrequency('abc')).toEqual({ a: 1, b: 1, c: 1 });
  });

  it('lowercases uppercase input before counting', () => {
    expect(charFrequency('AbA')).toEqual({ a: 2, b: 1 });
  });

  it('skips ASCII space characters entirely', () => {
    expect(charFrequency(' ')).toEqual({});
    expect(charFrequency('a b')).toEqual({ a: 1, b: 1 });
    expect(charFrequency('a   b')).toEqual({ a: 1, b: 1 });
  });

  it('treats non-space whitespace and punctuation as countable characters', () => {
    expect(charFrequency('a\tb')).toEqual({ a: 1, b: 1, '\t': 1 });
    expect(charFrequency('a-b')).toEqual({ a: 1, b: 1, '-': 1 });
  });

  it('increments existing keys from their prior count', () => {
    expect(charFrequency('aabba')).toEqual({ a: 3, b: 2 });
    expect(charFrequency('zzz')).toEqual({ z: 3 });
  });

  it('keeps insertion order of first occurrence', () => {
    expect(Object.keys(charFrequency('cabca'))).toEqual(['c', 'a', 'b']);
  });
});
