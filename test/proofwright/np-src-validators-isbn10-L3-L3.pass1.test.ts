import { describe, expect, it } from 'vitest';
import {
  isValidIsbn10,
  isbn10CheckDigit,
  formatIsbn10,
  maskIsbn10,
} from '../../src/validators/isbn10';

describe('isValidIsbn10 (src/validators/isbn10.ts line 3 length guard)', () => {
  it('returns false for empty and too-short inputs (length !== 10, shorter side)', () => {
    expect(isValidIsbn10('')).toBe(false);
    expect(isValidIsbn10('0')).toBe(false);
    expect(isValidIsbn10('030640615')).toBe(false);
    expect(isValidIsbn10('03064061')).toBe(false);
  });

  it('returns false for too-long inputs (length !== 10, longer side)', () => {
    expect(isValidIsbn10('03064061520')).toBe(false);
    expect(isValidIsbn10('03064061525')).toBe(false);
    expect(isValidIsbn10(' 0306406152')).toBe(false);
    expect(isValidIsbn10('0306406152 ')).toBe(false);
  });

  it('applies the length guard after stripping hyphens', () => {
    expect(isValidIsbn10('0-306-40615-2')).toBe(true);
    expect(isValidIsbn10('0-306-40615')).toBe(false);
    expect(isValidIsbn10('0-306-40615-25')).toBe(false);
    expect(isValidIsbn10('0-306-4061-5-2')).toBe(true);
    expect(isValidIsbn10('0-306-4061-5')).toBe(false);
  });

  it('accepts valid 10-character ISBN-10 values and rejects bad check digits', () => {
    expect(isValidIsbn10('0306406152')).toBe(true);
    expect(isValidIsbn10('080442957X')).toBe(true);
    expect(isValidIsbn10('0-8044-2957-x')).toBe(true);
    expect(isValidIsbn10('0306406153')).toBe(false);
    expect(isValidIsbn10('0804429570')).toBe(false);
  });

  it('rejects non-digit characters and misplaced X at length 10', () => {
    expect(isValidIsbn10('030640615A')).toBe(false);
    expect(isValidIsbn10('X306406152')).toBe(false);
    expect(isValidIsbn10('0X06406152')).toBe(false);
    expect(isValidIsbn10('030640615X')).toBe(false);
  });
});

describe('isbn10CheckDigit', () => {
  it('computes numeric check digits and X check digit', () => {
    expect(isbn10CheckDigit('030640615')).toBe('2');
    expect(isbn10CheckDigit('080442957')).toBe('X');
    expect(isbn10CheckDigit('000000000')).toBe('0');
  });

  it('returns null for wrong length or non-digit inputs', () => {
    expect(isbn10CheckDigit('')).toBeNull();
    expect(isbn10CheckDigit('03064061')).toBeNull();
    expect(isbn10CheckDigit('0306406152')).toBeNull();
    expect(isbn10CheckDigit('03064061A')).toBeNull();
    expect(isbn10CheckDigit('03064 615')).toBeNull();
  });
});

describe('formatIsbn10 and maskIsbn10', () => {
  it('formats valid ISBN-10 values and normalizes case/hyphens', () => {
    expect(formatIsbn10('0306406152')).toBe('0-306-40615-2');
    expect(formatIsbn10('0-306-40615-2')).toBe('0-306-40615-2');
    expect(formatIsbn10('080442957x')).toBe('0-804-42957-X');
  });

  it('returns the original value unchanged when invalid', () => {
    expect(formatIsbn10('030640615')).toBe('030640615');
    expect(formatIsbn10('03064061520')).toBe('03064061520');
    expect(formatIsbn10('0306406153')).toBe('0306406153');
  });

  it('masks valid values with the last four raw characters and invalid ones as ***', () => {
    expect(maskIsbn10('0306406152')).toBe('***-6152');
    expect(maskIsbn10('0-306-40615-2')).toBe('***-15-2');
    expect(maskIsbn10('080442957X')).toBe('***-957X');
    expect(maskIsbn10('030640615')).toBe('***');
    expect(maskIsbn10('0306406153')).toBe('***');
  });
});
