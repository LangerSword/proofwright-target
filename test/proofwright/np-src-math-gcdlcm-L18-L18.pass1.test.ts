import { describe, expect, it } from 'vitest';
import { isCoprime } from '../../src/math/gcdLcm';

describe('isCoprime (src/math/gcdLcm.ts line 18)', () => {
  it('returns true when gcd is exactly 1', () => {
    expect(isCoprime(1, 1)).toBe(true);
    expect(isCoprime(3, 5)).toBe(true);
    expect(isCoprime(7, 13)).toBe(true);
    expect(isCoprime(12, 25)).toBe(true);
    expect(isCoprime(-3, 5)).toBe(true);
    expect(isCoprime(3, -5)).toBe(true);
    expect(isCoprime(-3, -5)).toBe(true);
  });

  it('handles zero operands through gcd(abs(trunc(.))): isCoprime(0, 1) and (1, 0) are true, (0, 0) is false', () => {
    expect(isCoprime(0, 1)).toBe(true);
    expect(isCoprime(1, 0)).toBe(true);
    expect(isCoprime(0, -1)).toBe(true);
    expect(isCoprime(-1, 0)).toBe(true);
    expect(isCoprime(0, 5)).toBe(false);
    expect(isCoprime(5, 0)).toBe(false);
    expect(isCoprime(0, 0)).toBe(false);
  });

  it('returns false on the exact boundary gcd === 2 (kills >, >=, <=, < mutations)', () => {
    expect(isCoprime(2, 4)).toBe(false);
    expect(isCoprime(2, 2)).toBe(false);
    expect(isCoprime(2, 3)).toBe(true);
    expect(isCoprime(3, 2)).toBe(true);
  });

  it('returns false when gcd is greater than 2', () => {
    expect(isCoprime(12, 18)).toBe(false);
    expect(isCoprime(4, 6)).toBe(false);
    expect(isCoprime(100, 10)).toBe(false);
  });

  it('truncates fractional operands before comparing gcd to 1', () => {
    expect(isCoprime(1.9, 1.1)).toBe(true);
    expect(isCoprime(2.9, 4.9)).toBe(false);
    expect(isCoprime(2.9, 3.9)).toBe(true);
    expect(isCoprime(0.9, 1.9)).toBe(true);
  });
});
