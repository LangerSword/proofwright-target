import { describe, expect, it } from 'vitest';
import { clamp, clamp01 } from '../src/math/clampMath';
import { lerp, inverseLerp } from '../src/math/lerp';
import { gcd, lcm } from '../src/math/gcdLcm';
import { factorial, binomial } from '../src/math/factorial';
import { isPrime, nextPrime } from '../src/math/primes';
import { mean, weightedMean } from '../src/math/averages';
import { compoundInterest, simpleInterest } from '../src/math/interest';
import { rectArea, rectPerimeter, rectCenter } from '../src/math/rectMath';
import { circleArea, circleCircumference } from '../src/math/circleMath';
import { roundToMultiple, ceilToMultiple } from '../src/math/roundingMath';

describe('math extras', () => {
  it('clamps numeric values', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
    expect(() => clamp(1, 10, 0)).toThrow();
    expect(clamp01(1.5)).toBe(1);
    expect(clamp01(-2)).toBe(0);
  });

  it('interpolates numeric ranges', () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
    expect(lerp(10, 20, 0)).toBe(10);
    expect(inverseLerp(0, 10, 5)).toBe(0.5);
    expect(inverseLerp(5, 5, 1)).toBeNull();
  });

  it('computes greatest common divisors and multiples', () => {
    expect(gcd(12, 18)).toBe(6);
    expect(gcd(0, 5)).toBe(5);
    expect(lcm(4, 6)).toBe(12);
    expect(lcm(0, 5)).toBe(0);
  });

  it('computes factorials and binomial coefficients', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(5)).toBe(120);
    expect(() => factorial(-1)).toThrow();
    expect(() => factorial(25)).toThrow();
    expect(binomial(5, 2)).toBe(10);
    expect(binomial(5, 5)).toBe(1);
  });

  it('works with prime numbers', () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(9)).toBe(false);
    expect(isPrime(13)).toBe(true);
    expect(nextPrime(10)).toBe(11);
    expect(nextPrime(13)).toBe(17);
  });

  it('computes several kinds of means', () => {
    expect(mean([1, 2, 3])).toBe(2);
    expect(mean([])).toBeNull();
    expect(weightedMean([10, 20], [1, 3])).toBe(17.5);
  });

  it('computes interest growth', () => {
    expect(compoundInterest(1000, 12, 1, 12)).toBe(1126.83);
    expect(compoundInterest(1000, 5, 0)).toBe(1000);
    expect(simpleInterest(1000, 5, 2)).toBe(1100);
    expect(simpleInterest(1000, 5, 0)).toBe(1000);
  });

  it('measures axis-aligned rectangles', () => {
    const rect = { x: 0, y: 0, width: 4, height: 5 };
    expect(rectArea(rect)).toBe(20);
    expect(rectPerimeter(rect)).toBe(18);
    expect(rectCenter(rect)).toEqual({ x: 2, y: 2.5 });
  });

  it('measures circles', () => {
    expect(circleArea(2)).toBe(12.57);
    expect(circleArea(-1)).toBe(0);
    expect(circleCircumference(1)).toBe(6.28);
    expect(circleCircumference(-2)).toBe(0);
  });

  it('rounds values to multiples', () => {
    expect(roundToMultiple(13, 5)).toBe(15);
    expect(roundToMultiple(12, 5)).toBe(10);
    expect(() => roundToMultiple(1, 0)).toThrow();
    expect(ceilToMultiple(11, 5)).toBe(15);
    expect(ceilToMultiple(10, 5)).toBe(10);
    expect(() => ceilToMultiple(1, 0)).toThrow();
  });
});
