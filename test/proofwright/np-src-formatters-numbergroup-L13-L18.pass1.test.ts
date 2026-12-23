import { describe, expect, it } from 'vitest';
import { formatIndianGrouping } from '../../src/formatters/numberGroup';

describe('formatIndianGrouping (src/formatters/numberGroup.ts lines 13-18)', () => {
  it('returns String(value) unchanged when digit length is below 3 (1 and 2 digits)', () => {
    expect(formatIndianGrouping(0)).toBe('0');
    expect(formatIndianGrouping(5)).toBe('5');
    expect(formatIndianGrouping(9)).toBe('9');
    expect(formatIndianGrouping(10)).toBe('10');
    expect(formatIndianGrouping(99)).toBe('99');
  });

  it('returns String(value) unchanged at the exact length-3 boundary (<= 3)', () => {
    expect(formatIndianGrouping(100)).toBe('100');
    expect(formatIndianGrouping(999)).toBe('999');
  });

  it('preserves the original decimal literal on the short fallback path', () => {
    expect(formatIndianGrouping(12.7)).toBe('12.7');
    expect(formatIndianGrouping(-12.7)).toBe('-12.7');
    expect(formatIndianGrouping(100.25)).toBe('100.25');
  });

  it('preserves negative sign on the short fallback path', () => {
    expect(formatIndianGrouping(-1)).toBe('-1');
    expect(formatIndianGrouping(-10)).toBe('-10');
    expect(formatIndianGrouping(-100)).toBe('-100');
    expect(formatIndianGrouping(-999)).toBe('-999');
  });

  it('groups at the exact length-4 boundary (first value above fallback)', () => {
    expect(formatIndianGrouping(1000)).toBe('1,000');
    expect(formatIndianGrouping(1234)).toBe('1,234');
    expect(formatIndianGrouping(9999)).toBe('9,999');
  });

  it('groups 5-digit values with one comma after the leading digit', () => {
    expect(formatIndianGrouping(10000)).toBe('10,000');
    expect(formatIndianGrouping(12345)).toBe('12,345');
    expect(formatIndianGrouping(99999)).toBe('99,999');
  });

  it('groups 6-digit values into two leading digits + doubled pair encoding', () => {
    expect(formatIndianGrouping(100000)).toBe('1,00,000');
    expect(formatIndianGrouping(123456)).toBe('1,23,456');
    expect(formatIndianGrouping(999999)).toBe('9,99,999');
  });

  it('groups 7-digit values with a zero-padded rest', () => {
    expect(formatIndianGrouping(1000000)).toBe('10,00,000');
    expect(formatIndianGrouping(1234567)).toBe('12,34,567');
    expect(formatIndianGrouping(9999999)).toBe('99,99,999');
  });

  it('groups 8-digit values', () => {
    expect(formatIndianGrouping(10000000)).toBe('1,00,00,000');
    expect(formatIndianGrouping(12345678)).toBe('1,23,45,678');
  });

  it('groups 9-digit values', () => {
    expect(formatIndianGrouping(123456789)).toBe('12,34,56,789');
  });

  it('groups 10-digit values across multiple regex matches', () => {
    expect(formatIndianGrouping(1234567890)).toBe('1,23,45,67,890');
  });

  it('truncates fractional parts before grouping and drops the fraction in output', () => {
    expect(formatIndianGrouping(1234.9)).toBe('1,234');
    expect(formatIndianGrouping(1000.5)).toBe('1,000');
    expect(formatIndianGrouping(123456.99)).toBe('1,23,456');
  });

  it('prefixes a minus sign for negative grouped values and truncates toward zero', () => {
    expect(formatIndianGrouping(-1000)).toBe('-1,000');
    expect(formatIndianGrouping(-1234)).toBe('-1,234');
    expect(formatIndianGrouping(-1234.9)).toBe('-1,234');
    expect(formatIndianGrouping(-100000)).toBe('-1,00,000');
    expect(formatIndianGrouping(-123456789)).toBe('-12,34,56,789');
  });
});
