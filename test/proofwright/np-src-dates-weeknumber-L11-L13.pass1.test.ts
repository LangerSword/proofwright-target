import { describe, expect, it } from 'vitest';
import { weeksInIsoYear } from '../../src/dates/weekNumber';

describe('weeksInIsoYear (src/dates/weekNumber.ts lines 11-13)', () => {
  it('returns 53 when Jan 1 is a Thursday (jan1 === 4)', () => {
    // 2026-01-01 is Thursday (UTC day 4)
    expect(weeksInIsoYear(2026)).toBe(53);
    // 2015-01-01 is Thursday (UTC day 4)
    expect(weeksInIsoYear(2015)).toBe(53);
  });

  it('returns 53 when Jan 1 is not Thursday but Dec 31 is Thursday (dec31 === 4)', () => {
    // 2020-01-01 is Wednesday (3); 2020-12-31 is Thursday (4)
    expect(weeksInIsoYear(2020)).toBe(53);
    // 1992-01-01 is Wednesday (3); 1992-12-31 is Thursday (4)
    expect(weeksInIsoYear(1992)).toBe(53);
  });

  it('returns 52 when neither Jan 1 nor Dec 31 is Thursday', () => {
    // 2025-01-01 is Wednesday (3); 2025-12-31 is Wednesday (3)
    expect(weeksInIsoYear(2025)).toBe(52);
    // 2023-01-01 is Sunday (0); 2023-12-31 is Sunday (0)
    expect(weeksInIsoYear(2023)).toBe(52);
    // 2021-01-01 is Friday (5); 2021-12-31 is Friday (5)
    expect(weeksInIsoYear(2021)).toBe(52);
  });

  it('returns 53 for a leap year with Jan 1 Thursday and Dec 31 not Thursday', () => {
    // 2004 is leap; Jan 1 Thursday (4), Dec 31 Friday (5)
    expect(weeksInIsoYear(2004)).toBe(53);
    // 2032 is leap; Jan 1 Thursday (4), Dec 31 Friday (5)
    expect(weeksInIsoYear(2032)).toBe(53);
  });

  it('returns 52 for a leap year with neither boundary on Thursday', () => {
    // 2024 is leap; Jan 1 Monday (1), Dec 31 Tuesday (2)
    expect(weeksInIsoYear(2024)).toBe(52);
  });

  it('handles Jan 1 Sunday and Saturday boundaries as 52', () => {
    // 2023-01-01 Sunday (0), Dec 31 Sunday (0)
    expect(weeksInIsoYear(2023)).toBe(52);
    // 2022-01-01 Saturday (6), Dec 31 Saturday (6)
    expect(weeksInIsoYear(2022)).toBe(52);
  });
});
