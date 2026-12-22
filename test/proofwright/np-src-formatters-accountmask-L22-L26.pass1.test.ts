import { describe, expect, it } from 'vitest';
import { accountKind } from '../../src/formatters/accountMask';

describe('accountKind (src/formatters/accountMask.ts lines 22-26)', () => {
  it('returns short for empty and non-digit-only input (length 0 < 8)', () => {
    expect(accountKind('')).toBe('short');
    expect(accountKind('abc---')).toBe('short');
  });

  it('returns short at the exact boundary length 7', () => {
    expect(accountKind('1234567')).toBe('short');
  });

  it('returns standard at the exact boundary lengths 8 through 12', () => {
    expect(accountKind('12345678')).toBe('standard');
    expect(accountKind('123456789')).toBe('standard');
    expect(accountKind('123456789012')).toBe('standard');
  });

  it('returns long at the exact boundary lengths 13 through 16', () => {
    expect(accountKind('1234567890123')).toBe('long');
    expect(accountKind('1234567890123456')).toBe('long');
  });

  it('returns extended at the exact boundary length 17 and beyond', () => {
    expect(accountKind('12345678901234567')).toBe('extended');
    expect(accountKind('123456789012345678901234')).toBe('extended');
  });

  it('strips non-digits before measuring length', () => {
    expect(accountKind('1234-5678')).toBe('standard');
    expect(accountKind('1234-5678-9012')).toBe('standard');
    expect(accountKind('1234-5678-9012-3')).toBe('long');
    expect(accountKind('1234-5678-9012-3456')).toBe('long');
    expect(accountKind('1234-5678-9012-3456-7')).toBe('extended');
    expect(accountKind('12-34-567')).toBe('short');
  });
});
