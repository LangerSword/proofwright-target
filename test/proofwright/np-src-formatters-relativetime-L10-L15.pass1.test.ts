import { describe, expect, it } from 'vitest';
import { relativeBucket } from '../../src/formatters/relativeTime';

describe('relativeBucket (src/formatters/relativeTime.ts lines 10-15)', () => {
  it('takes Math.abs of the input on line 10 (negative and positive agree)', () => {
    expect(relativeBucket(-2)).toBe('week');
    expect(relativeBucket(2)).toBe('week');
    expect(relativeBucket(-7)).toBe('week');
    expect(relativeBucket(-8)).toBe('month');
    expect(relativeBucket(-30)).toBe('month');
    expect(relativeBucket(-31)).toBe('year');
    expect(relativeBucket(-365)).toBe('year');
    expect(relativeBucket(-366)).toBe('years');
  });

  it('returns day at abs 0 and 1, and week just past 1 (line 11 boundary <= 1)', () => {
    expect(relativeBucket(0)).toBe('day');
    expect(relativeBucket(-0)).toBe('day');
    expect(relativeBucket(1)).toBe('day');
    expect(relativeBucket(-1)).toBe('day');
    expect(relativeBucket(2)).toBe('week');
  });

  it('returns week at abs 2..7 and month at abs 8 (line 12 boundary <= 7)', () => {
    expect(relativeBucket(7)).toBe('week');
    expect(relativeBucket(-7)).toBe('week');
    expect(relativeBucket(8)).toBe('month');
  });

  it('returns month at abs 8..30 and year at abs 31 (line 13 boundary <= 30)', () => {
    expect(relativeBucket(30)).toBe('month');
    expect(relativeBucket(-30)).toBe('month');
    expect(relativeBucket(31)).toBe('year');
  });

  it('returns year at abs 31..365 and years at abs 366 (line 14 boundary <= 365)', () => {
    expect(relativeBucket(365)).toBe('year');
    expect(relativeBucket(-365)).toBe('year');
    expect(relativeBucket(366)).toBe('years');
  });

  it('returns years fallback for far past 365 (line 15)', () => {
    expect(relativeBucket(367)).toBe('years');
    expect(relativeBucket(10000)).toBe('years');
    expect(relativeBucket(-10000)).toBe('years');
  });
});
