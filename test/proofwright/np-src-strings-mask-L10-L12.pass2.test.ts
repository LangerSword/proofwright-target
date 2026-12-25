import { describe, expect, it } from 'vitest';
import { maskPhone } from '../../src/strings/mask';

describe('maskPhone (src/strings/mask.ts lines 10-12)', () => {
  it('returns the cleaned digits unchanged when there are 4 or fewer digits', () => {
    expect(maskPhone('')).toBe('');
    expect(maskPhone('7')).toBe('7');
    expect(maskPhone('1234')).toBe('1234');
  });

  it('strips non-digit characters before checking the length boundary', () => {
    expect(maskPhone('(123) 4')).toBe('1234');
    expect(maskPhone('1-2-3-4')).toBe('1234');
    expect(maskPhone('abc')).toBe('');
  });

  it('masks all but the last four digits when there are more than 4 digits', () => {
    expect(maskPhone('12345')).toBe('*2345');
    expect(maskPhone('1234567890')).toBe('******7890');
    expect(maskPhone('+1 (555) 123-4567')).toBe('*******4567');
  });
});
