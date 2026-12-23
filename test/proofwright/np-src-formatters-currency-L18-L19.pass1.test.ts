import { describe, expect, it } from 'vitest';
import { formatSignedCents } from '../../src/formatters/currency';

describe('formatSignedCents (src/formatters/currency.ts lines 18-19)', () => {
  it('prefixes a plus sign for positive cents just above zero (boundary 1)', () => {
    expect(formatSignedCents(1)).toBe('+$0.01');
  });

  it('prefixes a plus sign for positive multi-digit and dollar amounts', () => {
    expect(formatSignedCents(99)).toBe('+$0.99');
    expect(formatSignedCents(100)).toBe('+$1.00');
    expect(formatSignedCents(123456)).toBe('+$1234.56');
  });

  it('returns the unsigned formatted value at the zero boundary (no plus, no minus)', () => {
    expect(formatSignedCents(0)).toBe('$0.00');
  });

  it('returns the minus-signed formatted value for negative cents just below zero (boundary -1)', () => {
    expect(formatSignedCents(-1)).toBe('-$0.01');
  });

  it('returns the minus-signed formatted value for negative amounts without adding a plus', () => {
    expect(formatSignedCents(-99)).toBe('-$0.99');
    expect(formatSignedCents(-100)).toBe('-$1.00');
    expect(formatSignedCents(-123456)).toBe('-$1234.56');
  });

  it('formats positive, zero and negative 42-cent inputs distinctly', () => {
    expect(formatSignedCents(42)).toBe('+$0.42');
    expect(formatSignedCents(0)).toBe('$0.00');
    expect(formatSignedCents(-42)).toBe('-$0.42');
  });
});
