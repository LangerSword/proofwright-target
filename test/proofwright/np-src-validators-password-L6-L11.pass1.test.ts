import { describe, expect, it } from 'vitest';
import { passwordScore } from '../../src/validators/password';

describe('passwordScore (src/validators/password.ts lines 6-11)', () => {
  it('gives no points to an empty password', () => {
    expect(passwordScore('')).toBe(0);
  });

  it('length >= 8 branch: boundary minus one (7), boundary (8), boundary plus one (9)', () => {
    expect(passwordScore('aaaaaaa')).toBe(0); // len 7, no other bonuses
    expect(passwordScore('aaaaaaaa')).toBe(1); // len 8, no other bonuses
    expect(passwordScore('aaaaaaaaa')).toBe(1); // len 9, no other bonuses
  });

  it('length >= 12 branch: boundary minus one (11), boundary (12), boundary plus one (13)', () => {
    expect(passwordScore('aaaaaaaaaaa')).toBe(1); // len 11: only >=8 bonus
    expect(passwordScore('aaaaaaaaaaaa')).toBe(2); // len 12: >=8 + >=12
    expect(passwordScore('aaaaaaaaaaaaa')).toBe(2); // len 13: >=8 + >=12
  });

  it('uppercase && lowercase branch requires both operands', () => {
    // neither -> 0
    expect(passwordScore('')).toBe(0);
    // uppercase only -> && second operand false
    expect(passwordScore('AB')).toBe(0);
    // lowercase only -> && first operand false
    expect(passwordScore('ab')).toBe(0);
    // both -> +1 (would be caught if && became ||)
    expect(passwordScore('Ab')).toBe(1);
    // uppercase only with digit+symbol still scores only digit+symbol
    expect(passwordScore('AB1!')).toBe(1);
    // lowercase only with digit+symbol still scores only digit+symbol
    expect(passwordScore('ab1!')).toBe(1);
    // both case classes plus digit+symbol scores 2
    expect(passwordScore('Ab1!')).toBe(2);
  });

  it('digit && non-alphanumeric branch requires both operands', () => {
    // digits only -> symbol operand false
    expect(passwordScore('12')).toBe(0);
    // symbol only -> digit operand false
    expect(passwordScore('!!')).toBe(0);
    // alphanumeric digits only at length boundary with no case/other bonuses
    expect(passwordScore('12345678')).toBe(1);
    // both digit and symbol -> +1
    expect(passwordScore('1!')).toBe(1);
    // space is a non-alphanumeric character
    expect(passwordScore('1 ')).toBe(1);
    // underscore is a non-alphanumeric character
    expect(passwordScore('1_')).toBe(1);
    // lowercase + symbol but no digit -> no digit+symbol bonus
    expect(passwordScore('!ab')).toBe(0);
  });

  it('combines all four bonuses independently and caps at 4', () => {
    // len 10: >=8 only (+1), mix case (+1), digit+symbol (+1) = 3
    expect(passwordScore('Abcdefgh1!')).toBe(3);
    // len 12: >=8 (+1), >=12 (+1), mix case (+1), digit+symbol (+1) = 4
    expect(passwordScore('Abcdefghij1!')).toBe(4);
    // len 12 lowercase with digit+symbol: 2 length + 1 digit/symbol = 3
    expect(passwordScore('abcdefghij1!')).toBe(3);
    // len 12 mixed case without digit: 2 length + 1 case = 3 (symbol alone gives nothing)
    expect(passwordScore('Abcdefghij!!')).toBe(3);
    // len 12 mixed case with digit but no symbol: 2 length + 1 case = 3
    expect(passwordScore('Abcdefghij12')).toBe(3);
  });
});
