import { describe, expect, it } from 'vitest';
import { getQueryParam } from '../../src/parsers/query';

describe('getQueryParam (src/parsers/query.ts lines 20-23)', () => {
  it('returns the decoded value when key is present and non-empty', () => {
    expect(getQueryParam('a=hello', 'a')).toBe('hello');
    expect(getQueryParam('?a=hello', 'a')).toBe('hello');
    expect(getQueryParam('a=hello+world&b=2', 'a')).toBe('hello world');
    expect(getQueryParam('a=hello%20world&b=2', 'b')).toBe('2');
  });

  it('returns default fallback "" when key is missing (value === undefined)', () => {
    expect(getQueryParam('a=1&b=2', 'c')).toBe('');
    expect(getQueryParam('', 'a')).toBe('');
    expect(getQueryParam('?', 'a')).toBe('');
    expect(getQueryParam('a=1', 'A')).toBe('');
  });

  it('returns exact custom fallback when key is missing', () => {
    expect(getQueryParam('a=1', 'missing', 'FALLBACK')).toBe('FALLBACK');
    expect(getQueryParam('?b=2', 'a', '0')).toBe('0');
  });

  it('returns fallback when value is present but empty (value.length === 0)', () => {
    expect(getQueryParam('a=', 'a')).toBe('');
    expect(getQueryParam('a=', 'a', 'FALLBACK')).toBe('FALLBACK');
    expect(getQueryParam('?a=&b=2', 'a', 'none')).toBe('none');
    expect(getQueryParam('a&b=2', 'a', 'none')).toBe('none');
  });

  it('handles both || operands falsy vs truthy independently', () => {
    // value undefined: short-circuits on first operand, fallback returned
    expect(getQueryParam('x=1', 'y', 'fb')).toBe('fb');
    // value defined but empty: second operand hit, fallback returned
    expect(getQueryParam('y=', 'y', 'fb')).toBe('fb');
    // value defined and non-empty: neither operand true, value returned
    expect(getQueryParam('y=ok', 'y', 'fb')).toBe('ok');
  });

  it('returns the non-empty value even when an explicit fallback is given', () => {
    expect(getQueryParam('name=Ada&age=37', 'name', 'anon')).toBe('Ada');
    expect(getQueryParam('name=Ada&age=37', 'age', '0')).toBe('37');
  });

  it('falls back on empty parsed query produced from trailing separators', () => {
    expect(getQueryParam('&&&', 'a', 'fb')).toBe('fb');
    expect(getQueryParam('a=1&&', 'b', 'fb')).toBe('fb');
  });
});
