import { describe, expect, it } from 'vitest';
import { quarterStartMonth } from '../../src/dates/quarter';

describe('quarterStartMonth (src/dates/quarter.ts lines 18-19)', () => {
  it('returns 0 when quarter is below the boundary (< 1)', () => {
    expect(quarterStartMonth(0)).toBe(0);
    expect(quarterStartMonth(-1)).toBe(0);
    expect(quarterStartMonth(0, 4)).toBe(0);
    expect(quarterStartMonth(-3, 12)).toBe(0);
  });

  it('returns 0 when quarter is above the boundary (> 4)', () => {
    expect(quarterStartMonth(5)).toBe(0);
    expect(quarterStartMonth(13)).toBe(0);
    expect(quarterStartMonth(5, 4)).toBe(0);
    expect(quarterStartMonth(4.5)).toBe(0);
  });

  it('uses the exact boundaries quarter=1 and quarter=4 as valid', () => {
    expect(quarterStartMonth(1)).toBe(1);
    expect(quarterStartMonth(4)).toBe(10);
    expect(quarterStartMonth(1, 4)).toBe(4);
    expect(quarterStartMonth(4, 4)).toBe(1);
  });

  it('defaults startMonth to 1 and returns 1, 4, 7, 10 for quarters 1..4', () => {
    expect(quarterStartMonth(1)).toBe(1);
    expect(quarterStartMonth(2)).toBe(4);
    expect(quarterStartMonth(3)).toBe(7);
    expect(quarterStartMonth(4)).toBe(10);
  });

  it('computes starts from an explicit startMonth=4', () => {
    expect(quarterStartMonth(1, 4)).toBe(4);
    expect(quarterStartMonth(2, 4)).toBe(7);
    expect(quarterStartMonth(3, 4)).toBe(10);
    expect(quarterStartMonth(4, 4)).toBe(1);
  });

  it('wraps modulo 12 for other explicit startMonths', () => {
    expect(quarterStartMonth(1, 12)).toBe(12);
    expect(quarterStartMonth(2, 12)).toBe(3);
    expect(quarterStartMonth(4, 10)).toBe(7);
    expect(quarterStartMonth(4, 2)).toBe(11);
    expect(quarterStartMonth(3, 6)).toBe(12);
  });
});
