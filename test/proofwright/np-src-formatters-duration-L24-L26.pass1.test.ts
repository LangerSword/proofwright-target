import { describe, expect, it } from 'vitest';
import { splitDuration } from '../../src/formatters/duration';

describe('splitDuration (src/formatters/duration.ts lines 24-26)', () => {
  it('splits normal durations into exact hours, minutes and seconds', () => {
    expect(splitDuration(0)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
    expect(splitDuration(59)).toEqual({ hours: 0, minutes: 0, seconds: 59 });
    expect(splitDuration(60)).toEqual({ hours: 0, minutes: 1, seconds: 0 });
    expect(splitDuration(3599)).toEqual({ hours: 0, minutes: 59, seconds: 59 });
    expect(splitDuration(3600)).toEqual({ hours: 1, minutes: 0, seconds: 0 });
    expect(splitDuration(3661)).toEqual({ hours: 1, minutes: 1, seconds: 1 });
    expect(splitDuration(7325)).toEqual({ hours: 2, minutes: 2, seconds: 5 });
  });

  it('floors fractional seconds and clamps negatives to zero', () => {
    expect(splitDuration(1.9)).toEqual({ hours: 0, minutes: 0, seconds: 1 });
    expect(splitDuration(59.999)).toEqual({ hours: 0, minutes: 0, seconds: 59 });
    expect(splitDuration(-0.5)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
    expect(splitDuration(-3600)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
  });

  it('uses the normal branch just below the 359_999 boundary', () => {
    expect(splitDuration(359_998)).toEqual({ hours: 99, minutes: 59, seconds: 58 });
  });

  it('uses the normal branch exactly on the 359_999 boundary', () => {
    expect(splitDuration(359_999)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
    expect(splitDuration(359_999.9)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
  });

  it('clamps to 99:59:59 just above the boundary and at larger values', () => {
    expect(splitDuration(360_000)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
    expect(splitDuration(360_001)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
    expect(splitDuration(864_000)).toEqual({ hours: 99, minutes: 59, seconds: 59 });
  });
});
