import { describe, expect, it } from 'vitest';
import { parseIntList, summarizeInts } from '../../src/parsers/intList';

describe('np-src-parsers-intlist-L18-L18 pass 2 (line 18: value > max)', () => {
  it('keeps current max when value equals max (signed-zero boundary distinguishes > from >=)', () => {
    const values = parseIntList('0, -0');
    expect(values).toEqual([0, -0]);
    expect(Object.is(values[1], -0)).toBe(true);
    const result = summarizeInts(values);
    expect(result).toEqual({ min: 0, max: 0, sum: 0 });
    expect(Object.is(result?.max, 0)).toBe(true);
    expect(result?.max).toBe(0);
  });

  it('does not update max when value is exactly max - 1', () => {
    const result = summarizeInts(parseIntList('0, -1'));
    expect(result).toEqual({ min: -1, max: 0, sum: -1 });
    expect(Object.is(result?.max, 0)).toBe(true);
  });

  it('updates max when value is exactly max + 1', () => {
    const result = summarizeInts(parseIntList('0, 1'));
    expect(result).toEqual({ min: 0, max: 1, sum: 1 });
    expect(result?.max).toBe(1);
  });

  it('tracks max across equal and larger neighbors in one list', () => {
    const result = summarizeInts([2, 1, 3, 3, 2]);
    expect(result).toEqual({ min: 1, max: 3, sum: 11 });
    expect(result?.max).toBe(3);
  });

  it('returns null for an empty list', () => {
    expect(summarizeInts(parseIntList(''))).toBeNull();
    expect(summarizeInts([])).toBeNull();
  });
});
