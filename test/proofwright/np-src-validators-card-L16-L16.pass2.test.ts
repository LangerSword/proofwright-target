import { describe, expect, it } from 'vitest';
import { luhnCheck } from '../../src/validators/card';

describe('luhnCheck (src/validators/card.ts line 16)', () => {
  it('subtracts 9 when a doubled digit is 10 (5 doubled, line 16 true branch)', () => {
    // 5555555555554444: six doubled 5s become 10 -> 1, six undoubled 5s stay 5,
    // and the 4s contribute 4 + 8 + 4 + 8 = 24. Adjusted total 6 + 30 + 24 = 60.
    // Without the n -= 9 reduction the total is 114, so the exact true result pins the branch.
    expect(luhnCheck('5555555555554444')).toBe(true);
    expect(luhnCheck('5555555555554445')).toBe(false);
  });

  it('subtracts 9 when a doubled digit is 18 (9 doubled, line 16 true branch)', () => {
    // 900000000001: the rightmost 1 is undoubled and the leftmost 9 doubles to 18 -> 9.
    // Adjusted total 1 + 9 = 10 (valid); without the reduction it is 1 + 18 = 19.
    expect(luhnCheck('900000000001')).toBe(true);
    expect(luhnCheck('900000000002')).toBe(false);
  });

  it('does not subtract when a doubled digit is 8 (4 doubled, line 16 false branch)', () => {
    // 4111111111111111: leftmost 4 doubles to 8 (not > 9), remaining 1s contribute
    // 8 undoubled ones plus 7 doubled twos: 8 + 8 + 14 = 30 (valid).
    expect(luhnCheck('4111111111111111')).toBe(true);
    expect(luhnCheck('4111111111111112')).toBe(false);
  });

  it('does not subtract when a doubled digit is 0 (line 16 false branch)', () => {
    expect(luhnCheck('000000000000')).toBe(true);
  });

  it('pins the closest reachable even operands around the line 16 threshold', () => {
    // n is always even here (digit 0-9 doubled), so n=9 is unreachable: the
    // nearest operands are n=8 (false branch) and n=10 (true branch).
    // 4 doubled to 8 stays 8 (false side); 5 doubled to 10 becomes 1 (true side).
    expect(luhnCheck('5555555555554444')).toBe(true);
  });
});
