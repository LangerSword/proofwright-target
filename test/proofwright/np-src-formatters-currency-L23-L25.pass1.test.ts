import { describe, expect, it } from 'vitest';
import { parseDollarInput } from '../../src/formatters/currency';

describe('parseDollarInput (src/formatters/currency.ts lines 23-25)', () => {
  it('strips dollar signs, commas and whitespace before parsing', () => {
    expect(parseDollarInput('$1,234.56')).toBe(123456);
    expect(parseDollarInput('  $ 12.34 ')).toBe(1234);
    expect(parseDollarInput('$1,000')).toBe(100000);
  });

  it('parses plain whole-dollar amounts', () => {
    expect(parseDollarInput('0')).toBe(0);
    expect(parseDollarInput('1')).toBe(100);
    expect(parseDollarInput('42')).toBe(4200);
  });

  it('parses one and two decimal places exactly', () => {
    expect(parseDollarInput('12.3')).toBe(1230);
    expect(parseDollarInput('12.34')).toBe(1234);
    expect(parseDollarInput('0.01')).toBe(1);
  });

  it('parses negative dollar amounts', () => {
    expect(parseDollarInput('-1.50')).toBe(-150);
    expect(parseDollarInput('-$1,234.56')).toBe(-123456);
    expect(parseDollarInput('-0')).toBe(-0);
  });

  it('returns null when cleaned input is empty', () => {
    expect(parseDollarInput('')).toBeNull();
    expect(parseDollarInput('   ')).toBeNull();
    expect(parseDollarInput('$')).toBeNull();
    expect(parseDollarInput('$ , ')).toBeNull();
  });

  it('returns null for malformed inputs that fail the regex', () => {
    expect(parseDollarInput('abc')).toBeNull();
    expect(parseDollarInput('12.345')).toBeNull();
    expect(parseDollarInput('.5')).toBeNull();
    expect(parseDollarInput('1.')).toBeNull();
    expect(parseDollarInput('1.2.3')).toBeNull();
    expect(parseDollarInput('-')).toBeNull();
    expect(parseDollarInput('--1')).toBeNull();
    expect(parseDollarInput('+1')).toBeNull();
    expect(parseDollarInput('1e3')).toBeNull();
  });

  it('rounds floating-point multiplication at the cent boundary', () => {
    expect(parseDollarInput('1.005')).toBeNull();
    expect(parseDollarInput('19.99')).toBe(1999);
    expect(parseDollarInput('0.29')).toBe(29);
  });
});
