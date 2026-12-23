import { describe, expect, it } from 'vitest';
import { isRunLengthCompact } from '../../src/encoding/runLength';

describe('isRunLengthCompact (src/encoding/runLength.ts line 32)', () => {
  it('returns false for the empty string (length > 0 is false)', () => {
    expect(isRunLengthCompact('')).toBe(false);
  });

  it('returns false for a single character (length 1 does not shrink)', () => {
    expect(isRunLengthCompact('a')).toBe(false);
  });

  it('returns false when the encoded string is longer than the input', () => {
    expect(isRunLengthCompact('ab')).toBe(false);
    expect(isRunLengthCompact('aab')).toBe(false);
    expect(isRunLengthCompact('aabbc')).toBe(false);
  });

  it('returns false at the exact equality boundary where encoded length equals input length', () => {
    expect(isRunLengthCompact('aa')).toBe(false);
    expect(isRunLengthCompact('aabb')).toBe(false);
    expect(isRunLengthCompact('abbb')).toBe(false);
  });

  it('returns true exactly when encoded length is strictly less than input length', () => {
    expect(isRunLengthCompact('aaa')).toBe(true);
    expect(isRunLengthCompact('aaaa')).toBe(true);
    expect(isRunLengthCompact('abbbb')).toBe(true);
    expect(isRunLengthCompact('aaabbb')).toBe(true);
  });
});
