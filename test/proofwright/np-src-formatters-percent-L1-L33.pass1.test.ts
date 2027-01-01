import { describe, expect, it } from 'vitest';
import {
  formatBasisPoints,
  formatPercent,
  formatPercentSigned,
  parsePercent,
  percentBand,
} from '../../src/formatters/percent';

describe('percent helpers (src/formatters/percent.ts lines 1-33)', () => {
  it('formatPercent clamps and formats decimals', () => {
    expect(formatPercent(0.5)).toBe('50.0%');
    expect(formatPercent(1.5)).toBe('100.0%'); // clamps high
    expect(formatPercent(-0.2)).toBe('0.0%'); // clamps low
    expect(formatPercent(0.1234, 2)).toBe('12.34%');
  });

  it('formatBasisPoints treats negatives as zero and divides by 100', () => {
    expect(formatBasisPoints(250)).toBe('2.5%');
    expect(formatBasisPoints(-1)).toBe('0.0%');
    expect(formatBasisPoints(0)).toBe('0.0%');
  });

  it('parsePercent requires a trailing percent sign and returns a fraction', () => {
    expect(parsePercent(' 50% ')).toBe(0.5);
    expect(parsePercent('0%')).toBe(0);
    expect(parsePercent('12.5%')).toBe(0.125);
    expect(parsePercent('50')).toBeNull();
    expect(parsePercent('abc%')).toBeNull();
  });

  it('formatPercentSigned and percentBand cover the boundaries', () => {
    expect(formatPercentSigned(0.1)).toBe('+10.0%');
    expect(formatPercentSigned(-0.1)).toBe('0.0%'); // formatPercent clamps negatives
    expect(formatPercentSigned(0)).toBe('0%');
    expect(percentBand(-0.1)).toBe('negative');
    expect(percentBand(0)).toBe('zero');
    expect(percentBand(0.5)).toBe('low');
    expect(percentBand(1)).toBe('high');
    expect(percentBand(1.2)).toBe('overflow');
  });
});
