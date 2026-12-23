import { describe, expect, it } from 'vitest';
import { isRomanChar } from '../../src/formatters/roman';

describe('isRomanChar (src/formatters/roman.ts line 44)', () => {
  it('returns true for each basis numeral operand of the || chain', () => {
    expect(isRomanChar('I')).toBe(true);
    expect(isRomanChar('V')).toBe(true);
    expect(isRomanChar('X')).toBe(true);
    expect(isRomanChar('L')).toBe(true);
  });

  it('returns false for the remaining Roman numeral letters not in the chain', () => {
    expect(isRomanChar('C')).toBe(false);
    expect(isRomanChar('D')).toBe(false);
    expect(isRomanChar('M')).toBe(false);
  });

  it('returns false for empty string and single non-Roman characters', () => {
    expect(isRomanChar('')).toBe(false);
    expect(isRomanChar('A')).toBe(false);
    expect(isRomanChar('1')).toBe(false);
    expect(isRomanChar(' ')).toBe(false);
  });

  it('returns false for lowercase equivalents and multi-character strings', () => {
    expect(isRomanChar('i')).toBe(false);
    expect(isRomanChar('v')).toBe(false);
    expect(isRomanChar('x')).toBe(false);
    expect(isRomanChar('l')).toBe(false);
    expect(isRomanChar('IV')).toBe(false);
    expect(isRomanChar('XL')).toBe(false);
  });
});
