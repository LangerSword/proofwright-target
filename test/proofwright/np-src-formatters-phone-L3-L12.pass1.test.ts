import { describe, expect, it } from 'vitest';
import { formatPhoneUS, lastFour, normalizePhoneDigits } from '../../src/formatters/phone';

describe('normalizePhoneDigits / formatPhoneUS (src/formatters/phone.ts lines 3-12)', () => {
  it('strips every non-digit', () => {
    expect(normalizePhoneDigits('(555) 123-4567')).toBe('5551234567');
    expect(normalizePhoneDigits('+1 555 123 4567')).toBe('5551234567'); // the leading 1 is the trunk prefix
    expect(normalizePhoneDigits('555.123.4567 x123')).toBe('5551234567123');
  });

  it('drops one leading 1 only when the input is exactly eleven digits', () => {
    expect(normalizePhoneDigits('15551234567')).toBe('5551234567');
    // ten digits keep their leading 1 (it is not an optional country code here)
    expect(normalizePhoneDigits('1555123456')).toBe('1555123456');
    // twelve digits are not truncated either
    expect(normalizePhoneDigits('115551234567')).toBe('115551234567');
  });

  it('formats ten digits as (area) prefix-line', () => {
    expect(formatPhoneUS('5551234567')).toBe('(555) 123-4567');
    expect(formatPhoneUS('555-123-4567')).toBe('(555) 123-4567');
    expect(formatPhoneUS(' 555 123 4567 ')).toBe('(555) 123-4567');
  });

  it('formats short input with the slices it has, without padding', () => {
    expect(formatPhoneUS('123')).toBe('(123) -');
    expect(formatPhoneUS('')).toBe('() -');
  });

  it('lastFour keeps the final four digits and ignores everything else', () => {
    expect(lastFour('5551234567')).toBe('4567');
    expect(lastFour('ext. 555-123-4567')).toBe('4567');
    expect(lastFour('123')).toBe('123');
    expect(lastFour('')).toBe('');
  });
});