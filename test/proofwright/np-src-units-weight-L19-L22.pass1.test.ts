import { describe, expect, it } from 'vitest';
import { weightBand } from '../../src/units/weight';

describe('weightBand (src/units/weight.ts lines 19-22)', () => {
  it('returns light for values strictly below 1 (line 20, < operator)', () => {
    expect(weightBand(0)).toBe('light');
    expect(weightBand(0.99)).toBe('light');
    expect(weightBand(-5)).toBe('light');
  });

  it('returns medium at exactly 1, killing < -> <= flip on line 20', () => {
    expect(weightBand(1)).toBe('medium');
    expect(weightBand(1.01)).toBe('medium');
  });

  it('returns medium at exactly 25, killing <= -> < flip on line 21', () => {
    expect(weightBand(25)).toBe('medium');
    expect(weightBand(24.99)).toBe('medium');
  });

  it('returns heavy just above 25', () => {
    expect(weightBand(25.01)).toBe('heavy');
    expect(weightBand(26)).toBe('heavy');
  });

  it('returns heavy at exactly 100, killing <= -> < flip on line 22', () => {
    expect(weightBand(100)).toBe('heavy');
    expect(weightBand(99.99)).toBe('heavy');
  });

  it('returns freight just above 100 (line 23 fallback)', () => {
    expect(weightBand(100.01)).toBe('freight');
    expect(weightBand(1000)).toBe('freight');
  });
});
