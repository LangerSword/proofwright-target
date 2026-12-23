import { describe, expect, it } from 'vitest';
import { isStrongPassword } from '../../src/validators/password';

describe('isStrongPassword (src/validators/password.ts line 15)', () => {
  it('accepts length 12 with score >= 3 on the exact boundary', () => {
    // 12 chars: len>=8 (1), len>=12 (1), upper+lower (1), digit+special (1) => score 4
    expect(isStrongPassword('Abcdefghij1!')).toBe(true);
    // 12 chars: len>=8 (1), len>=12 (1), upper+lower (1) => score exactly 3
    expect(isStrongPassword('Abcdefghijkl')).toBe(true);
  });

  it('rejects length 11 just below the threshold even when score >= 3', () => {
    // 11 chars: len>=8 (1), upper+lower (1), digit+special (1) => score 3, length fails
    expect(isStrongPassword('Abcdefghi1!')).toBe(false);
  });

  it('accepts length 13 just above the threshold when score >= 3', () => {
    expect(isStrongPassword('Abcdefghijk1!')).toBe(true);
  });

  it('rejects long input when passwordScore is below 3 (length operand alone is not enough)', () => {
    // 12 lowercase letters: score 2 (len>=8, len>=12), upper/lower and digit/special fail
    expect(isStrongPassword('abcdefghijkl')).toBe(false);
    // 12 chars with digit but no special: score 2
    expect(isStrongPassword('abcdefghijk1')).toBe(false);
  });

  it('rejects short input where both operands are false', () => {
    expect(isStrongPassword('short')).toBe(false);
    expect(isStrongPassword('')).toBe(false);
  });
});
