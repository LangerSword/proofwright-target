import { describe, expect, it } from 'vitest';
import { dateFromDayOfYear } from '../../src/dates/dayOfYear';

describe('dateFromDayOfYear (src/dates/dayOfYear.ts lines 7-10)', () => {
  it('returns null when day is below 1 (exact boundary 0 and neighbor -1)', () => {
    expect(dateFromDayOfYear(2024, 0)).toBeNull();
    expect(dateFromDayOfYear(2024, -1)).toBeNull();
    expect(dateFromDayOfYear(2024, -100)).toBeNull();
  });

  it('returns null when day is above 366 (exact boundary 367 and neighbor 368)', () => {
    expect(dateFromDayOfYear(2024, 367)).toBeNull();
    expect(dateFromDayOfYear(2024, 368)).toBeNull();
    expect(dateFromDayOfYear(2024, 400)).toBeNull();
  });

  it('accepts the exact lower boundary day=1 and returns Jan 1', () => {
    expect(dateFromDayOfYear(2024, 1)).toEqual(new Date(Date.UTC(2024, 0, 1)));
    expect(dateFromDayOfYear(2024, 1)?.toISOString()).toBe('2024-01-01T00:00:00.000Z');
  });

  it('maps day=2 to Jan 2 and day=32 to Feb 1', () => {
    expect(dateFromDayOfYear(2024, 2)).toEqual(new Date(Date.UTC(2024, 0, 2)));
    expect(dateFromDayOfYear(2024, 32)).toEqual(new Date(Date.UTC(2024, 1, 1)));
  });

  it('accepts the exact upper boundary day=366 in a leap year', () => {
    expect(dateFromDayOfYear(2024, 366)).toEqual(new Date(Date.UTC(2024, 11, 31)));
    expect(dateFromDayOfYear(2024, 366)?.toISOString()).toBe('2024-12-31T00:00:00.000Z');
  });

  it('day=366 in a non-leap year rolls into the next year via setUTCDate', () => {
    expect(dateFromDayOfYear(2025, 366)).toEqual(new Date(Date.UTC(2026, 0, 1)));
    expect(dateFromDayOfYear(2025, 366)?.toISOString()).toBe('2026-01-01T00:00:00.000Z');
  });

  it('isolates both operands of the ||: only day<1 with valid year and only day>366 with valid year', () => {
    // day < 1 true, day > 366 false
    expect(dateFromDayOfYear(2000, 0)).toBeNull();
    // day < 1 false, day > 366 true
    expect(dateFromDayOfYear(2000, 1000)).toBeNull();
    // both false -> returns a Date
    expect(dateFromDayOfYear(2000, 366)?.toISOString()).toBe('2000-12-31T00:00:00.000Z');
  });
});
