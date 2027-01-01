import { describe, expect, it } from 'vitest';
import { fromRoman, isRomanChar, romanLengthHint, toRoman } from '../../src/formatters/roman';

describe('roman numerals (src/formatters/roman.ts lines 1-44)', () => {
  it('toRoman covers the full table and rejects out-of-range input', () => {
    expect(toRoman(3999)).toBe('MMMCMXCIX');
    expect(toRoman(4)).toBe('IV');
    expect(toRoman(900)).toBe('CM');
    expect(toRoman(1)).toBe('I');
    expect(() => toRoman(4000)).toThrow('value out of range');
    expect(() => toRoman(0)).toThrow('value out of range');
    expect(() => toRoman(1.5)).toThrow('value out of range');
  });

  it('fromRoman parses subtractive notation and rejects junk', () => {
    expect(fromRoman('MMMCMXCIX')).toBe(3999);
    expect(fromRoman('XIV')).toBe(14);
    expect(fromRoman('')).toBeNull();
    expect(fromRoman('ABC')).toBeNull();
    expect(fromRoman('IIII')).toBe(4);
  });

  it('romanLengthHint and isRomanChar classify values and characters', () => {
    expect(romanLengthHint(-1)).toBe('invalid');
    expect(romanLengthHint(10)).toBe('short');
    expect(romanLengthHint(100)).toBe('medium');
    expect(romanLengthHint(101)).toBe('long');
    expect(isRomanChar('I')).toBe(true);
    expect(isRomanChar('M')).toBe(false);
  });
});
