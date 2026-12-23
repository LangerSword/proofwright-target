import { describe, expect, it } from 'vitest';
import { maskAccount } from '../../src/formatters/accountMask';

describe('maskAccount (src/formatters/accountMask.ts line 3 <= boundary)', () => {
  it('returns clean digits unchanged when clean.length equals 4 (<= branch)', () => {
    expect(maskAccount('1234')).toBe('1234');
    expect(maskAccount('0')).toBe('0');
    expect(maskAccount('0004')).toBe('0004');
  });

  it('strips non-digits before comparing the length at exactly 4', () => {
    expect(maskAccount('12-34')).toBe('1234');
    expect(maskAccount('ab12cd34ef')).toBe('1234');
    expect(maskAccount('')).toBe('');
  });

  it('masks exactly one digit at length 5 and preserves last four', () => {
    expect(maskAccount('12345')).toBe('*2345');
    expect(maskAccount('12-345')).toBe('*2345');
  });

  it('masks longer inputs with correct star count', () => {
    expect(maskAccount('12345678')).toBe('****5678');
    expect(maskAccount('1'.repeat(9))).toBe('*****1111');
  });
});
