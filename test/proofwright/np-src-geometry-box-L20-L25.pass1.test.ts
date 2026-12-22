import { describe, expect, it } from 'vitest';
import { boxAspectBand } from '../../src/geometry/box';

describe('boxAspectBand (src/geometry/box.ts lines 20-25)', () => {
  it('returns invalid when shortest dimension is zero', () => {
    expect(boxAspectBand(0, 2, 3)).toBe('invalid');
    expect(boxAspectBand(2, 0, 3)).toBe('invalid');
    expect(boxAspectBand(2, 3, 0)).toBe('invalid');
    expect(boxAspectBand(0, 0, 0)).toBe('invalid');
  });

  it('returns invalid when shortest dimension is negative (at -1 and just below 0)', () => {
    expect(boxAspectBand(-1, 2, 3)).toBe('invalid');
    expect(boxAspectBand(2, -0.0001, 3)).toBe('invalid');
    expect(boxAspectBand(2, 3, -5)).toBe('invalid');
    expect(boxAspectBand(-1, -1, -1)).toBe('invalid');
  });

  it('returns invalid when one dimension is <= 0 even if others are large', () => {
    expect(boxAspectBand(1000, 0, 1000)).toBe('invalid');
    expect(boxAspectBand(1000, -2, 1000)).toBe('invalid');
  });

  it('returns compact at exact ratio 2 boundary', () => {
    expect(boxAspectBand(2, 1, 1)).toBe('compact');
    expect(boxAspectBand(1, 2, 1)).toBe('compact');
    expect(boxAspectBand(1, 1, 2)).toBe('compact');
  });

  it('returns compact strictly below ratio 2', () => {
    expect(boxAspectBand(1, 1, 1)).toBe('compact');
    expect(boxAspectBand(1.99, 1, 1)).toBe('compact');
    expect(boxAspectBand(1, 1, 1.99)).toBe('compact');
  });

  it('returns elongated just above ratio 2', () => {
    expect(boxAspectBand(2.01, 1, 1)).toBe('elongated');
    expect(boxAspectBand(1, 2.0001, 1)).toBe('elongated');
    expect(boxAspectBand(1, 1, 2.5)).toBe('elongated');
  });

  it('returns elongated at exact ratio 5 boundary', () => {
    expect(boxAspectBand(5, 1, 1)).toBe('elongated');
    expect(boxAspectBand(1, 5, 1)).toBe('elongated');
    expect(boxAspectBand(1, 1, 5)).toBe('elongated');
  });

  it('returns elongated strictly below ratio 5', () => {
    expect(boxAspectBand(4.99, 1, 1)).toBe('elongated');
    expect(boxAspectBand(1, 1, 3)).toBe('elongated');
  });

  it('returns slender just above ratio 5', () => {
    expect(boxAspectBand(5.01, 1, 1)).toBe('slender');
    expect(boxAspectBand(1, 5.0001, 1)).toBe('slender');
    expect(boxAspectBand(1, 1, 6)).toBe('slender');
  });

  it('uses the longest/shortest ratio regardless of dimension order', () => {
    expect(boxAspectBand(1, 10, 3)).toBe('slender');
    expect(boxAspectBand(3, 1, 1.4)).toBe('elongated');
    expect(boxAspectBand(1.5, 1.5, 1.5)).toBe('compact');
  });

  it('computes max and min across all three arguments', () => {
    expect(boxAspectBand(10, 2, 5)).toBe('elongated');
    expect(boxAspectBand(2, 10, 5)).toBe('elongated');
    expect(boxAspectBand(5, 2, 10)).toBe('elongated');
  });
});
