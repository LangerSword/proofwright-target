import { describe, expect, it } from 'vitest';
import { harmonicMean } from '../../src/math/averages';

describe('harmonicMean (src/math/averages.ts lines 30-33)', () => {
  it('line 30: returns null for the empty-array boundary (length === 0) and a number just above it', () => {
    expect(harmonicMean([])).toBeNull();
    expect(harmonicMean([4])).toBe(4);
    expect(harmonicMean([2, 2])).toBe(2);
  });

  it('line 31: returns null when a value is exactly 0, at positioned elements', () => {
    expect(harmonicMean([0])).toBeNull();
    expect(harmonicMean([0, 2])).toBeNull();
    expect(harmonicMean([2, 0])).toBeNull();
  });

  it('line 31: does not return null just below 0 (negative values are allowed by the guard)', () => {
    expect(harmonicMean([-1])).toBe(-1);
    expect(harmonicMean([-2, -4])).toBe(-2.6666666666666665);
  });

  it('line 31: does not return null just above 0 (positive values)', () => {
    expect(harmonicMean([5])).toBe(5);
    expect(harmonicMean([2, 6])).toBe(3);
  });

  it('line 32: sums exact reciprocals (1 / value) rather than raw values', () => {
    // correct: 2 / (1/2 + 1/2) = 2; raw-value sum mutant would give 2 / 4 = 0.5
    expect(harmonicMean([2, 2])).toBe(2);
    // correct: 4 / (1/4 + 1/4) = 4; raw-value sum mutant would give 4 / 8 = 0.5
    expect(harmonicMean([4, 4])).toBe(4);
    // correct: 2 / (1/1 + 1/3) = 1.5
    expect(harmonicMean([1, 3])).toBe(1.5);
    expect(harmonicMean([3, 1])).toBe(1.5);
    // correct: 10 / (1/10 + 1/10) = 10
    expect(harmonicMean([10, 10])).toBe(10);
    // correct: 2 / (1/0.5 + 1/0.5) = 0.5
    expect(harmonicMean([0.5, 0.5])).toBe(0.5);
  });

  it('line 33: divides values.length by the reciprocal sum', () => {
    // correct: 2 / (1 + 1) = 1; multiplicative or inverted-division mutants differ
    expect(harmonicMean([1, 1])).toBe(1);
    // correct: 2 / (1/2 + 1/2) = 2; reciprocalSum / length = 0.5, length * sum = 2 (caught elsewhere)
    expect(harmonicMean([2, 2])).toBe(2);
    // correct: 2 / (1/-2 + 1/-2) = -2
    expect(harmonicMean([-2, -2])).toBe(-2);
    // correct: 3 / (1/1 + 1/2 + 1/3) = 1.6363636363636365
    expect(harmonicMean([1, 2, 3])).toBe(1.6363636363636365);
  });
});
