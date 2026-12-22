import { describe, expect, it } from 'vitest';
import { isSortedIntList } from '../../src/parsers/intList';

describe('isSortedIntList (src/parsers/intList.ts lines 35-39)', () => {
  it('returns true for the empty list', () => {
    expect(isSortedIntList('')).toBe(true);
  });

  it('returns true for a single integer', () => {
    expect(isSortedIntList('7')).toBe(true);
  });

  it('returns true for an ascending pair', () => {
    expect(isSortedIntList('1,2')).toBe(true);
  });

  it('returns false when the first pair descends', () => {
    expect(isSortedIntList('2,1')).toBe(false);
  });

  it('returns true for equal adjacent values', () => {
    expect(isSortedIntList('2,2')).toBe(true);
  });

  it('returns false when a later adjacent pair descends', () => {
    expect(isSortedIntList('1,2,1')).toBe(false);
  });

  it('returns true for non-decreasing values beyond the first pair', () => {
    expect(isSortedIntList('1,2,2,3')).toBe(true);
  });

  it('returns true for whitespace-only input', () => {
    expect(isSortedIntList('   ')).toBe(true);
  });

  it('skips non-integer tokens before checking order', () => {
    expect(isSortedIntList('1, x, 2')).toBe(true);
    expect(isSortedIntList('2, x, 1')).toBe(false);
  });

  it('skips the loop when the parsed values array-like reports length 1', () => {
    const values = { 0: 10, 1: 5, length: 1 } as {
      0: number;
      1: number;
      length: number;
      map?: unknown;
      filter?: unknown;
    };
    values.map = () => values;
    values.filter = () => values;
    const input = {
      trim: () => ({ length: 1 }),
      split: () => values,
    } as unknown as string;

    expect(isSortedIntList(input)).toBe(true);
  });
});
