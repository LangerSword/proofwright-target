import { describe, expect, it } from 'vitest';
import {
  isValidTimeOfDay,
  isTimeOfDayUsable,
  normalizeTimeOfDay,
  timeOfDayKind,
  timeOfDayMinutes,
} from '../../src/validators/timeOfDay';

describe('timeOfDay (src/validators/timeOfDay.ts lines 1-30)', () => {
  it('accepts only zero-padded 00:00-23:59', () => {
    expect(isValidTimeOfDay('00:00')).toBe(true);
    expect(isValidTimeOfDay('23:59')).toBe(true);
    expect(isValidTimeOfDay('23:60')).toBe(false);
    expect(isValidTimeOfDay('24:00')).toBe(false);
    expect(isValidTimeOfDay('7:05')).toBe(false);
    expect(isValidTimeOfDay('07:5')).toBe(false);
    expect(isValidTimeOfDay(' 07:05')).toBe(false);
  });

  it('normalizeTimeOfDay only trims and does not validate', () => {
    expect(normalizeTimeOfDay('  07:05  ')).toBe('07:05');
    expect(normalizeTimeOfDay('7:5')).toBe('7:5');
    expect(normalizeTimeOfDay('nope')).toBe('nope');
  });

  it('classifies am/pm and converts to minutes', () => {
    expect(timeOfDayKind('00:00')).toBe('am');
    expect(timeOfDayKind('11:59')).toBe('am');
    expect(timeOfDayKind('12:00')).toBe('pm');
    expect(timeOfDayKind('23:59')).toBe('pm');
    expect(timeOfDayKind('24:00')).toBe('invalid');
    expect(timeOfDayMinutes('00:00')).toBe('0');
    expect(timeOfDayMinutes('23:59')).toBe('1439');
    expect(timeOfDayMinutes('24:00')).toBeNull();
  });

  it('business hours gate 09:00-16:59', () => {
    expect(isTimeOfDayUsable('09:00', true)).toBe(true);
    expect(isTimeOfDayUsable('16:59', true)).toBe(true);
    expect(isTimeOfDayUsable('08:59', true)).toBe(false);
    expect(isTimeOfDayUsable('17:00', true)).toBe(false);
    expect(isTimeOfDayUsable('08:00')).toBe(true);
  });
});
