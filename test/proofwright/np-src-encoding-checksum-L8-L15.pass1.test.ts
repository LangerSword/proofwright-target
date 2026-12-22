import { describe, expect, it } from 'vitest';
import { mod10Check } from '../../src/encoding/checksum';

describe('mod10Check (src/encoding/checksum.ts lines 8-15)', () => {
  it('returns false for an empty string (digits length 0)', () => {
    expect(mod10Check('')).toBe(false);
  });

  it('returns false for a non-empty string containing no digits', () => {
    expect(mod10Check('abc- /')).toBe(false);
  });

  it('returns true for the single digit "0" (smallest input that runs the loop, sum 0)', () => {
    expect(mod10Check('0')).toBe(true);
  });

  it('returns false for the single digit "5" (sum 5)', () => {
    expect(mod10Check('5')).toBe(false);
  });

  it('returns true for "13" (sum 1 + 3*3 = 10, exactly divisible by 10)', () => {
    expect(mod10Check('13')).toBe(true);
  });

  it('returns false for "31" (sum 3 + 1*3 = 6)', () => {
    expect(mod10Check('31')).toBe(false);
  });

  it('returns false for "90" (sum 9 + 0*3 = 9, exactly one below the multiple of 10)', () => {
    expect(mod10Check('90')).toBe(false);
  });

  it('returns true for "55" (sum 5 + 5*3 = 20)', () => {
    expect(mod10Check('55')).toBe(true);
  });

  it('returns true for "123" (sum 1 + 2*3 + 3 = 10 across even and odd indices)', () => {
    expect(mod10Check('123')).toBe(true);
  });

  it('returns false for "12" (sum 1 + 2*3 = 7)', () => {
    expect(mod10Check('12')).toBe(false);
  });

  it('strips non-digit characters before summing: "1-a-3" behaves as "13" and returns true', () => {
    expect(mod10Check('1-a-3')).toBe(true);
  });

  it('returns true for "5-5a" (digits "55", sum 5 + 5*3 = 20)', () => {
    expect(mod10Check('5-5a')).toBe(true);
  });
});
