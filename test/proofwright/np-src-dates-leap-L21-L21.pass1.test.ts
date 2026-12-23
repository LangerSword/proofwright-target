import { describe, expect, it } from 'vitest';
import { isLongYear } from '../../src/dates/leap';

describe('isLongYear (src/dates/leap.ts line 21)', () => {
  it('returns true exactly when daysInYear(year) === 366 (leap year)', () => {
    expect(isLongYear(2024)).toBe(true);
    expect(isLongYear(2020)).toBe(true);
  });

  it('returns false one step off the leap-year boundary (non-leap years)', () => {
    expect(isLongYear(2023)).toBe(false);
    expect(isLongYear(2025)).toBe(false);
  });

  it('distinguishes century rules around the === 366 boundary', () => {
    expect(isLongYear(1900)).toBe(false);
    expect(isLongYear(2000)).toBe(true);
    expect(isLongYear(2100)).toBe(false);
    expect(isLongYear(2400)).toBe(true);
  });

  it('treats year 0 and year 4/5 at the 4-year boundary consistently', () => {
    expect(isLongYear(0)).toBe(true);
    expect(isLongYear(4)).toBe(true);
    expect(isLongYear(3)).toBe(false);
    expect(isLongYear(5)).toBe(false);
  });
});
