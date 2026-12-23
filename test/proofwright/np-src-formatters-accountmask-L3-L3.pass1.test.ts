import { describe, expect, it } from 'vitest';
import { maskAccount } from '../../src/formatters/accountMask';

describe('maskAccount (src/formatters/accountMask.ts line 3)', () => {
  it('returns cleaned digits unchanged when length is at the <= 4 boundary (length 4)', () => {
    expect(maskAccount('1234')).toBe('1234');
    expect(maskAccount('0000')).toBe('0000');
    expect(maskAccount('12-34')).toBe('1234');
    expect(maskAccount('ab12cd34')).toBe('1234');
  });

  it('returns cleaned digits unchanged when length is below the boundary (lengths 0, 1, 3)', () => {
    expect(maskAccount('')).toBe('');
    expect(maskAccount('abc')).toBe('');
    expect(maskAccount('7')).toBe('7');
    expect(maskAccount('123')).toBe('123');
    expect(maskAccount('1-2-3')).toBe('123');
  });

  it('masks immediately above the boundary (length 5 gives one star plus last four)', () => {
    expect(maskAccount('12345')).toBe('*2345');
    expect(maskAccount('9-8-7-6-5')).toBe('*8765');
  });

  it('masks longer inputs with length - 4 stars followed by last four digits', () => {
    expect(maskAccount('123456')).toBe('**3456');
    expect(maskAccount('12345678')).toBe('****5678');
    expect(maskAccount('4111111111111111')).toBe('************1111');
  });

  it('keeps leading zeros in the cleaned value on both sides of the boundary', () => {
    expect(maskAccount('0004')).toBe('0004');
    expect(maskAccount('00004')).toBe('*0004');
    expect(maskAccount('000045')).toBe('**0045');
    expect(maskAccount('0000000005')).toBe('******0005');
  });
});
