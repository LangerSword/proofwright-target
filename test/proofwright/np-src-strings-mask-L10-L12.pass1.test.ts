import { describe, expect, it } from 'vitest';
import { maskPhone } from '../../src/strings/mask';

describe('maskPhone (src/strings/mask.ts lines 10-12)', () => {
  it('strips all non-digit characters before evaluating the length boundary', () => {
    expect(maskPhone('12-34')).toBe('1234');
    expect(maskPhone('12-345')).toBe('*2345');
    expect(maskPhone('+1 (234) 567-8900')).toBe('*******8900');
  });

  it('returns empty string when input has no digits (clean length 0 <= 4)', () => {
    expect(maskPhone('')).toBe('');
    expect(maskPhone('---')).toBe('');
    expect(maskPhone('abc def')).toBe('');
  });

  it('returns cleaned digits unchanged for lengths 1 through 4 (boundary 4)', () => {
    expect(maskPhone('7')).toBe('7');
    expect(maskPhone('12')).toBe('12');
    expect(maskPhone('123')).toBe('123');
    expect(maskPhone('1234')).toBe('1234');
    expect(maskPhone('(123) 4')).toBe('1234');
  });

  it('masks all but the last 4 digits at the exact boundary 5', () => {
    expect(maskPhone('12345')).toBe('*2345');
    expect(maskPhone('123-45')).toBe('*2345');
  });

  it('masks with length-4 stars for longer digit strings', () => {
    expect(maskPhone('123456')).toBe('**3456');
    expect(maskPhone('1234567890')).toBe('******7890');
    expect(maskPhone('123456789012')).toBe('********9012');
  });
});
