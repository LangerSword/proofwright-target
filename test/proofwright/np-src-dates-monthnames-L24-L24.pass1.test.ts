import { describe, expect, it } from 'vitest';
import { isQuarterStartMonth } from '../../src/dates/monthNames';

describe('isQuarterStartMonth (line 24)', () => {
  it('returns true for the right operand of the first disjunct (month 1)', () => {
    expect(isQuarterStartMonth(1)).toBe(true);
  });

  it('returns true only for month 4 among values around it', () => {
    expect(isQuarterStartMonth(3)).toBe(false);
    expect(isQuarterStartMonth(4)).toBe(true);
    expect(isQuarterStartMonth(5)).toBe(false);
  });

  it('returns true only for month 7 among values around it', () => {
    expect(isQuarterStartMonth(6)).toBe(false);
    expect(isQuarterStartMonth(7)).toBe(true);
    expect(isQuarterStartMonth(8)).toBe(false);
  });

  it('returns true only for month 10 among values around it', () => {
    expect(isQuarterStartMonth(9)).toBe(false);
    expect(isQuarterStartMonth(10)).toBe(true);
    expect(isQuarterStartMonth(11)).toBe(false);
  });

  it('returns false for boundary and out-of-range values', () => {
    expect(isQuarterStartMonth(0)).toBe(false);
    expect(isQuarterStartMonth(2)).toBe(false);
    expect(isQuarterStartMonth(12)).toBe(false);
    expect(isQuarterStartMonth(13)).toBe(false);
    expect(isQuarterStartMonth(-1)).toBe(false);
  });

  it('returns false for non-integer values nearest to quarter starts', () => {
    expect(isQuarterStartMonth(0.999)).toBe(false);
    expect(isQuarterStartMonth(4.5)).toBe(false);
    expect(isQuarterStartMonth(7.01)).toBe(false);
    expect(isQuarterStartMonth(10.0001)).toBe(false);
  });
});
