import { describe, expect, it } from 'vitest';
import { monthName, monthShort } from '../src/dates/monthNames';
import { fiscalQuarter, quarterLabel } from '../src/dates/quarter';
import { isoWeekNumber, weekLabel } from '../src/dates/weekNumber';
import { startOfMonth, endOfMonth, daysUntilMonthEnd } from '../src/dates/monthBounds';
import { rangesOverlap, clampToRange } from '../src/dates/rangeOverlap';
import { addMonths, addMonthsClamped } from '../src/dates/addMonths';
import { dayOfYear, dayOfYearLabel } from '../src/dates/dayOfYear';
import { formatUtcOffset } from '../src/dates/timezoneOffset';
import { clampDate, isWithinRange } from '../src/dates/dateClamp';
import { weekdayIndex, weekdayShort, nextWeekday } from '../src/dates/weekdayIndex';

describe('dates extras', () => {
  it('resolves month names and abbreviations', () => {
    expect(monthName(1)).toBe('January');
    expect(monthName(12)).toBe('December');
    expect(monthShort(3)).toBe('Mar');
    expect(() => monthName(13)).toThrow();
  });

  it('computes fiscal quarters', () => {
    expect(fiscalQuarter(1)).toBe(1);
    expect(fiscalQuarter(4)).toBe(2);
    expect(fiscalQuarter(1, 4)).toBe(4);
    expect(() => fiscalQuarter(13)).toThrow();
    expect(quarterLabel(1)).toBe('Q1');
    expect(quarterLabel(13)).toBe('invalid');
  });

  it('computes ISO week numbers and labels', () => {
    const jan1 = new Date(Date.UTC(2026, 0, 1));
    expect(isoWeekNumber(jan1)).toBe(1);
    expect(weekLabel(jan1)).toBe('2026-W01');
  });

  it('finds month boundaries', () => {
    const mid = new Date(Date.UTC(2026, 2, 15));
    expect(startOfMonth(mid).toISOString().slice(0, 10)).toBe('2026-03-01');
    expect(endOfMonth(mid).toISOString().slice(0, 10)).toBe('2026-03-31');
    expect(daysUntilMonthEnd(mid)).toBe(16);
  });

  it('checks date range overlap and clamping', () => {
    const a = { start: new Date(Date.UTC(2026, 0, 1)), end: new Date(Date.UTC(2026, 0, 10)) };
    const b = { start: new Date(Date.UTC(2026, 0, 5)), end: new Date(Date.UTC(2026, 0, 15)) };
    const c = { start: new Date(Date.UTC(2026, 0, 11)), end: new Date(Date.UTC(2026, 0, 20)) };
    expect(rangesOverlap(a, b)).toBe(true);
    expect(rangesOverlap(a, c)).toBe(false);
    const mid = new Date(Date.UTC(2026, 0, 7));
    expect(clampToRange(mid, a).getTime()).toBe(mid.getTime());
    expect(clampToRange(new Date(Date.UTC(2026, 0, 20)), a).getTime()).toBe(a.end.getTime());
    expect(clampToRange(new Date(Date.UTC(2025, 11, 20)), a).getTime()).toBe(a.start.getTime());
  });

  it('adds calendar months with clamping', () => {
    const jan15 = new Date(Date.UTC(2026, 0, 15));
    expect(addMonths(jan15, 2).toISOString().slice(0, 10)).toBe('2026-03-15');
    const jan31 = new Date(Date.UTC(2026, 0, 31));
    expect(addMonthsClamped(jan31, 1).toISOString().slice(0, 10)).toBe('2026-02-28');
    expect(addMonthsClamped(jan15, 1).toISOString().slice(0, 10)).toBe('2026-02-15');
  });

  it('computes day-of-year indexes', () => {
    expect(dayOfYear(new Date(Date.UTC(2026, 0, 1)))).toBe(1);
    expect(dayOfYear(new Date(Date.UTC(2026, 11, 31)))).toBe(365);
    expect(dayOfYearLabel(new Date(Date.UTC(2026, 0, 1)))).toBe('2026-001');
  });

  it('formats UTC offset strings', () => {
    expect(formatUtcOffset(-330)).toBe('-05:30');
    expect(formatUtcOffset(0)).toBe('+00:00');
    expect(formatUtcOffset(345)).toBe('+05:45');
  });

  it('clamps dates to a bounded range', () => {
    const min = new Date(Date.UTC(2026, 0, 1));
    const max = new Date(Date.UTC(2026, 0, 31));
    const mid = new Date(Date.UTC(2026, 0, 15));
    expect(clampDate(mid, min, max).getTime()).toBe(mid.getTime());
    expect(clampDate(new Date(Date.UTC(2025, 0, 1)), min, max).getTime()).toBe(min.getTime());
    expect(clampDate(new Date(Date.UTC(2027, 0, 1)), min, max).getTime()).toBe(max.getTime());
    expect(isWithinRange(mid, min, max)).toBe(true);
    expect(isWithinRange(max, min, mid)).toBe(false);
  });

  it('indexes UTC weekdays and finds the next one', () => {
    const monday = new Date(Date.UTC(2026, 0, 5));
    const sunday = new Date(Date.UTC(2026, 0, 4));
    expect(weekdayIndex(monday)).toBe(1);
    expect(weekdayShort(monday)).toBe('Mon');
    expect(nextWeekday(sunday, 1).toISOString().slice(0, 10)).toBe('2026-01-05');
    expect(nextWeekday(monday, 1).toISOString().slice(0, 10)).toBe('2026-01-12');
  });
});
