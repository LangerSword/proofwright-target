import { describe, expect, it } from 'vitest';
import { isMonthStart } from '../../src/dates/monthBounds';

describe('isMonthStart (src/dates/monthBounds.ts line 15: date.getUTCDate() === 1)', () => {
  it('returns true exactly on UTC day 1', () => {
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 1)))).toBe(true);
    expect(isMonthStart(new Date(Date.UTC(2026, 1, 1)))).toBe(true);
    expect(isMonthStart(new Date(Date.UTC(2024, 1, 1)))).toBe(true);
    expect(isMonthStart(new Date(Date.UTC(2026, 11, 1)))).toBe(true);
  });

  it('returns false on the day just after the boundary (UTC day 2)', () => {
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 2)))).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2026, 1, 2)))).toBe(false);
  });

  it('returns false on the day just before the next boundary (UTC last day of month)', () => {
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 31)))).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2026, 1, 28)))).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2024, 1, 29)))).toBe(false);
  });

  it('uses the UTC calendar day regardless of time of day', () => {
    expect(isMonthStart(new Date('2026-03-01T00:00:00.000Z'))).toBe(true);
    expect(isMonthStart(new Date('2026-03-01T23:59:59.999Z'))).toBe(true);
    expect(isMonthStart(new Date('2026-03-02T00:00:00.000Z'))).toBe(false);
    expect(isMonthStart(new Date('2026-02-28T23:59:59.999Z'))).toBe(false);
  });

  it('compares against the literal 1, not any truthy day number', () => {
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 10)))).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 11)))).toBe(false);
    expect(isMonthStart(new Date(Date.UTC(2026, 0, 21)))).toBe(false);
  });
});
