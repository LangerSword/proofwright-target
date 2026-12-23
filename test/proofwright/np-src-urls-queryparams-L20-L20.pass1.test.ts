import { describe, expect, it } from 'vitest';
import { hasQueryParam } from '../../src/urls/queryParams';

describe('hasQueryParam (line 20)', () => {
  it('returns true when a key matches with a leading question mark', () => {
    expect(hasQueryParam('?a=1&b=2', 'a')).toBe(true);
    expect(hasQueryParam('?a=1&b=2', 'b')).toBe(true);
  });

  it('returns true when a key matches without a leading question mark', () => {
    expect(hasQueryParam('a=1&b=2', 'a')).toBe(true);
    expect(hasQueryParam('a=1&b=2', 'b')).toBe(true);
  });

  it('returns false when no key matches', () => {
    expect(hasQueryParam('?a=1&b=2', 'c')).toBe(false);
    expect(hasQueryParam('a=1&b=2', 'c')).toBe(false);
    expect(hasQueryParam('', 'a')).toBe(false);
    expect(hasQueryParam('?', 'a')).toBe(false);
  });

  it('splits each pair on "=" and compares only the key part', () => {
    expect(hasQueryParam('?a=1', 'a')).toBe(true);
    expect(hasQueryParam('?a=1', '1')).toBe(false);
    expect(hasQueryParam('?=1', '')).toBe(true);
    expect(hasQueryParam('?a=1=2', 'a')).toBe(true);
    expect(hasQueryParam('?a=1=2', 'a=1')).toBe(false);
  });

  it('handles a pair without an equals sign as a key', () => {
    expect(hasQueryParam('?flag&a=1', 'flag')).toBe(true);
    expect(hasQueryParam('?flag&a=1', 'missing')).toBe(false);
  });

  it('uses strict equality for the key comparison', () => {
    expect(hasQueryParam('?a=1', 'ab')).toBe(false);
    expect(hasQueryParam('?A=1', 'a')).toBe(false);
    expect(hasQueryParam('?a=1', 'A')).toBe(false);
  });
});
