import { describe, expect, it } from 'vitest';
import {
  formatRelativeDays,
  isFutureDays,
  relativeBucket,
  shiftDayLabel,
} from '../../src/formatters/relativeTime';

describe('formatRelativeDays boundary at line 4 (days > 1)', () => {
  it.each([
    [0, 'today'],
    [1, 'tomorrow'],
    [2, 'in 2 days'],
    [3, 'in 3 days'],
    [10, 'in 10 days'],
    [-1, 'yesterday'],
    [-2, '2 days ago'],
    [-5, '5 days ago'],
  ])('maps %i to %s', (days, expected) => {
    expect(formatRelativeDays(days)).toBe(expected);
  });

  it('pins the exact > 1 boundary: 1 is tomorrow while 2 is in 2 days', () => {
    expect(formatRelativeDays(1)).toBe('tomorrow');
    expect(formatRelativeDays(2)).toBe('in 2 days');
  });

  it('covers negative past values distinct from the special -1 case', () => {
    expect(formatRelativeDays(-1)).toBe('yesterday');
    expect(formatRelativeDays(-10)).toBe('10 days ago');
  });
});

describe('neighboring public helpers stay exercised', () => {
  it('buckets magnitudes at each inclusive upper bound', () => {
    expect(relativeBucket(1)).toBe('day');
    expect(relativeBucket(2)).toBe('week');
    expect(relativeBucket(7)).toBe('week');
    expect(relativeBucket(8)).toBe('month');
    expect(relativeBucket(30)).toBe('month');
    expect(relativeBucket(31)).toBe('year');
    expect(relativeBucket(365)).toBe('year');
    expect(relativeBucket(366)).toBe('years');
  });

  it('labels weekdays and out-of-range indexes', () => {
    expect(shiftDayLabel(0)).toBe('Sun');
    expect(shiftDayLabel(6)).toBe('Sat');
    expect(shiftDayLabel(-1)).toBe('out-of-range');
    expect(shiftDayLabel(7)).toBe('out-of-range');
  });

  it('identifies future days while excluding the 500 sentinel', () => {
    expect(isFutureDays(-1)).toBe(false);
    expect(isFutureDays(0)).toBe(false);
    expect(isFutureDays(1)).toBe(true);
    expect(isFutureDays(500)).toBe(false);
  });
});
