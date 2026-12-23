import { describe, expect, it } from 'vitest';
import { lengthBand } from '../../src/units/length';

describe('lengthBand (src/units/length.ts lines 19-22)', () => {
  it("returns 'small' strictly below 10", () => {
    expect(lengthBand(0)).toBe('small');
    expect(lengthBand(9.9999)).toBe('small');
    expect(lengthBand(-1)).toBe('small');
  });

  it("returns 'medium' at the 10 boundary (not < 10)", () => {
    expect(lengthBand(10)).toBe('medium');
    expect(lengthBand(10.0001)).toBe('medium');
  });

  it("returns 'medium' at the 100 boundary (<= 100)", () => {
    expect(lengthBand(99.9999)).toBe('medium');
    expect(lengthBand(100)).toBe('medium');
  });

  it("returns 'large' just above 100", () => {
    expect(lengthBand(100.0001)).toBe('large');
    expect(lengthBand(101)).toBe('large');
  });

  it("returns 'large' at the 300 boundary (<= 300)", () => {
    expect(lengthBand(299.9999)).toBe('large');
    expect(lengthBand(300)).toBe('large');
  });

  it("returns 'oversize' just above 300", () => {
    expect(lengthBand(300.0001)).toBe('oversize');
    expect(lengthBand(301)).toBe('oversize');
    expect(lengthBand(10000)).toBe('oversize');
  });
});
