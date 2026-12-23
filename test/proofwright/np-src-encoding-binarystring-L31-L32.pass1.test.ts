import { describe, expect, it } from 'vitest';
import { binaryByteLength } from '../../src/encoding/binaryString';

describe('binaryByteLength (src/encoding/binaryString.ts lines 31-32)', () => {
  it('returns 0 when trimmed length is exactly 0 (empty input)', () => {
    expect(binaryByteLength('')).toBe(0);
  });

  it('returns 0 for whitespace-only input (trimmed length === 0)', () => {
    expect(binaryByteLength('   ')).toBe(0);
    expect(binaryByteLength('\t\n')).toBe(0);
  });

  it('returns 1 when trimmed length is 1 and no split occurs', () => {
    expect(binaryByteLength('0')).toBe(1);
    expect(binaryByteLength('1')).toBe(1);
    expect(binaryByteLength(' 0 ')).toBe(1);
  });

  it('returns the space-separated token count when trimmed length > 0', () => {
    expect(binaryByteLength('01')).toBe(1);
    expect(binaryByteLength('01000001 01000010')).toBe(2);
    expect(binaryByteLength('01000001 01000010 01000011')).toBe(3);
  });

  it('trims leading and trailing whitespace before splitting', () => {
    expect(binaryByteLength('  01000001 01000010  ')).toBe(2);
    expect(binaryByteLength('\t01000001\n01000010\t')).toBe(2);
  });

  it('collapses multiple internal whitespace characters into one delimiter', () => {
    expect(binaryByteLength('01000001   01000010')).toBe(2);
    expect(binaryByteLength('01000001\t\n 01000010')).toBe(2);
  });

  it('isolates the trimmed.length === 0 true branch from the split branch', () => {
    // left side true: empty after trim -> ternary short-circuits to 0
    expect(binaryByteLength(' ')).toBe(0);
    // left side false: non-empty after trim -> split branch decides count
    expect(binaryByteLength(' 01000001 ')).toBe(1);
  });
});
