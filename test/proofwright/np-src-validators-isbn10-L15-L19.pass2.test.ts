import { describe, expect, it } from 'vitest';
import { isbn10CheckDigit, isValidIsbn10 } from '../../src/validators/isbn10';

describe('isbn10 check digit and validation (L15-L19)', () => {
  it('validates known ISBN-10 values', () => {
    expect(isValidIsbn10('0306406152')).toBe(true);
    expect(isValidIsbn10('080442957X')).toBe(true);
    expect(isValidIsbn10('0306406153')).toBe(false);
    expect(isValidIsbn10('030640615')).toBe(false);
    expect(isValidIsbn10('03064061520')).toBe(false);
  });

  it('computes numeric check digits for nine-digit prefixes', () => {
    expect(isbn10CheckDigit('030640615')).toBe('2');
    expect(isbn10CheckDigit('080442957')).toBe('X');
    expect(isbn10CheckDigit('000000000')).toBe('0');
  });

  it('rejects prefixes that are not exactly nine digits', () => {
    expect(isbn10CheckDigit('')).toBeNull();
    expect(isbn10CheckDigit('03064061')).toBeNull();
    expect(isbn10CheckDigit('0306406152')).toBeNull();
    expect(isbn10CheckDigit('03064061X')).toBeNull();
    expect(isbn10CheckDigit('030640615X')).toBeNull();
  });
});
