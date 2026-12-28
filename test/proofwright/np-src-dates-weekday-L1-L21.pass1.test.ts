import { describe, expect, it } from 'vitest';
import { isoWeekday, isWeekend, nextBusinessDay, weekdayName } from '../../src/dates/weekday';

describe('weekday helpers (src/dates/weekday.ts lines 1-21)', () => {
  it('isoWeekday maps Sunday to 7 and keeps Monday-Saturday', () => {
    expect(isoWeekday(new Date('2024-01-07T00:00:00Z'))).toBe(7); // Sunday
    expect(isoWeekday(new Date('2024-01-08T00:00:00Z'))).toBe(1); // Monday
    expect(isoWeekday(new Date('2024-01-13T00:00:00Z'))).toBe(6); // Saturday
  });

  it('isWeekend is true only for Saturday and Sunday', () => {
    expect(isWeekend(new Date('2024-01-07T00:00:00Z'))).toBe(true);
    expect(isWeekend(new Date('2024-01-13T00:00:00Z'))).toBe(true);
    expect(isWeekend(new Date('2024-01-08T00:00:00Z'))).toBe(false);
    expect(isWeekend(new Date('2024-01-12T00:00:00Z'))).toBe(false);
  });

  it('nextBusinessDay skips Saturday and Sunday but keeps weekdays', () => {
    const fri = new Date('2024-01-05T12:00:00Z');
    expect(nextBusinessDay(fri).toISOString()).toBe('2024-01-08T12:00:00.000Z'); // to Monday
    const sat = new Date('2024-01-13T12:00:00Z');
    expect(nextBusinessDay(sat).toISOString()).toBe('2024-01-15T12:00:00.000Z'); // to Monday
    const wed = new Date('2024-01-10T12:00:00Z');
    expect(nextBusinessDay(wed).toISOString()).toBe('2024-01-11T12:00:00.000Z');
  });

  it('weekdayName uses UTC names', () => {
    expect(weekdayName(new Date('2024-01-07T00:00:00Z'))).toBe('Sunday');
    expect(weekdayName(new Date('2024-01-08T00:00:00Z'))).toBe('Monday');
    expect(weekdayName(new Date('2024-01-13T00:00:00Z'))).toBe('Saturday');
  });
});
