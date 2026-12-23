import { describe, expect, it } from 'vitest';
import { formatPercentSigned } from '../../src/formatters/percent';

describe('formatPercentSigned (src/formatters/percent.ts lines 22-24)', () => {
  it('prefixes "+" for ratios strictly above zero, using the clamped percent value', () => {
    expect(formatPercentSigned(0.1234)).toBe('+12.3%');
    expect(formatPercentSigned(0.005)).toBe('+0.5%');
    expect(formatPercentSigned(1)).toBe('+100.0%');
  });

  it('prefixes "+" for ratios above 1 that clamp to 100%', () => {
    expect(formatPercentSigned(1.5)).toBe('+100.0%');
    expect(formatPercentSigned(25)).toBe('+100.0%');
  });

  it('rounds tiny positive ratios to "+0.0%" via toFixed(1)', () => {
    expect(formatPercentSigned(0.0001)).toBe('+0.0%');
  });

  it('returns exactly "0%" at zero, without a sign or decimal', () => {
    expect(formatPercentSigned(0)).toBe('0%');
  });

  it('returns the unsigned clamped "0.0%" for ratios strictly below zero', () => {
    expect(formatPercentSigned(-0.01)).toBe('0.0%');
    expect(formatPercentSigned(-0.25)).toBe('0.0%');
    expect(formatPercentSigned(-1)).toBe('0.0%');
  });

  it('treats -0 as zero and returns exact "0%"', () => {
    expect(formatPercentSigned(-0)).toBe('0%');
  });
});
