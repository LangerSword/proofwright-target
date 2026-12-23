import { describe, expect, it } from 'vitest';
import { isBinaryText } from '../../src/encoding/binaryString';

describe('isBinaryText (src/encoding/binaryString.ts line 27)', () => {
  it('rejects the empty string where the length conjunct is false', () => {
    expect(isBinaryText('')).toBe(false);
  });

  it('rejects length-0 boundary input whose string coercion matches the binary regex (other conjunct true)', () => {
    const boundary = { length: 0, toString: () => '0' } as unknown as string;
    expect(isBinaryText(boundary)).toBe(false);
  });

  it('accepts one step past the length-0 boundary (length 1)', () => {
    expect(isBinaryText('0')).toBe(true);
  });

  it('accepts a non-empty binary-only string where both conjuncts are true', () => {
    expect(isBinaryText('0')).toBe(true);
    expect(isBinaryText('1')).toBe(true);
    expect(isBinaryText('01')).toBe(true);
    expect(isBinaryText('01000001 01000010')).toBe(true);
    expect(isBinaryText('   ')).toBe(true);
  });

  it('accepts a boundary input that is only spaces (non-empty and binary charset true)', () => {
    expect(isBinaryText(' ')).toBe(true);
  });

  it('rejects non-empty strings outside the binary charset (one conjunct true, one false)', () => {
    expect(isBinaryText('2')).toBe(false);
    expect(isBinaryText('abc')).toBe(false);
    expect(isBinaryText('01\t01')).toBe(false);
    expect(isBinaryText('01000001\n01000010')).toBe(false);
  });
});
