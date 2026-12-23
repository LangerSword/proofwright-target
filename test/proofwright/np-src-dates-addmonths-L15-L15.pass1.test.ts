import { describe, expect, it } from 'vitest';
import { addMonths, isMonthEndDate } from '../../src/dates/addMonths';

describe('isMonthEndDate (src/dates/addMonths.ts line 15)', () => {
  it('returns true on exact 31-day month ends', () => {
    expect(isMonthEndDate(new Date(Date.UTC(2026, 0, 31)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 2, 31)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 4, 31)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 6, 31)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 8, 30)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 11, 31)))).toBe(true);
  });

  it('treats February 28 as month-end in a non-leap year and 29 as not month-end', () => {
    expect(isMonthEndDate(new Date(Date.UTC(2026, 1, 28)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 1, 29)))).toBe(false);
  });

  it('treats February 29 as month-end in a leap year and 28 as not month-end', () => {
    expect(isMonthEndDate(new Date(Date.UTC(2024, 1, 29)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2024, 1, 28)))).toBe(false);
  });

  it('returns false one day before every month end (boundary -1)', () => {
    expect(isMonthEndDate(new Date(Date.UTC(2026, 0, 30)))).toBe(false);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 3, 29)))).toBe(false);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 11, 30)))).toBe(false);
  });

  it('returns false for early-month and mid-month dates', () => {
    expect(isMonthEndDate(new Date(Date.UTC(2026, 0, 1)))).toBe(false);
    expect(isMonthEndDate(new Date(Date.UTC(2026, 5, 15)))).toBe(false);
  });

  it('uses UTC components regardless of time of day', () => {
    expect(isMonthEndDate(new Date('2026-01-31T23:59:59.999Z'))).toBe(true);
    expect(isMonthEndDate(new Date('2026-01-31T00:00:00.000Z'))).toBe(true);
    expect(isMonthEndDate(new Date('2026-02-01T00:00:00.000Z'))).toBe(false);
  });

  it('handles December rollover into January of the next year in the month-end check', () => {
    expect(isMonthEndDate(new Date(Date.UTC(2025, 11, 31)))).toBe(true);
    expect(isMonthEndDate(new Date(Date.UTC(2025, 11, 30)))).toBe(false);
  });
});

describe('addMonths (src/dates/addMonths.ts lines 1-5, sanity)', () => {
  it('adds months in UTC and rolls over the year', () => {
    expect(addMonths(new Date(Date.UTC(2026, 0, 15)), 1).toISOString()).toBe('2026-02-15T00:00:00.000Z');
    expect(addMonths(new Date(Date.UTC(2026, 11, 31)), 1).toISOString()).toBe('2027-01-31T00:00:00.000Z');
  });
});
