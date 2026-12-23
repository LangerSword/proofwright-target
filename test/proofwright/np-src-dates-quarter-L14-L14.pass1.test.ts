import { describe, expect, it } from 'vitest';
import { isQuarterEndMonth } from '../../src/dates/quarter';

describe('isQuarterEndMonth (src/dates/quarter.ts line 14)', () => {
  it('returns true exactly on quarter-end months 3, 6, 9, 12', () => {
    expect(isQuarterEndMonth(3)).toBe(true);
    expect(isQuarterEndMonth(6)).toBe(true);
    expect(isQuarterEndMonth(9)).toBe(true);
    expect(isQuarterEndMonth(12)).toBe(true);
  });

  it('returns false one step either side of month 3', () => {
    expect(isQuarterEndMonth(2)).toBe(false);
    expect(isQuarterEndMonth(4)).toBe(false);
  });

  it('returns false one step either side of month 6', () => {
    expect(isQuarterEndMonth(5)).toBe(false);
    expect(isQuarterEndMonth(7)).toBe(false);
  });

  it('returns false one step either side of month 9', () => {
    expect(isQuarterEndMonth(8)).toBe(false);
    expect(isQuarterEndMonth(10)).toBe(false);
  });

  it('returns false one step either side of month 12', () => {
    expect(isQuarterEndMonth(11)).toBe(false);
    expect(isQuarterEndMonth(13)).toBe(false);
  });

  it('returns false on every non-quarter-end month in 1..12', () => {
    expect(isQuarterEndMonth(1)).toBe(false);
    expect(isQuarterEndMonth(2)).toBe(false);
    expect(isQuarterEndMonth(4)).toBe(false);
    expect(isQuarterEndMonth(5)).toBe(false);
    expect(isQuarterEndMonth(7)).toBe(false);
    expect(isQuarterEndMonth(8)).toBe(false);
    expect(isQuarterEndMonth(10)).toBe(false);
    expect(isQuarterEndMonth(11)).toBe(false);
  });

  it('returns false outside the 1..12 range', () => {
    expect(isQuarterEndMonth(0)).toBe(false);
    expect(isQuarterEndMonth(-3)).toBe(false);
  });
});
