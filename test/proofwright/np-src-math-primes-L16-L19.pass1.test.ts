import { describe, expect, it } from 'vitest';
import { primeCountUpTo } from '../../src/math/primes';

describe('primeCountUpTo (src/math/primes.ts lines 16-19)', () => {
  it('returns 0 for n below the n < 2 boundary', () => {
    expect(primeCountUpTo(1)).toBe(0);
    expect(primeCountUpTo(0)).toBe(0);
    expect(primeCountUpTo(-1)).toBe(0);
    expect(primeCountUpTo(-100)).toBe(0);
  });

  it('treats exactly 2 as the inclusive lower boundary (n < 2 is false at 2)', () => {
    expect(primeCountUpTo(2)).toBe(1);
  });

  it('includes n itself when n is prime (loop bound i <= n inclusive)', () => {
    expect(primeCountUpTo(3)).toBe(2);
    expect(primeCountUpTo(5)).toBe(3);
    expect(primeCountUpTo(7)).toBe(4);
    expect(primeCountUpTo(11)).toBe(5);
  });

  it('counts composites as non-primes and keeps i += 1 / count += 1 exact', () => {
    expect(primeCountUpTo(4)).toBe(2);
    expect(primeCountUpTo(6)).toBe(3);
    expect(primeCountUpTo(8)).toBe(4);
    expect(primeCountUpTo(9)).toBe(4);
    expect(primeCountUpTo(10)).toBe(4);
    expect(primeCountUpTo(12)).toBe(5);
  });

  it('matches the exact prime count for larger inputs', () => {
    expect(primeCountUpTo(20)).toBe(8);
    expect(primeCountUpTo(50)).toBe(15);
    expect(primeCountUpTo(100)).toBe(25);
  });

  it('only counts integers up to a non-integer n', () => {
    expect(primeCountUpTo(2.9)).toBe(1);
    expect(primeCountUpTo(3.5)).toBe(2);
    expect(primeCountUpTo(5.99)).toBe(3);
  });
});
