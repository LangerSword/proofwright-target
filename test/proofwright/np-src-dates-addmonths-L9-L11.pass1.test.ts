import { describe, expect, it } from 'vitest';
import { monthsBetween } from '../../src/dates/addMonths';

describe('monthsBetween (src/dates/addMonths.ts lines 9-11)', () => {
  it('returns 0 for the same date (equal day, month and year)', () => {
    const date = new Date(Date.UTC(2026, 2, 15));
    expect(monthsBetween(date, new Date(Date.UTC(2026, 2, 15)))).toBe(0);
  });

  it('returns the calendar month difference when b day is greater than a day', () => {
    expect(monthsBetween(new Date(Date.UTC(2026, 0, 10)), new Date(Date.UTC(2026, 2, 15)))).toBe(2);
  });

  it('subtracts one when b day is less than a day', () => {
    expect(monthsBetween(new Date(Date.UTC(2026, 0, 15)), new Date(Date.UTC(2026, 2, 10)))).toBe(1);
  });

  it('does not subtract when days are equal (strict < boundary)', () => {
    const a = new Date(Date.UTC(2026, 0, 15));
    const b = new Date(Date.UTC(2026, 1, 15));
    expect(monthsBetween(a, b)).toBe(1);
  });

  it('applies the day adjustment across a year boundary', () => {
    expect(monthsBetween(new Date(Date.UTC(2025, 11, 15)), new Date(Date.UTC(2026, 0, 10)))).toBe(0);
    expect(monthsBetween(new Date(Date.UTC(2025, 11, 15)), new Date(Date.UTC(2026, 0, 15)))).toBe(1);
    expect(monthsBetween(new Date(Date.UTC(2025, 11, 10)), new Date(Date.UTC(2026, 0, 20)))).toBe(1);
  });

  it('handles whole-year spans with and without day adjustment', () => {
    expect(monthsBetween(new Date(Date.UTC(2025, 5, 10)), new Date(Date.UTC(2026, 5, 10)))).toBe(12);
    expect(monthsBetween(new Date(Date.UTC(2025, 5, 20)), new Date(Date.UTC(2026, 5, 10)))).toBe(11);
    expect(monthsBetween(new Date(Date.UTC(2025, 5, 10)), new Date(Date.UTC(2026, 5, 20)))).toBe(12);
  });

  it('handles month-end dates where b day is smaller', () => {
    expect(monthsBetween(new Date(Date.UTC(2026, 0, 31)), new Date(Date.UTC(2026, 1, 28)))).toBe(0);
  });

  it('handles reversed order (b earlier than a) for both sides of the comparison', () => {
    expect(monthsBetween(new Date(Date.UTC(2026, 2, 20)), new Date(Date.UTC(2026, 0, 10)))).toBe(-3);
    expect(monthsBetween(new Date(Date.UTC(2026, 2, 10)), new Date(Date.UTC(2026, 0, 20)))).toBe(-2);
    expect(monthsBetween(new Date(Date.UTC(2026, 2, 20)), new Date(Date.UTC(2026, 0, 20)))).toBe(-2);
  });
});
