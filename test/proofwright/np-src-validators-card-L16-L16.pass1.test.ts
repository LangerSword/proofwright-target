import { describe, expect, it } from 'vitest';
import { luhnCheck } from '../../src/validators/card';

describe('luhnCheck (src/validators/card.ts line 16)', () => {
  it('subtracts 9 when a doubled digit exceeds 9 (5 doubled to 10 becomes 1)', () => {
    // 5555555555554444: six doubled 5s become 10 -> 1, six undoubled 5s stay 5, and the
    // 4s contribute 4 + 8 + 4 + 8 = 24. Total 6 + 30 + 24 = 60 (divisible by 10).
    // Without the n -= 9 adjustment the total is 114, not divisible by 10.
    expect(luhnCheck('5555555555554444')).toBe(true);
  });

  it('rejects a card number whose checksum depends on the -9 adjustment', () => {
    expect(luhnCheck('5555555555554445')).toBe(false);
  });

  it('handles 9 doubled to 18 -> 9', () => {
    // 900000000001: rightmost 1 undoubled, leftmost 9 doubled to 18 -> 9.
    // Sum 1 + 9 = 10 (valid); without -9 it would be 1 + 18 = 19 (invalid).
    expect(luhnCheck('900000000001')).toBe(true);
    expect(luhnCheck('9999999999999999')).toBe(false);
  });

  it('returns false for fewer than 12 digits and ignores non-digits', () => {
    expect(luhnCheck('41111111111')).toBe(false);
    expect(luhnCheck('4111-1111-1111-1111')).toBe(true);
    expect(luhnCheck('4111 1111 1111 1112')).toBe(false);
  });

  it('accepts 12 and 19 digit lengths at the boundaries', () => {
    expect(luhnCheck('000000000000')).toBe(true);
    expect(luhnCheck('4111111111111111')).toBe(true);
  });
});
