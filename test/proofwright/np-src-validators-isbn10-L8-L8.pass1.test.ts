import { describe, expect, it } from 'vitest';
import { isValidIsbn10 } from '../../src/validators/isbn10';

describe('isValidIsbn10 (src/validators/isbn10.ts line 8 length check)', () => {
  it('returns false for length 9 (one below the threshold)', () => {
    expect(isValidIsbn10('030640615')).toBe(false);
    expect(isValidIsbn10('0-306-40615')).toBe(false);
  });

  it('returns false for length 11 (one above the threshold)', () => {
    expect(isValidIsbn10('03064061520')).toBe(false);
    expect(isValidIsbn10('0306406152X')).toBe(false);
    expect(isValidIsbn10('0-306-40615-2X')).toBe(false);
  });

  it('does not short-circuit at the length check for exact length 10', () => {
    expect(isValidIsbn10('0306406152')).toBe(true);
    expect(isValidIsbn10('0306406153')).toBe(false);
    expect(isValidIsbn10('080442957X')).toBe(true);
  });

  it('handles empty and hyphen-only inputs via the length check', () => {
    expect(isValidIsbn10('')).toBe(false);
    expect(isValidIsbn10('----------')).toBe(false);
    expect(isValidIsbn10('----------0')).toBe(false);
  });

  it('counts length after stripping hyphens and uppercasing', () => {
    expect(isValidIsbn10('0-306-40615-2')).toBe(true);
    expect(isValidIsbn10('0-306-40615-X')).toBe(false);
    expect(isValidIsbn10('0-306-40615-x')).toBe(false);
    expect(isValidIsbn10('0-306-40615')).toBe(false);
    expect(isValidIsbn10('0-306-40615-20')).toBe(false);
    expect(isValidIsbn10('--0306406152--')).toBe(true);
  });
});
