import { describe, expect, it } from 'vitest';
import { isBirthday } from '../../src/dates/age';

describe('isBirthday (src/dates/age.ts line 19)', () => {
  it('returns true when both month and day match (exact threshold)', () => {
    const on = new Date(Date.UTC(2025, 5, 15));
    expect(isBirthday(new Date(Date.UTC(1990, 5, 15)), on)).toBe(true);
    expect(isBirthday(on, on)).toBe(true);
  });

  it('returns false when month matches but day is one step below/above (first disjunct alone true)', () => {
    const birth = new Date(Date.UTC(1990, 5, 15));
    expect(isBirthday(birth, new Date(Date.UTC(2025, 5, 14)))).toBe(false);
    expect(isBirthday(birth, new Date(Date.UTC(2025, 5, 16)))).toBe(false);
  });

  it('returns false when day matches but month is one step below/above (second disjunct alone true)', () => {
    const birth = new Date(Date.UTC(1990, 5, 15));
    expect(isBirthday(birth, new Date(Date.UTC(2025, 4, 15)))).toBe(false);
    expect(isBirthday(birth, new Date(Date.UTC(2025, 6, 15)))).toBe(false);
  });

  it('returns false when neither month nor day matches', () => {
    const birth = new Date(Date.UTC(1990, 5, 15));
    expect(isBirthday(birth, new Date(Date.UTC(2025, 6, 16)))).toBe(false);
  });

  it('ignores the year and time-of-day, comparing only UTC month and day', () => {
    const birth = new Date(Date.UTC(2000, 0, 1, 23, 59, 59));
    expect(isBirthday(birth, new Date(Date.UTC(2025, 0, 1, 0, 0, 0)))).toBe(true);
    expect(isBirthday(birth, new Date(Date.UTC(2000, 0, 1)))).toBe(true);
  });

  it('handles month-boundary dates deterministically in UTC', () => {
    expect(isBirthday(new Date(Date.UTC(1990, 0, 31)), new Date(Date.UTC(2025, 1, 1)))).toBe(false);
    expect(isBirthday(new Date(Date.UTC(1990, 1, 1)), new Date(Date.UTC(2025, 0, 31)))).toBe(false);
    expect(isBirthday(new Date(Date.UTC(1990, 11, 31)), new Date(Date.UTC(2025, 11, 31)))).toBe(true);
  });
});
