import { describe, expect, it } from 'vitest';
import { seasonOfMonth } from '../../src/dates/monthNames';

describe('seasonOfMonth (src/dates/monthNames.ts lines 16-20)', () => {
  it('returns "unknown" for month below 1 (left operand of ||)', () => {
    expect(seasonOfMonth(0)).toBe('unknown');
    expect(seasonOfMonth(-1)).toBe('unknown');
  });

  it('returns "unknown" for month above 12 (right operand of ||)', () => {
    expect(seasonOfMonth(13)).toBe('unknown');
    expect(seasonOfMonth(100)).toBe('unknown');
    expect(seasonOfMonth(Infinity)).toBe('unknown');
  });

  it('accepts boundaries 1 and 12', () => {
    expect(seasonOfMonth(1)).toBe('winter');
    expect(seasonOfMonth(12)).toBe('winter');
  });

  it('returns "winter" for month === 12 (left operand of ||)', () => {
    expect(seasonOfMonth(12)).toBe('winter');
  });

  it('returns "winter" for month <= 2 (right operand of ||, including month 2 boundary)', () => {
    expect(seasonOfMonth(1)).toBe('winter');
    expect(seasonOfMonth(2)).toBe('winter');
  });

  it('returns "spring" for months 3 through 5 (boundaries 3 and 5)', () => {
    expect(seasonOfMonth(3)).toBe('spring');
    expect(seasonOfMonth(4)).toBe('spring');
    expect(seasonOfMonth(5)).toBe('spring');
  });

  it('returns "summer" for months 6 through 8 (boundaries 6 and 8)', () => {
    expect(seasonOfMonth(6)).toBe('summer');
    expect(seasonOfMonth(7)).toBe('summer');
    expect(seasonOfMonth(8)).toBe('summer');
  });

  it('returns "autumn" for months 9 through 11 (boundaries 9 and 11)', () => {
    expect(seasonOfMonth(9)).toBe('autumn');
    expect(seasonOfMonth(10)).toBe('autumn');
    expect(seasonOfMonth(11)).toBe('autumn');
  });

  it('maps all valid months 1..12 to the exact seasons in order', () => {
    const expected = [
      'winter',
      'winter',
      'spring',
      'spring',
      'spring',
      'summer',
      'summer',
      'summer',
      'autumn',
      'autumn',
      'autumn',
      'winter',
    ];
    const actual = Array.from({ length: 12 }, (_, i) => seasonOfMonth(i + 1));
    expect(actual).toEqual(expected);
  });
});
