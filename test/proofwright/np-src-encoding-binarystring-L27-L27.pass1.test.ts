import { describe, expect, it } from 'vitest';
import { isBinaryText } from '../../src/encoding/binaryString';

describe('isBinaryText (src/encoding/binaryString.ts line 27)', () => {
  it('returns false for the empty string (length > 0 boundary false side)', () => {
    expect(isBinaryText('')).toBe(false);
  });

  it('returns true for a single binary digit (length > 0 boundary true side)', () => {
    expect(isBinaryText('0')).toBe(true);
    expect(isBinaryText('1')).toBe(true);
  });

  it('returns true for space-separated binary text and plain spaces', () => {
    expect(isBinaryText(' ')).toBe(true);
    expect(isBinaryText('01000001 01000010')).toBe(true);
  });

  it('returns false for non-binary characters even when non-empty', () => {
    expect(isBinaryText('2')).toBe(false);
    expect(isBinaryText('0102')).toBe(false);
    expect(isBinaryText('ABC')).toBe(false);
    expect(isBinaryText('01\n01')).toBe(false);
  });
});
