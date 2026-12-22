import { describe, expect, it } from 'vitest';
import { rangeSize } from '../../src/parsers/rangeSpec';

describe('rangeSize (src/parsers/rangeSpec.ts lines 21-23)', () => {
  it('returns 0 when parseRangeSpec returns null (line 22 true branch)', () => {
    expect(rangeSize('x')).toBe(0);
    expect(rangeSize('')).toBe(0);
    expect(rangeSize('   ')).toBe(0);
    expect(rangeSize('3.5')).toBe(0);
    expect(rangeSize('3-')).toBe(0);
    expect(rangeSize('-5')).toBe(0);
    expect(rangeSize('3 - 5')).toBe(0);
  });

  it('returns 0 for reversed ranges (to < from boundary)', () => {
    expect(rangeSize('5-2')).toBe(0);
    expect(rangeSize('6-5')).toBe(0);
    expect(rangeSize('1-0')).toBe(0);
  });

  it('computes inclusive size at and around the to === from boundary', () => {
    expect(rangeSize('5-5')).toBe(1);
    expect(rangeSize('4-5')).toBe(2);
    expect(rangeSize('5-6')).toBe(2);
  });

  it('handles single-value specs where to defaults to from', () => {
    expect(rangeSize('7')).toBe(1);
    expect(rangeSize('0')).toBe(1);
    expect(rangeSize('10')).toBe(1);
  });

  it('computes exact inclusive sizes for multi-value ranges', () => {
    expect(rangeSize('3-5')).toBe(3);
    expect(rangeSize('0-0')).toBe(1);
    expect(rangeSize('0-1')).toBe(2);
    expect(rangeSize('10-12')).toBe(3);
    expect(rangeSize('1-10')).toBe(10);
  });

  it('trims surrounding whitespace before parsing', () => {
    expect(rangeSize(' 3-5 ')).toBe(3);
    expect(rangeSize(' 7 ')).toBe(1);
  });
});
