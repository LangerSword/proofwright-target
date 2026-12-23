import { describe, expect, it } from 'vitest';
import { daysInMonth } from '../../src/dates/leap';

describe('daysInMonth (src/dates/leap.ts lines 6-8)', () => {
  it('accepts month=1 (left boundary, guard not taken) and returns 31', () => {
    expect(daysInMonth(2024, 1)).toBe(31);
    expect(daysInMonth(2023, 1)).toBe(31);
  });

  it('accepts month=12 (right boundary, guard not taken) and returns 31', () => {
    expect(daysInMonth(2024, 12)).toBe(31);
    expect(daysInMonth(2023, 12)).toBe(31);
  });

  it('throws RangeError with exact message when only the left clause is true (month=0)', () => {
    expect(() => daysInMonth(2024, 0)).toThrow(new RangeError('month out of range'));
  });

  it('throws RangeError with exact message when only the right clause is true (month=13)', () => {
    expect(() => daysInMonth(2024, 13)).toThrow(new RangeError('month out of range'));
  });

  it('throws RangeError with exact message well outside the range on each side', () => {
    expect(() => daysInMonth(2024, -5)).toThrow(new RangeError('month out of range'));
    expect(() => daysInMonth(2024, 100)).toThrow(new RangeError('month out of range'));
  });

  it('returns exact month lengths strictly inside the range (both clauses false)', () => {
    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2023, 2)).toBe(28);
    expect(daysInMonth(2024, 4)).toBe(30);
    expect(daysInMonth(2024, 6)).toBe(30);
    expect(daysInMonth(2024, 9)).toBe(30);
    expect(daysInMonth(2024, 11)).toBe(30);
    expect(daysInMonth(2024, 3)).toBe(31);
    expect(daysInMonth(2024, 8)).toBe(31);
  });
});
