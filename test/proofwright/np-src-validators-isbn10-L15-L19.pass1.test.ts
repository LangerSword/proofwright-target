import { describe, expect, it } from 'vitest';
import { isValidIsbn10 } from '../../src/validators/isbn10';

describe('isValidIsbn10 (src/validators/isbn10.ts lines 15-19)', () => {
  it('accepts valid ISBN-10 values with numeric check digit', () => {
    expect(isValidIsbn10('0306406152')).toBe(true);
    expect(isValidIsbn10('0000000000')).toBe(true);
  });

  it('accepts a valid ISBN-10 ending with X check digit', () => {
    expect(isValidIsbn10('080442957X')).toBe(true);
    expect(isValidIsbn10('080442957x')).toBe(true);
  });

  it('rejects values whose checksum does not divide by 11', () => {
    expect(isValidIsbn10('0306406153')).toBe(false);
    expect(isValidIsbn10('0306406151')).toBe(false);
    expect(isValidIsbn10('0804429579')).toBe(false);
  });

  it('rejects non-10 lengths at the boundary', () => {
    expect(isValidIsbn10('030640615')).toBe(false);
    expect(isValidIsbn10('03064061520')).toBe(false);
    expect(isValidIsbn10('')).toBe(false);
  });

  it('ignores hyphens and accepts uppercase/lowercase X', () => {
    expect(isValidIsbn10('0-306-40615-2')).toBe(true);
    expect(isValidIsbn10('0-8044-2957-X')).toBe(true);
    expect(isValidIsbn10('0-8044-2957-x')).toBe(true);
    expect(isValidIsbn10('0-306-40615-3')).toBe(false);
  });

  it('rejects non-digit characters via the NaN branch', () => {
    expect(isValidIsbn10('030640615a')).toBe(false);
    expect(isValidIsbn10('03064061A2')).toBe(false);
    expect(isValidIsbn10('abcdefghij')).toBe(false);
  });

  it('rejects X in a non-final position', () => {
    expect(isValidIsbn10('X306406152')).toBe(false);
    expect(isValidIsbn10('080442X57X')).toBe(false);
  });
});
