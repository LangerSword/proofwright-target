import { describe, expect, it } from 'vitest';
import { isFactorialTarget } from '../../src/math/factorial';

describe('isFactorialTarget (src/math/factorial.ts lines 17-23)', () => {
  it('returns true for 1 without entering the while loop (fact < n is false)', () => {
    expect(isFactorialTarget(1)).toBe(true);
  });

  it('returns false for 0 (while loop never runs, fact stays 1)', () => {
    expect(isFactorialTarget(0)).toBe(false);
  });

  it('returns false for negative inputs without entering the loop', () => {
    expect(isFactorialTarget(-1)).toBe(false);
    expect(isFactorialTarget(-24)).toBe(false);
  });

  it('returns true for 2 after exactly one loop iteration', () => {
    expect(isFactorialTarget(2)).toBe(true);
  });

  it('returns false for 3 and 5 (loop stops at the first factorial >= n)', () => {
    expect(isFactorialTarget(3)).toBe(false);
    expect(isFactorialTarget(5)).toBe(false);
  });

  it('returns true for all factorials up to 20! (every loop boundary)', () => {
    expect(isFactorialTarget(6)).toBe(true);
    expect(isFactorialTarget(24)).toBe(true);
    expect(isFactorialTarget(120)).toBe(true);
    expect(isFactorialTarget(720)).toBe(true);
    expect(isFactorialTarget(5040)).toBe(true);
    expect(isFactorialTarget(40320)).toBe(true);
    expect(isFactorialTarget(362880)).toBe(true);
    expect(isFactorialTarget(3628800)).toBe(true);
    expect(isFactorialTarget(39916800)).toBe(true);
    expect(isFactorialTarget(479001600)).toBe(true);
  });

  it('returns false one below and one above a factorial boundary', () => {
    expect(isFactorialTarget(23)).toBe(false);
    expect(isFactorialTarget(25)).toBe(false);
    expect(isFactorialTarget(119)).toBe(false);
    expect(isFactorialTarget(121)).toBe(false);
    expect(isFactorialTarget(479001599)).toBe(false);
    expect(isFactorialTarget(479001601)).toBe(false);
  });

  it('keeps iterating past 10! for inputs between 10! and 11!', () => {
    expect(isFactorialTarget(40000000)).toBe(false);
  });
});
