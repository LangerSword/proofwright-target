import { describe, expect, it } from 'vitest';
import { isLeapYear } from '../src/dates/leap';
import { isoWeekday, nextBusinessDay } from '../src/dates/weekday';
import { addDays, businessDaysBetween } from '../src/dates/addDays';
import { sameDayUTC, ageOnDate } from '../src/dates/age';

describe('dates', () => {
  it('detects leap years', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2023)).toBe(false);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
  });

  it('maps UTC days to ISO weekdays', () => {
    expect(isoWeekday(new Date(Date.UTC(2026, 0, 4)))).toBe(7);
    expect(isoWeekday(new Date(Date.UTC(2026, 0, 5)))).toBe(1);
  });

  it('adds days in UTC', () => {
    const result = addDays(new Date(Date.UTC(2026, 0, 1)), 30);
    expect(result.toISOString().slice(0, 10)).toBe('2026-01-31');
  });

  it('compares UTC calendar days', () => {
    expect(sameDayUTC(new Date('2026-03-04T01:00:00Z'), new Date('2026-03-04T23:00:00Z'))).toBe(true);
    expect(sameDayUTC(new Date('2026-03-04T01:00:00Z'), new Date('2026-03-05T01:00:00Z'))).toBe(false);
  });

  it('counts business days between dates', () => {
    const monday = new Date(Date.UTC(2026, 0, 5));
    const nextMonday = new Date(Date.UTC(2026, 0, 12));
    expect(businessDaysBetween(monday, nextMonday)).toBe(5);
    expect(businessDaysBetween(nextMonday, monday)).toBe(0);
  });

  it('finds the next business day', () => {
    const friday = new Date(Date.UTC(2026, 0, 9));
    expect(nextBusinessDay(friday).toISOString().slice(0, 10)).toBe('2026-01-12');
    const monday = new Date(Date.UTC(2026, 0, 5));
    expect(nextBusinessDay(monday).toISOString().slice(0, 10)).toBe('2026-01-06');
  });

  it('computes age on a date', () => {
    const birth = new Date(Date.UTC(1990, 5, 15));
    expect(ageOnDate(birth, new Date(Date.UTC(2026, 5, 14)))).toBe(35);
    expect(ageOnDate(birth, new Date(Date.UTC(2026, 5, 15)))).toBe(36);
    expect(ageOnDate(birth, new Date(Date.UTC(2026, 4, 1)))).toBe(35);
  });
});
