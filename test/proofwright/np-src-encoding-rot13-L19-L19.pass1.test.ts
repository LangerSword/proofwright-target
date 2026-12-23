import { describe, expect, it } from 'vitest';
import { isRot13Involution, rot13 } from '../../src/encoding/rot13';

describe('rot13 and isRot13Involution (src/encoding/rot13.ts line 19)', () => {
  it('rot13 maps the exact index-13 boundary for lower and upper case', () => {
    expect(rot13('m')).toBe('z');
    expect(rot13('n')).toBe('a');
    expect(rot13('M')).toBe('Z');
    expect(rot13('N')).toBe('A');
  });

  it('rot13 isolates the low and high branches of the mapping', () => {
    expect(rot13('a')).toBe('n');
    expect(rot13('z')).toBe('m');
    expect(rot13('A')).toBe('N');
    expect(rot13('Z')).toBe('M');
  });

  it('rot13 sweeps the full lowercase and uppercase alphabets', () => {
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    expect(rot13(lower)).toBe('nopqrstuvwxyzabcdefghijklm');
    expect(rot13(upper)).toBe('NOPQRSTUVWXYZABCDEFGHIJKLM');
    expect(rot13(rot13(lower))).toBe(lower);
    expect(rot13(rot13(upper))).toBe(upper);
  });

  it('rot13 passes non-letters through and keeps empty input empty', () => {
    expect(rot13('Hello, World! 123')).toBe('Uryyb, Jbeyq! 123');
    expect(rot13('')).toBe('');
  });

  it('isRot13Involution returns true for single-char boundary inputs and alphabets', () => {
    expect(isRot13Involution('m')).toBe(true);
    expect(isRot13Involution('n')).toBe(true);
    expect(isRot13Involution('M')).toBe(true);
    expect(isRot13Involution('N')).toBe(true);
    expect(isRot13Involution('abcdefghijklmnopqrstuvwxyz')).toBe(true);
    expect(isRot13Involution('ABCDEFGHIJKLMNOPQRSTUVWXYZ')).toBe(true);
  });

  it('isRot13Involution returns true for pass-through text and empty input', () => {
    expect(isRot13Involution('Hello, World! 123')).toBe(true);
    expect(isRot13Involution('')).toBe(true);
    expect(isRot13Involution('aZ09!')).toBe(true);
  });
});
