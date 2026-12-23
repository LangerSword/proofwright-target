import { describe, expect, it } from 'vitest';
import { removeQueryParam } from '../../src/urls/queryParams';

describe('removeQueryParam (src/urls/queryParams.ts lines 14-16)', () => {
  it('strips a leading ? before splitting pairs', () => {
    expect(removeQueryParam('?a=1&b=2', 'a')).toBe('?b=2');
    expect(removeQueryParam('?a=1&b=2', 'b')).toBe('?a=1');
  });

  it('works without a leading ?', () => {
    expect(removeQueryParam('a=1&b=2', 'a')).toBe('?b=2');
    expect(removeQueryParam('a=1&b=2', 'b')).toBe('?a=1');
  });

  it('returns empty string when the query is empty or only a ?', () => {
    expect(removeQueryParam('', 'a')).toBe('');
    expect(removeQueryParam('?', 'a')).toBe('');
  });

  it('returns empty string when removing the only pair leaves nothing kept', () => {
    expect(removeQueryParam('?a=1', 'a')).toBe('');
    expect(removeQueryParam('a=1', 'a')).toBe('');
  });

  it('returns all pairs unchanged when key does not match', () => {
    expect(removeQueryParam('?a=1&b=2', 'z')).toBe('?a=1&b=2');
    expect(removeQueryParam('a=1', 'z')).toBe('?a=1');
  });

  it('drops empty segments produced by splitting on & (pair.length > 0 false side)', () => {
    expect(removeQueryParam('?a=1&&b=2', 'a')).toBe('?b=2');
    expect(removeQueryParam('?&&a=1&', 'a')).toBe('');
    expect(removeQueryParam('?a=1&', 'z')).toBe('?a=1');
  });

  it('matches the key portion before the first = only (pair.split(=)[0])', () => {
    expect(removeQueryParam('?a=1=2&b=3', 'a')).toBe('?b=3');
    expect(removeQueryParam('?a=1&b=2', 'a=1')).toBe('?a=1&b=2');
    expect(removeQueryParam('?a&b=2', 'a')).toBe('?b=2');
  });

  it('removes every occurrence of the matching key while preserving order', () => {
    expect(removeQueryParam('?a=1&b=2&a=3', 'a')).toBe('?b=2');
    expect(removeQueryParam('?x=1&y=2&x=3&z=4', 'x')).toBe('?y=2&z=4');
  });

  it('does not decode or re-encode keys and values', () => {
    expect(removeQueryParam('?a%20b=1&c%20d=2', 'c%20d')).toBe('?a%20b=1');
  });
});
