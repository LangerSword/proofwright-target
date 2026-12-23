import { describe, expect, it } from 'vitest';
import { maxDate } from '../../src/dates/dateClamp';

describe('maxDate (src/dates/dateClamp.ts lines 17-22)', () => {
  it('returns null for an empty array', () => {
    expect(maxDate([])).toBeNull();
  });

  it('returns the single element for a one-element array', () => {
    const only = new Date('2024-01-01T00:00:00.000Z');
    expect(maxDate([only])).toBe(only);
  });

  it('returns the maximum date when a later date is greater than the current max (above boundary)', () => {
    const early = new Date('2024-01-01T00:00:00.000Z');
    const late = new Date('2024-01-02T00:00:00.000Z');
    expect(maxDate([early, late])).toBe(late);
    expect(maxDate([late, early])).toBe(late);
  });

  it('keeps the current max when a later date is strictly less (below boundary)', () => {
    const late = new Date('2024-01-02T00:00:00.000Z');
    const early = new Date('2024-01-01T00:00:00.000Z');
    const mid = new Date('2024-01-01T12:00:00.000Z');
    expect(maxDate([late, early])).toBe(late);
    expect(maxDate([late, mid])).toBe(late);
  });

  it('keeps the earlier element when a later date is exactly equal (equal boundary, not >)', () => {
    const first = new Date('2024-01-01T00:00:00.000Z');
    const second = new Date('2024-01-01T00:00:00.000Z');
    expect(maxDate([first, second])).toBe(first);
    expect(second.getTime()).toBe(first.getTime());
  });

  it('returns the largest across many dates regardless of order', () => {
    const d1 = new Date('2024-03-01T00:00:00.000Z');
    const d2 = new Date('2024-05-15T00:00:00.000Z');
    const d3 = new Date('2024-02-10T00:00:00.000Z');
    const d4 = new Date('2024-05-14T23:59:59.999Z');
    expect(maxDate([d1, d2, d3, d4])).toBe(d2);
    expect(maxDate([d3, d4, d1, d2])).toBe(d2);
  });
});
