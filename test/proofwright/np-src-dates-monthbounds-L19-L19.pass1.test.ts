import { describe, expect, it } from 'vitest';
import {
  daysUntilMonthEnd,
  endOfMonth,
  isMonthEnd,
  isMonthStart,
  startOfMonth,
} from '../../src/dates/monthBounds';

describe('monthBounds (src/dates/monthBounds.ts line 19)', () => {
  it('returns true for the day before the month end (threshold - 1) only when that day is the month end', () => {
    // 2026-01-30 is one day before month end and is not the month end.
    expect(isMonthEnd(new Date(Date.UTC(2026, 0, 30)))).toBe(false);
    // 2026-02-27 is one day before February end in a non-leap year.
    expect(isMonthEnd(new Date(Date.UTC(2026, 1, 27)))).toBe(false);
    // 2024-02-28 is one day before February end in a leap year.
    expect(isMonthEnd(new Date(Date.UTC(2024, 1, 28)))).toBe(false);
  });

  it('returns true exactly at the month end (threshold)', () => {
    expect(isMonthEnd(new Date(Date.UTC(2026, 0, 31)))).toBe(true);
    expect(isMonthEnd(new Date(Date.UTC(2026, 1, 28)))).toBe(true);
    expect(isMonthEnd(new Date(Date.UTC(2024, 1, 29)))).toBe(true);
    expect(isMonthEnd(new Date(Date.UTC(2026, 3, 30)))).toBe(true);
  });

  it('returns false beyond the month end across short and long months', () => {
    // First of the following month (past February end).
    expect(isMonthEnd(new Date(Date.UTC(2026, 2, 1)))).toBe(false);
    expect(isMonthEnd(new Date(Date.UTC(2026, 4, 1)))).toBe(false);
    // Early day in a 31-day month.
    expect(isMonthEnd(new Date(Date.UTC(2026, 2, 2)))).toBe(false);
  });

  it('returns false for the first day of the month and true for the 31st in a 31-day month', () => {
    expect(isMonthEnd(new Date(Date.UTC(2026, 0, 1)))).toBe(false);
    expect(isMonthEnd(new Date(Date.UTC(2026, 0, 31)))).toBe(true);
    expect(isMonthEnd(new Date(Date.UTC(2026, 11, 31)))).toBe(true);
    expect(isMonthEnd(new Date(Date.UTC(2026, 11, 30)))).toBe(false);
  });

  it('works across UTC month boundaries, including year change', () => {
    expect(isMonthEnd(new Date(Date.UTC(2025, 11, 31)))).toBe(true);
    expect(isMonthEnd(new Date(Date.UTC(2026, 0, 1)))).toBe(false);
  });

  it('keeps startOfMonth, endOfMonth and daysUntilMonthEnd correct on the boundary dates', () => {
    const jan31 = new Date(Date.UTC(2026, 0, 31));
    expect(startOfMonth(jan31).toISOString()).toBe('2026-01-01T00:00:00.000Z');
    expect(endOfMonth(jan31).toISOString()).toBe('2026-01-31T00:00:00.000Z');
    expect(daysUntilMonthEnd(jan31)).toBe(0);
    expect(isMonthStart(jan31)).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 1)))).toBe(true);
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 2)))).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 31)))).toBe(false);

    const feb28 = new Date(Date.UTC(2026, 1, 28));
    expect(startOfMonth(feb28).toISOString()).toBe('2026-02-01T00:00:00.000Z');
    expect(endOfMonth(feb28).toISOString()).toBe('2026-02-28T00:00:00.000Z');
    expect(daysUntilMonthEnd(feb28)).toBe(0);

    const feb27 = new Date(Date.UTC(2026, 1, 27));
    expect(daysUntilMonthEnd(feb27)).toBe(1);
    expect(isMonthEnd(feb27)).toBe(false);
  });
});
