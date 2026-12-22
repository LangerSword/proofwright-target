import { describe, expect, it } from 'vitest';
import { isBase64Shape } from '../../src/encoding/base64Encoding';

describe('isBase64Shape (src/encoding/base64Encoding.ts lines 15-17)', () => {
  it('returns false for empty and whitespace-only inputs after trimming', () => {
    expect(isBase64Shape('')).toBe(false);
    expect(isBase64Shape('   ')).toBe(false);
    expect(isBase64Shape('\t\n')).toBe(false);
  });

  it('returns true for valid base64 shapes with and without padding', () => {
    expect(isBase64Shape('aGk=')).toBe(true);
    expect(isBase64Shape('aGVsbG8=')).toBe(true);
    expect(isBase64Shape('YWJj')).toBe(true);
    expect(isBase64Shape('YWJjZA==')).toBe(true);
  });

  it('trims surrounding whitespace before checking length and shape', () => {
    expect(isBase64Shape('  YWJj  ')).toBe(true);
    expect(isBase64Shape('\tYWJj\n')).toBe(true);
    expect(isBase64Shape(' aGk= ')).toBe(true);
    expect(isBase64Shape('  !!!!  ')).toBe(false);
  });

  it('rejects lengths whose modulo 4 is non-zero even when characters are valid', () => {
    expect(isBase64Shape('A')).toBe(false);
    expect(isBase64Shape('AB')).toBe(false);
    expect(isBase64Shape('ABC')).toBe(false);
    expect(isBase64Shape('ABCDE')).toBe(false);
    expect(isBase64Shape('AAB')).toBe(false);
  });

  it('rejects invalid characters even when length is divisible by 4', () => {
    expect(isBase64Shape('bad!')).toBe(false);
    expect(isBase64Shape('ab_d')).toBe(false);
    expect(isBase64Shape('ab-d')).toBe(false);
    expect(isBase64Shape('ab d')).toBe(false);
    expect(isBase64Shape('====')).toBe(false);
  });

  it('rejects padding in invalid positions or more than two symbols', () => {
    expect(isBase64Shape('aG=k')).toBe(false);
    expect(isBase64Shape('a===k')).toBe(false);
    expect(isBase64Shape('====')).toBe(false);
    expect(isBase64Shape('aGk===')).toBe(false);
    expect(isBase64Shape('YQ==')).toBe(true);
  });

  it('enforces the two-padding-symbol boundary', () => {
    expect(isBase64Shape('YQ==')).toBe(true);
    expect(isBase64Shape('YQ=')).toBe(false);
    expect(isBase64Shape('YQ===')).toBe(false);
  });
});
