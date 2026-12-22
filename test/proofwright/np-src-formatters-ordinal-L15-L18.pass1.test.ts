import { describe, expect, it } from 'vitest';
import { ordinalGroup } from '../../src/formatters/ordinal';

describe('ordinalGroup (src/formatters/ordinal.ts lines 15-18)', () => {
  it('returns negative just below zero and first-ten at zero for the value < 0 boundary', () => {
    expect(ordinalGroup(-1)).toBe('negative');
    expect(ordinalGroup(0)).toBe('first-ten');
  });

  it('returns first-ten at the exact 10 boundary and first-hundred just above', () => {
    expect(ordinalGroup(9)).toBe('first-ten');
    expect(ordinalGroup(10)).toBe('first-ten');
    expect(ordinalGroup(11)).toBe('first-hundred');
  });

  it('returns first-hundred at the exact 100 boundary and large just above', () => {
    expect(ordinalGroup(99)).toBe('first-hundred');
    expect(ordinalGroup(100)).toBe('first-hundred');
    expect(ordinalGroup(101)).toBe('large');
  });

  it('returns negative for all negatives including far below zero', () => {
    expect(ordinalGroup(-0.5)).toBe('negative');
    expect(ordinalGroup(-100)).toBe('negative');
    expect(ordinalGroup(-1000)).toBe('negative');
  });

  it('returns first-ten for every integer from 0 through 10', () => {
    const expected = 'first-ten';
    for (const value of [0, 1, 5, 9, 10]) {
      expect(ordinalGroup(value)).toBe(expected);
    }
  });

  it('returns first-hundred for every integer from 11 through 100', () => {
    const expected = 'first-hundred';
    for (const value of [11, 50, 99, 100]) {
      expect(ordinalGroup(value)).toBe(expected);
    }
  });

  it('returns large for values above 100', () => {
    expect(ordinalGroup(101)).toBe('large');
    expect(ordinalGroup(1000)).toBe('large');
  });
});
