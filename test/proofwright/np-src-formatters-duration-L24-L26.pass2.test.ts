import { describe, expect, it } from 'vitest';
import { splitDuration } from '../../src/formatters/duration';

describe('splitDuration (src/formatters/duration.ts lines 24-26)', () => {
  it('does not clamp a value just below the 359_999 threshold', () => {
    expect(splitDuration(359_998)).toEqual({ hours: 99, minutes: 59, seconds: 58 });
  });

  it('handles exactly the 359_999 threshold', () => {
    // Line 25 compares safe > 359_999. At safe === 359_999 both the true
    // branch ({99,59,59}) and the else branch (99*3600+59*60+59 = 359_999)
    // yield the identical value, so the ROR mutant `>` -> `>=` is
    // observationally equivalent at this boundary; we still pin the exact
    // unmutated result here.
    expect(splitDuration(359_999)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
  });

  it('clamps just above the 359_999 threshold', () => {
    expect(splitDuration(360_000)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
    expect(splitDuration(359_999 * 10)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
  });

  it('floors fractional seconds before comparing at the threshold', () => {
    expect(splitDuration(359_999.9)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
    expect(splitDuration(359_997.9)).toEqual({ hours: 99, minutes: 59, seconds: 57 });
    expect(splitDuration(360_000.1)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
  });

  it('clamps negative input to zero', () => {
    expect(splitDuration(-1)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
    expect(splitDuration(0)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
    expect(splitDuration(3661)).toEqual({ hours: 1, minutes: 1, seconds: 1 });
  });
});
