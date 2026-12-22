import { describe, expect, it } from 'vitest';
import { geometricMean } from '../../src/math/averages';

// Lines 23-26 of src/math/averages.ts (exported function geometricMean):
// 23: `if (values.length === 0) return null;`  (operator: ===)
// 24: `if (values.some((value) => value <= 0)) return null;`  (operator: <=; some short-circuits)
// 25: `const logSum = values.reduce((total, value) => total + Math.log(value), 0);`
// 26: `return Math.exp(logSum / values.length);`

describe('geometricMean (src/math/averages.ts lines 23-26)', () => {
  it('returns null on line 23 when values.length === 0 (empty array boundary)', () => {
    expect(geometricMean([])).toBeNull();
  });

  it('runs lines 25-26 and returns the exact geometric mean for a single value [1] (length boundary + 1)', () => {
    expect(geometricMean([1])).toBe(1);
  });

  it('runs lines 25-26 for one-element array [4] (length above boundary)', () => {
    expect(geometricMean([4])).toBe(4);
  });

  it('returns null on line 24 when a value === 0 (<= 0 boundary equality)', () => {
    expect(geometricMean([0])).toBeNull();
    expect(geometricMean([1, 0, 2])).toBeNull();
  });

  it('returns null on line 24 when a value is one below the boundary (-1 < 0)', () => {
    expect(geometricMean([-1])).toBeNull();
    expect(geometricMean([1, -1, 2])).toBeNull();
  });

  it('returns null on line 24 for a fractional negative value just below zero (-0.5)', () => {
    expect(geometricMean([-0.5])).toBeNull();
  });

  it('passes line 24 and computes lines 25-26 when every value is one above the boundary (1 > 0)', () => {
    expect(geometricMean([1, 1])).toBe(1);
    expect(geometricMean([1, 2])).toBe(1.414213562373095);
  });

  it('computes the exact geometric mean of prime-power inputs', () => {
    expect(geometricMean([1, 4, 16])).toBe(4);
    expect(geometricMean([2, 8])).toBe(4);
    expect(geometricMean([0.5, 2])).toBe(1);
  });
});
