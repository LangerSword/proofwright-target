import { describe, expect, it } from 'vitest';
import { groupAccount } from '../../src/formatters/accountMask';

describe('groupAccount (src/formatters/accountMask.ts line 9)', () => {
  it('returns the empty string when the account has no digits (line 9 true branch)', () => {
    expect(groupAccount('')).toBe('');
    expect(groupAccount('---')).toBe('');
    expect(groupAccount('abc')).toBe('');
  });

  it('groupAccount empty input with explicit size still returns empty string', () => {
    expect(groupAccount('', 2)).toBe('');
    expect(groupAccount('abc', 3)).toBe('');
  });

  it('groups a single digit without inserting separators (line 9 false branch, boundary length 1)', () => {
    expect(groupAccount('1')).toBe('1');
    expect(groupAccount('1234')).toBe('1234');
  });

  it('groups digits in chunks of the default size 4 (boundary length 5)', () => {
    expect(groupAccount('12345')).toBe('1234-5');
    expect(groupAccount('12345678')).toBe('1234-5678');
  });

  it('strips non-digits before the empty check and grouping', () => {
    expect(groupAccount('12-34-56')).toBe('1234-56');
    expect(groupAccount('(415) 555-0100')).toBe('4155-5501-00');
  });

  it('respects custom group sizes at chunk boundaries', () => {
    expect(groupAccount('123456', 3)).toBe('123-456');
    expect(groupAccount('12345', 3)).toBe('123-45');
    expect(groupAccount('12345', 10)).toBe('12345');
  });
});
