import { describe, expect, it } from 'vitest';
import { formatBps } from '../../src/formatters/currency';

describe('formatBps (src/formatters/currency.ts lines 29-31)', () => {
  // Line 29: if (rateBps < 0) return '0%';
  it('returns 0% strictly below zero', () => {
    expect(formatBps(-1)).toBe('0%');
    expect(formatBps(-0.01)).toBe('0%');
    expect(formatBps(-10_000)).toBe('0%');
  });

  it('returns 0% for negative infinity', () => {
    expect(formatBps(Number.NEGATIVE_INFINITY)).toBe('0%');
  });

  it('does not clamp zero (equality boundary on line 29)', () => {
    expect(formatBps(0)).toBe('0.00%');
  });

  it('formats positive rates above zero through line 31', () => {
    expect(formatBps(1)).toBe('0.01%');
    expect(formatBps(25)).toBe('0.25%');
    expect(formatBps(125)).toBe('1.25%');
    expect(formatBps(1234)).toBe('12.34%');
  });

  // Line 30: if (rateBps > 10_000) return '100%';
  it('formats rates strictly below 10_000 without clamping', () => {
    expect(formatBps(9999)).toBe('99.99%');
    expect(formatBps(5000)).toBe('50.00%');
  });

  it('clamps strictly above 10_000 to 100%', () => {
    expect(formatBps(10_001)).toBe('100%');
    expect(formatBps(10_000.01)).toBe('100%');
    expect(formatBps(1_000_000)).toBe('100%');
  });

  it('does not clamp at exactly 10_000 (equality boundary on line 30)', () => {
    expect(formatBps(10_000)).toBe('100.00%');
  });

  it('clamps positive infinity to 100%', () => {
    expect(formatBps(Number.POSITIVE_INFINITY)).toBe('100%');
  });

  it('formats NaN through line 31 with two decimals', () => {
    expect(formatBps(Number.NaN)).toBe('NaN%');
  });
});
