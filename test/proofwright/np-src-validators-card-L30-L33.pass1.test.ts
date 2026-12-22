import { describe, expect, it } from 'vitest';
import { cardBrand } from '../../src/validators/card';

describe('cardBrand (src/validators/card.ts lines 30-33)', () => {
  it("returns 'visa' for prefixes starting with '4' (exact boundary '4' and extended '4...')", () => {
    expect(cardBrand('4')).toBe('visa');
    expect(cardBrand('4111111111111111')).toBe('visa');
    expect(cardBrand('40')).toBe('visa');
    expect(cardBrand('43')).toBe('visa');
  });

  it("returns 'mastercard' for prefixes starting with '5' (exact boundary '5' and extended '5...')", () => {
    expect(cardBrand('5')).toBe('mastercard');
    expect(cardBrand('5555555555554444')).toBe('mastercard');
    expect(cardBrand('50')).toBe('mastercard');
    expect(cardBrand('53')).toBe('mastercard');
  });

  it("returns 'amex' for prefixes starting with '34' (isolated branch, not '4')", () => {
    expect(cardBrand('34')).toBe('amex');
    expect(cardBrand('340000000000000')).toBe('amex');
    // '3' alone is not amex, and does not fall through to a 4-prefix
    expect(cardBrand('3')).toBe('unknown');
  });

  it("returns 'amex' for prefixes starting with '37' (isolated branch, not '5' or '4')", () => {
    expect(cardBrand('37')).toBe('amex');
    expect(cardBrand('378282246310005')).toBe('amex');
  });

  it("returns 'unknown' for '35', '36', '38', '39' which are neither 34 nor 37", () => {
    expect(cardBrand('35')).toBe('unknown');
    expect(cardBrand('36')).toBe('unknown');
    expect(cardBrand('38')).toBe('unknown');
    expect(cardBrand('39')).toBe('unknown');
  });

  it("treats '4' or '5' occurring later in the string as non-prefix (top-level startsWith check)", () => {
    expect(cardBrand('14')).toBe('unknown');
    expect(cardBrand('15')).toBe('unknown');
    expect(cardBrand('034')).toBe('unknown');
    expect(cardBrand('037')).toBe('unknown');
    expect(cardBrand('134')).toBe('unknown');
    expect(cardBrand('137')).toBe('unknown');
  });

  it("returns 'unknown' for empty input and other leading digits", () => {
    expect(cardBrand('')).toBe('unknown');
    expect(cardBrand('0')).toBe('unknown');
    expect(cardBrand('1')).toBe('unknown');
    expect(cardBrand('2')).toBe('unknown');
    expect(cardBrand('6')).toBe('unknown');
    expect(cardBrand('9')).toBe('unknown');
  });

  it("checks '4' and '5' branches before the amex branches so '43' and '53' are not amex", () => {
    expect(cardBrand('43')).toBe('visa');
    expect(cardBrand('53')).toBe('mastercard');
    expect(cardBrand('34')).toBe('amex');
    expect(cardBrand('37')).toBe('amex');
  });
});
