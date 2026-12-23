import { describe, expect, it } from 'vitest';
import { isAcronymLike } from '../../src/strings/abbreviate';

describe('isAcronymLike (src/strings/abbreviate.ts line 24)', () => {
  it('returns false below the length threshold (empty and single char)', () => {
    expect(isAcronymLike('')).toBe(false);
    expect(isAcronymLike('A')).toBe(false);
    expect(isAcronymLike('a')).toBe(false);
  });

  it('returns true exactly at the length threshold of 2 for uppercase input', () => {
    expect(isAcronymLike('AB')).toBe(true);
    expect(isAcronymLike('IO')).toBe(true);
  });

  it('returns true above the length threshold for uppercase input', () => {
    expect(isAcronymLike('ABC')).toBe(true);
    expect(isAcronymLike('PNG')).toBe(true);
  });

  it('returns false when the input is not entirely uppercase regardless of length', () => {
    expect(isAcronymLike('Ab')).toBe(false);
    expect(isAcronymLike('aB')).toBe(false);
    expect(isAcronymLike('abc')).toBe(false);
    expect(isAcronymLike('ABc')).toBe(false);
  });

  it('returns false when the input contains a space regardless of length or case', () => {
    expect(isAcronymLike('A B')).toBe(false);
    expect(isAcronymLike('A B C')).toBe(false);
    expect(isAcronymLike(' ')).toBe(false);
    expect(isAcronymLike('AB CD')).toBe(false);
  });

  it('returns true for length-2 and longer uppercase strings without spaces, including digits and punctuation', () => {
    expect(isAcronymLike('A1')).toBe(true);
    expect(isAcronymLike('R2')).toBe(true);
    expect(isAcronymLike('A-B')).toBe(true);
  });
});
