import { describe, expect, it } from 'vitest';
import { quarterOfMonth } from '../../src/dates/leap';

describe('quarterOfMonth (src/dates/leap.ts lines 16-17)', () => {
  it('throws RangeError with exact message just below the lower bound (month 0 and -1)', () => {
    expect(() => quarterOfMonth(0)).toThrow(new RangeError('month out of range'));
    expect(() => quarterOfMonth(-1)).toThrow(new RangeError('month out of range'));
  });

  it('throws RangeError with exact message for a negative month only when the left side triggers', () => {
    // month < 1 true, month > 12 false: kills `||` -> `&&` on line 16
    expect(() => quarterOfMonth(-100)).toThrow(new RangeError('month out of range'));
  });

  it('accepts month 1 as the exact lower boundary and returns 1', () => {
    // kills `month < 1` -> `month <= 1`
    expect(quarterOfMonth(1)).toBe(1);
  });

  it('throws RangeError with exact message just above the upper bound (month 13 and 14)', () => {
    // month < 1 false, month > 12 true: kills `||` -> `&&` on line 16
    expect(() => quarterOfMonth(13)).toThrow(new RangeError('month out of range'));
    expect(() => quarterOfMonth(14)).toThrow(new RangeError('month out of range'));
  });

  it('accepts month 12 as the exact upper boundary and returns 4', () => {
    // kills `month > 12` -> `month >= 12`
    expect(quarterOfMonth(12)).toBe(4);
  });

  it('rejects fractional months outside [1, 12]', () => {
    expect(() => quarterOfMonth(0.5)).toThrow(new RangeError('month out of range'));
    expect(() => quarterOfMonth(12.5)).toThrow(new RangeError('month out of range'));
  });

  it('maps every month 1-12 to its exact quarter via Math.ceil(month / 3)', () => {
    expect(quarterOfMonth(1)).toBe(1);
    expect(quarterOfMonth(2)).toBe(1);
    expect(quarterOfMonth(3)).toBe(1);
    expect(quarterOfMonth(4)).toBe(2);
    expect(quarterOfMonth(5)).toBe(2);
    expect(quarterOfMonth(6)).toBe(2);
    expect(quarterOfMonth(7)).toBe(3);
    expect(quarterOfMonth(8)).toBe(3);
    expect(quarterOfMonth(9)).toBe(3);
    expect(quarterOfMonth(10)).toBe(4);
    expect(quarterOfMonth(11)).toBe(4);
    expect(quarterOfMonth(12)).toBe(4);
  });

  it('distinguishes Math.ceil from Math.floor/Math.round on non-multiples of 3', () => {
    // month 2: ceil(2/3) = 1, floor = 0, round = 1
    expect(quarterOfMonth(2)).toBe(1);
    // month 4: ceil(4/3) = 2, floor = 1, round = 1
    expect(quarterOfMonth(4)).toBe(2);
    // month 11: ceil(11/3) = 4, floor = 3, round = 4
    expect(quarterOfMonth(11)).toBe(4);
  });
});
