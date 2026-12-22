import { describe, expect, it } from 'vitest';
import { percentBand } from '../../src/formatters/percent';

describe('percentBand (src/formatters/percent.ts lines 28-32)', () => {
  it('returns negative for any ratio below zero', () => {
    expect(percentBand(-0.0001)).toBe('negative');
    expect(percentBand(-0.5)).toBe('negative');
    expect(percentBand(-1)).toBe('negative');
    expect(percentBand(-Infinity)).toBe('negative');
  });

  it('returns zero exactly at zero (including negative zero)', () => {
    expect(percentBand(0)).toBe('zero');
    expect(percentBand(-0)).toBe('zero');
  });

  it('returns low for ratios strictly above zero up to and including 0.5', () => {
    expect(percentBand(0.0001)).toBe('low');
    expect(percentBand(0.25)).toBe('low');
    expect(percentBand(0.5)).toBe('low');
  });

  it('returns high for ratios strictly above 0.5 up to and including 1', () => {
    expect(percentBand(0.5001)).toBe('high');
    expect(percentBand(0.75)).toBe('high');
    expect(percentBand(1)).toBe('high');
  });

  it('returns overflow for ratios strictly above 1', () => {
    expect(percentBand(1.0001)).toBe('overflow');
    expect(percentBand(2)).toBe('overflow');
    expect(percentBand(Infinity)).toBe('overflow');
  });

  it('returns overflow for NaN because all ordered comparisons are false', () => {
    expect(percentBand(NaN)).toBe('overflow');
  });
});
