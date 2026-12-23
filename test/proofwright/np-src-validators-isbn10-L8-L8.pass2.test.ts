import { describe, expect, it } from 'vitest';
import { isValidIsbn10 } from '../../src/validators/isbn10';

describe('isValidIsbn10 (src/validators/isbn10.ts line 8)', () => {
  it('returns false when a non-digit character reaches the NaN guard at any position', () => {
    expect(isValidIsbn10('123456789A')).toBe(false);
    expect(isValidIsbn10('A234567890')).toBe(false);
    expect(isValidIsbn10('12345 6789')).toBe(false);
  });

  it('returns false when X appears before the final position (NaN guard on line 8)', () => {
    expect(isValidIsbn10('X234567890')).toBe(false);
    expect(isValidIsbn10('03064X6152')).toBe(false);
  });

  it('treats X only at the final position (digit 10) and accepts a valid check digit', () => {
    expect(isValidIsbn10('080442957X')).toBe(true);
    expect(isValidIsbn10('080442957x')).toBe(true);
  });

  it('returns false when the final character is non-digit and not X', () => {
    expect(isValidIsbn10('030640615Y')).toBe(false);
    expect(isValidIsbn10('030640615-')).toBe(false);
  });

  it('accepts a valid all-digit ISBN-10 and rejects a wrong check digit', () => {
    expect(isValidIsbn10('0306406152')).toBe(true);
    expect(isValidIsbn10('0306406153')).toBe(false);
  });

  it('returns false when the cleaned length is not 10', () => {
    expect(isValidIsbn10('030640615')).toBe(false);
    expect(isValidIsbn10('03064061521')).toBe(false);
  });
});
