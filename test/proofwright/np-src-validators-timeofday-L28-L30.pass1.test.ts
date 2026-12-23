import { describe, expect, it } from 'vitest';
import { isTimeOfDayUsable } from '../../src/validators/timeOfDay';

describe('isTimeOfDayUsable (src/validators/timeOfDay.ts lines 28-30)', () => {
  it('rejects hour 8 (only hour < 9 is true) during business hours', () => {
    expect(isTimeOfDayUsable('08:00', true)).toBe(false);
    expect(isTimeOfDayUsable('08:59', true)).toBe(false);
    expect(isTimeOfDayUsable('08:30', true)).toBe(false);
  });

  it('accepts hour 9 at the lower boundary during business hours', () => {
    expect(isTimeOfDayUsable('09:00', true)).toBe(true);
    expect(isTimeOfDayUsable('09:01', true)).toBe(true);
  });

  it('accepts hour 16 just below the upper boundary during business hours', () => {
    expect(isTimeOfDayUsable('16:00', true)).toBe(true);
    expect(isTimeOfDayUsable('16:59', true)).toBe(true);
  });

  it('rejects hour 17 (only hour >= 17 is true) during business hours', () => {
    expect(isTimeOfDayUsable('17:00', true)).toBe(false);
    expect(isTimeOfDayUsable('17:01', true)).toBe(false);
    expect(isTimeOfDayUsable('23:59', true)).toBe(false);
  });

  it('rejects lower range end during business hours', () => {
    expect(isTimeOfDayUsable('00:00', true)).toBe(false);
    expect(isTimeOfDayUsable('00:01', true)).toBe(false);
  });

  it('accepts business-hour values when businessHoursOnly is false', () => {
    expect(isTimeOfDayUsable('09:00', false)).toBe(true);
    expect(isTimeOfDayUsable('12:00', false)).toBe(true);
    expect(isTimeOfDayUsable('16:59', false)).toBe(true);
  });

  it('accepts out-of-business-hours values when businessHoursOnly is false', () => {
    expect(isTimeOfDayUsable('00:00', false)).toBe(true);
    expect(isTimeOfDayUsable('08:59', false)).toBe(true);
    expect(isTimeOfDayUsable('17:00', false)).toBe(true);
    expect(isTimeOfDayUsable('23:59', false)).toBe(true);
  });

  it('defaults businessHoursOnly to false', () => {
    expect(isTimeOfDayUsable('00:00')).toBe(true);
    expect(isTimeOfDayUsable('08:59')).toBe(true);
    expect(isTimeOfDayUsable('09:00')).toBe(true);
    expect(isTimeOfDayUsable('16:59')).toBe(true);
    expect(isTimeOfDayUsable('17:00')).toBe(true);
    expect(isTimeOfDayUsable('23:59')).toBe(true);
  });

  it('returns false for invalid values when businessHoursOnly is false', () => {
    expect(isTimeOfDayUsable('', false)).toBe(false);
    expect(isTimeOfDayUsable('24:00', false)).toBe(false);
    expect(isTimeOfDayUsable('9:00', false)).toBe(false);
    expect(isTimeOfDayUsable('12:60', false)).toBe(false);
    expect(isTimeOfDayUsable('12:00:00', false)).toBe(false);
  });

  it('returns false at the regex check for invalid values whose hour passes the business-hours guard', () => {
    expect(isTimeOfDayUsable('12:60', true)).toBe(false);
    expect(isTimeOfDayUsable('12:6', true)).toBe(false);
    expect(isTimeOfDayUsable('12:00:00', true)).toBe(false);
  });

  it('returns false when hour parsing fails but businessHoursOnly is true', () => {
    expect(isTimeOfDayUsable('', true)).toBe(false);
    expect(isTimeOfDayUsable('9:00', true)).toBe(false);
  });
});
