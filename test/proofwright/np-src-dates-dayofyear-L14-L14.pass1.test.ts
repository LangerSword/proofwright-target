import { describe, expect, it } from 'vitest';
import { dayOfYear, isLeapDay } from '../../src/dates/dayOfYear';

describe('isLeapDay (src/dates/dayOfYear.ts line 14)', () => {
  it('returns true exactly on February 29 of a leap year', () => {
    expect(isLeapDay(new Date(Date.UTC(2024, 1, 29)))).toBe(true);
    expect(isLeapDay(new Date(Date.UTC(2028, 1, 29)))).toBe(true);
    expect(isLeapDay(new Date('2024-02-29T23:59:59.999Z'))).toBe(true);
  });

  it('returns false one day before leap day (February 29 is the exact day boundary)', () => {
    expect(isLeapDay(new Date(Date.UTC(2024, 1, 28)))).toBe(false);
    expect(isLeapDay(new Date(Date.UTC(2024, 1, 28, 23, 59, 59)))).toBe(false);
  });

  it('returns false one day after leap day (March 1)', () => {
    expect(isLeapDay(new Date(Date.UTC(2024, 2, 1)))).toBe(false);
    expect(isLeapDay(new Date('2024-03-01T00:00:00.000Z'))).toBe(false);
  });

  it('checks month === 1 strictly: January 29 and March 29 are false', () => {
    expect(isLeapDay(new Date(Date.UTC(2024, 0, 29)))).toBe(false);
    expect(isLeapDay(new Date(Date.UTC(2024, 0, 28)))).toBe(false);
    expect(isLeapDay(new Date(Date.UTC(2024, 2, 29)))).toBe(false);
    expect(isLeapDay(new Date(Date.UTC(2024, 2, 28)))).toBe(false);
  });

  it('checks date === 29 strictly within February: Feb 27 and Feb 30 are false', () => {
    expect(isLeapDay(new Date(Date.UTC(2024, 1, 27)))).toBe(false);
    expect(isLeapDay(new Date(Date.UTC(2024, 1, 30)))).toBe(false);
  });

  it('returns false on February 29-shaped dates when the year is non-leap (rolls into March)', () => {
    const rolled = new Date(Date.UTC(2023, 1, 29));
    expect(rolled.getUTCMonth()).toBe(2);
    expect(isLeapDay(rolled)).toBe(false);
  });
});

describe('dayOfYear calendar boundaries', () => {
  it('returns 1 for January 1 of normal and leap years', () => {
    expect(dayOfYear(new Date(Date.UTC(2023, 0, 1)))).toBe(1);
    expect(dayOfYear(new Date(Date.UTC(2024, 0, 1)))).toBe(1);
  });

  it('returns 59, 60, 61 for Feb 28, Feb 29, Mar 1 in leap year 2024', () => {
    expect(dayOfYear(new Date(Date.UTC(2024, 1, 28)))).toBe(59);
    expect(dayOfYear(new Date(Date.UTC(2024, 1, 29)))).toBe(60);
    expect(dayOfYear(new Date(Date.UTC(2024, 2, 1)))).toBe(61);
  });

  it('returns 59, 60 for Feb 28 and Mar 1 in non-leap year 2023', () => {
    expect(dayOfYear(new Date(Date.UTC(2023, 1, 28)))).toBe(59);
    expect(dayOfYear(new Date(Date.UTC(2023, 2, 1)))).toBe(60);
  });

  it('returns 365 for Dec 31 of a non-leap year and 366 for a leap year', () => {
    expect(dayOfYear(new Date(Date.UTC(2023, 11, 31)))).toBe(365);
    expect(dayOfYear(new Date(Date.UTC(2024, 11, 31)))).toBe(366);
  });

  it('floors partial days using UTC day boundaries', () => {
    expect(dayOfYear(new Date('2024-01-01T23:59:59.999Z'))).toBe(1);
    expect(dayOfYear(new Date('2023-02-28T23:59:59.999Z'))).toBe(59);
    expect(dayOfYear(new Date('2024-03-01T00:00:00.000Z'))).toBe(61);
  });
});
