import { describe, expect, it } from 'vitest';
import { isHexColorUsable } from '../../src/validators/hexColor';

// src/validators/hexColor.ts lines 29-30:
//   if (strict && value.length !== 7) return false;
//   return value.length >= 6;

describe('isHexColorUsable (src/validators/hexColor.ts lines 29-30)', () => {
  it('returns true for a non-strict value exactly on the length-6 boundary', () => {
    expect(isHexColorUsable('a1b2c3')).toBe(true);
  });

  it('returns false for a non-strict value one character below the length-6 boundary', () => {
    expect(isHexColorUsable('a1b2c')).toBe(false);
  });

  it('returns true for a non-strict value one character above the length-6 boundary', () => {
    expect(isHexColorUsable('#a1b2c3')).toBe(true);
  });

  it('returns true for a strict value exactly on the length-7 boundary', () => {
    expect(isHexColorUsable('#a1b2c3', true)).toBe(true);
  });

  it('returns false for a strict value one character below the length-7 boundary', () => {
    expect(isHexColorUsable('a1b2c3', true)).toBe(false);
  });

  it('returns false for a strict value one character above the length-7 boundary', () => {
    expect(isHexColorUsable('#a1b2c3d', true)).toBe(false);
  });
});
