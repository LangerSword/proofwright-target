import { describe, expect, it } from 'vitest';
import { overlapDays, type DateRange } from '../../src/dates/rangeOverlap';

const utc = (iso: string) => new Date(iso);
const range = (startIso: string, endIso: string): DateRange => ({
  start: utc(startIso),
  end: utc(endIso),
});

describe('overlapDays (src/dates/rangeOverlap.ts lines 8-11)', () => {
  it('computes overlapping days when a starts first and ends first', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    const b = range('2026-01-05T00:00:00Z', '2026-01-15T00:00:00Z');
    expect(overlapDays(a, b)).toBe(5);
  });

  it('computes overlapping days when b starts first and ends first', () => {
    const a = range('2026-01-05T00:00:00Z', '2026-01-15T00:00:00Z');
    const b = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    expect(overlapDays(a, b)).toBe(5);
  });

  it('computes overlapping days when b is fully contained in a', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-20T00:00:00Z');
    const b = range('2026-01-05T00:00:00Z', '2026-01-15T00:00:00Z');
    expect(overlapDays(a, b)).toBe(10);
  });

  it('computes overlapping days when a is fully contained in b', () => {
    const a = range('2026-01-05T00:00:00Z', '2026-01-15T00:00:00Z');
    const b = range('2026-01-01T00:00:00Z', '2026-01-20T00:00:00Z');
    expect(overlapDays(a, b)).toBe(10);
  });

  it('returns 0 for identical ranges that are instant-empty (end == start)', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z');
    expect(overlapDays(a, a)).toBe(0);
  });

  it('returns the rounded span for identical non-empty ranges', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    expect(overlapDays(a, a)).toBe(9);
  });

  it('returns 0 when a is strictly before b (disjoint)', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    const b = range('2026-01-11T00:00:00Z', '2026-01-20T00:00:00Z');
    expect(overlapDays(a, b)).toBe(0);
  });

  it('returns 0 when a is strictly after b (disjoint)', () => {
    const a = range('2026-01-11T00:00:00Z', '2026-01-20T00:00:00Z');
    const b = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    expect(overlapDays(a, b)).toBe(0);
  });

  it('returns 0 when ranges only touch at a single boundary instant (end == start)', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    const b = range('2026-01-10T00:00:00Z', '2026-01-20T00:00:00Z');
    expect(overlapDays(a, b)).toBe(0);
    expect(overlapDays(b, a)).toBe(0);
  });

  it('returns 0 when one range ends one millisecond before the other starts', () => {
    const a = range('2026-01-01T00:00:00Z', '2026-01-10T00:00:00Z');
    const b: DateRange = {
      start: new Date(Date.UTC(2026, 0, 10, 0, 0, 0, 1)),
      end: new Date(Date.UTC(2026, 0, 15)),
    };
    expect(overlapDays(a, b)).toBe(0);
  });

  it('rounds the overlap to the nearest whole day (Math.round behavior)', () => {
    // Wide outer range so a (non-empty) controls the overlap length.
    const outer = range('2026-01-01T00:00:00Z', '2026-02-01T00:00:00Z');
    // 11 hours -> 0.4583 days -> rounds to 0
    const lessThanHalfDay = range('2026-01-01T00:00:00Z', '2026-01-01T11:59:59Z');
    expect(overlapDays(lessThanHalfDay, outer)).toBe(0);
    // 12 hours -> 0.5 days -> rounds to 1
    const halfDay = range('2026-01-01T00:00:00Z', '2026-01-01T12:00:00Z');
    expect(overlapDays(halfDay, outer)).toBe(1);
    // 1.5 days -> rounds to 2
    const oneAndHalf = range('2026-01-01T00:00:00Z', '2026-01-02T12:00:00Z');
    expect(overlapDays(oneAndHalf, outer)).toBe(2);
    // 2.49 days -> rounds to 2
    const justUnderTwoAndHalf = range('2026-01-01T00:00:00Z', '2026-01-03T11:45:36Z');
    expect(overlapDays(justUnderTwoAndHalf, outer)).toBe(2);
    // 9.5 days -> rounds to 10
    const nineAndHalf = range('2026-01-01T00:00:00Z', '2026-01-10T12:00:00Z');
    expect(overlapDays(nineAndHalf, outer)).toBe(10);
  });
});
