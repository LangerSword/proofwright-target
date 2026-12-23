import { describe, expect, it } from 'vitest';
import { isTwinPrime } from '../../src/math/primes';

describe('isTwinPrime (src/math/primes.ts line 23)', () => {
  it('returns true when only n + 2 is prime (n - 2 is not)', () => {
    // n = 3: isPrime(3) true, isPrime(1) false, isPrime(5) true
    expect(isTwinPrime(3)).toBe(true);
    // n = 11: isPrime(11) true, isPrime(9) false, isPrime(13) true
    expect(isTwinPrime(11)).toBe(true);
  });

  it('returns true when only n - 2 is prime (n + 2 is not)', () => {
    // n = 7: isPrime(7) true, isPrime(5) true, isPrime(9) false
    expect(isTwinPrime(7)).toBe(true);
    // n = 13: isPrime(13) true, isPrime(11) true, isPrime(15) false
    expect(isTwinPrime(13)).toBe(true);
  });

  it('returns true when both n - 2 and n + 2 are prime', () => {
    // n = 5: isPrime(5) true, isPrime(3) true, isPrime(7) true
    expect(isTwinPrime(5)).toBe(true);
  });

  it('returns false when n is prime but neither n - 2 nor n + 2 is prime', () => {
    // n = 23: isPrime(23) true, isPrime(21) false, isPrime(25) false
    expect(isTwinPrime(23)).toBe(false);
    // n = 2: isPrime(2) true, isPrime(0) false, isPrime(4) false
    expect(isTwinPrime(2)).toBe(false);
  });

  it('returns false when n itself is not prime', () => {
    expect(isTwinPrime(0)).toBe(false);
    expect(isTwinPrime(1)).toBe(false);
    expect(isTwinPrime(4)).toBe(false);
    expect(isTwinPrime(9)).toBe(false);
    expect(isTwinPrime(-3)).toBe(false);
  });
});
