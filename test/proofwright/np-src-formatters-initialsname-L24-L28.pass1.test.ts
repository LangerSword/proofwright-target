import { describe, expect, it } from 'vitest';
import { nameLengthTier } from '../../src/formatters/initialsName';

describe('nameLengthTier (src/formatters/initialsName.ts lines 24-28)', () => {
  it('returns "empty" for the empty string', () => {
    expect(nameLengthTier('')).toBe('empty');
  });

  it('returns "empty" for whitespace-only inputs after trimming', () => {
    expect(nameLengthTier(' ')).toBe('empty');
    expect(nameLengthTier('   ')).toBe('empty');
    expect(nameLengthTier(' \t\n ')).toBe('empty');
  });

  it('returns "short" at the exact lower boundary length 1 after trimming', () => {
    expect(nameLengthTier('a')).toBe('short');
    expect(nameLengthTier('  a  ')).toBe('short');
  });

  it('returns "short" at the exact upper boundary length 3', () => {
    expect(nameLengthTier('abc')).toBe('short');
    expect(nameLengthTier(' a b ')).toBe('short');
  });

  it('returns "normal" just past the short boundary at length 4', () => {
    expect(nameLengthTier('abcd')).toBe('normal');
    expect(nameLengthTier('  abcd  ')).toBe('normal');
  });

  it('returns "normal" at the exact upper boundary length 15', () => {
    expect(nameLengthTier('abcdefghijklmno')).toBe('normal');
    expect(nameLengthTier('  abcdefghijklmno  ')).toBe('normal');
  });

  it('returns "long" just past the normal boundary at length 16', () => {
    expect(nameLengthTier('abcdefghijklmnop')).toBe('long');
    expect(nameLengthTier('  abcdefghijklmnop  ')).toBe('long');
  });

  it('trims leading and trailing whitespace before comparing length', () => {
    expect(nameLengthTier('  ab  ')).toBe('short');
    expect(nameLengthTier('\nab\t')).toBe('short');
    expect(nameLengthTier('  abcd  ')).toBe('normal');
    expect(nameLengthTier('  abcdefghijklmnop  ')).toBe('long');
  });

  it('counts interior whitespace toward the trimmed length', () => {
    expect(nameLengthTier('a  b')).toBe('normal');
    expect(nameLengthTier('a b c')).toBe('normal');
  });
});
