import { describe, expect, it } from 'vitest';
import { passwordHint, passwordScore } from '../../src/validators/password';

describe('passwordHint (src/validators/password.ts lines 19-21)', () => {
  it('returns "too short" at length 7 (one below the length-8 threshold)', () => {
    expect(passwordHint('Abcde1!')).toBe('too short');
  });

  it('reaches line 19 at length 8 (exact length threshold) with score 2 and returns "add variety"', () => {
    expect(passwordScore('Abcdef12')).toBe(2);
    expect(passwordHint('Abcdef12')).toBe('add variety');
  });

  it('returns "add variety" for score 1 (length 8, letters only)', () => {
    expect(passwordScore('abcdefgh')).toBe(1);
    expect(passwordHint('abcdefgh')).toBe('add variety');
  });

  it('returns "add variety" for score 2 at length >= 12 (passes length, fails variety)', () => {
    expect(passwordScore('abcdefghijkl')).toBe(2);
    expect(passwordHint('abcdefghijkl')).toBe('add variety');
  });

  it('returns "add variety" for score 2 with only digits and a symbol', () => {
    expect(passwordScore('1234567!')).toBe(2);
    expect(passwordHint('1234567!')).toBe('add variety');
  });

  it('returns "strong" at exact score 3 (line 19 comparison is strictly < 3)', () => {
    expect(passwordScore('Abcdef1!')).toBe(3);
    expect(passwordHint('Abcdef1!')).toBe('strong');
    expect(passwordScore('Abcdefghijk1')).toBe(3);
    expect(passwordHint('Abcdefghijk1')).toBe('strong');
    expect(passwordScore('Abcdefgh1!x')).toBe(3);
    expect(passwordHint('Abcdefgh1!x')).toBe('strong');
  });

  it('treats uppercase-only without lowercase as missing the case pair (score 2 -> "add variety")', () => {
    expect(passwordScore('ABCDEF1!')).toBe(2);
    expect(passwordHint('ABCDEF1!')).toBe('add variety');
  });

  it('treats lowercase-only without uppercase as missing the case pair (score 2 -> "add variety")', () => {
    expect(passwordScore('abcdef1!')).toBe(2);
    expect(passwordHint('abcdef1!')).toBe('add variety');
  });

  it('treats digits without a symbol as missing the digit+symbol pair (score 2 -> "add variety")', () => {
    expect(passwordScore('Abcdef12')).toBe(2);
    expect(passwordHint('Abcdef12')).toBe('add variety');
  });

  it('treats a symbol without a digit as missing the digit+symbol pair (score 2 -> "add variety")', () => {
    expect(passwordScore('Abcdef!@')).toBe(2);
    expect(passwordHint('Abcdef!@')).toBe('add variety');
  });

  it('returns "strong" at length 11, 12 (exact) and 13 with all character classes', () => {
    expect(passwordHint('Abcdefgh1!x')).toBe('strong');
    expect(passwordHint('Abcdefghij1!')).toBe('strong');
    expect(passwordHint('Abcdefghij1!x')).toBe('strong');
    expect(passwordScore('Abcdefghij1!x')).toBe(4);
  });

  it('positive control: length 12 with all classes (score 4) returns "strong"', () => {
    expect(passwordScore('Abcdefghij1!')).toBe(4);
    expect(passwordHint('Abcdefghij1!')).toBe('strong');
  });
});
