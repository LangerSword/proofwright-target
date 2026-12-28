import { describe, expect, it } from 'vitest';
import { binomial, factorial, factorialDigitCount, isFactorialTarget } from '../../src/math/factorial';

describe('factorial helpers (src/math/factorial.ts lines 1-28)', () => {
  it('factorial rejects negatives, non-integers, and n > 20', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
    expect(factorial(5)).toBe(120);
    expect(() => factorial(-1)).toThrow(RangeError);
    expect(() => factorial(1.5)).toThrow('n must be a non-negative integer');
    expect(() => factorial(21)).toThrow('n too large');
  });

  it('binomial returns null for out-of-range k and the exact count otherwise', () => {
    expect(binomial(5, 2)).toBe(10);
    expect(binomial(5, 0)).toBe(1);
    expect(binomial(5, 5)).toBe(1);
    expect(binomial(5, 6)).toBeNull();
    expect(binomial(5, -1)).toBeNull();
  });

  it('isFactorialTarget recognizes factorial numbers and rejects others', () => {
    expect(isFactorialTarget(1)).toBe(true);
    expect(isFactorialTarget(2)).toBe(true);
    expect(isFactorialTarget(120)).toBe(true);
    expect(isFactorialTarget(121)).toBe(false);
  });

  it('factorialDigitCount counts the digits of the factorial', () => {
    expect(factorialDigitCount(5)).toBe(3); // 120
    expect(factorialDigitCount(10)).toBe(7); // 3628800
  });
});
