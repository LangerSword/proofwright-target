import { describe, expect, it } from 'vitest';
import { addDays } from '../../src/dates/addDays';

describe('addDays (src/dates/addDays.ts line 6)', () => {
  it('returns the same instant for a 0-day offset', () => {
    const base = new Date(Date.UTC(2024, 0, 31, 12, 34, 56, 789));
    expect(addDays(base, 0).toISOString()).toBe('2024-01-31T12:34:56.789Z');
  });

  it('adds exactly one UTC day (86_400_000 ms) for +1', () => {
    const base = new Date(Date.UTC(2024, 0, 15, 0, 0, 0, 0));
    expect(addDays(base, 1).toISOString()).toBe('2024-01-16T00:00:00.000Z');
  });

  it('subtracts exactly one UTC day for -1', () => {
    const base = new Date(Date.UTC(2024, 0, 15, 0, 0, 0, 0));
    expect(addDays(base, -1).toISOString()).toBe('2024-01-14T00:00:00.000Z');
  });

  it('preserves sub-day time-of-day when adding days', () => {
    const base = new Date(Date.UTC(2024, 1, 28, 23, 59, 59, 990));
    expect(addDays(base, 1).toISOString()).toBe('2024-02-29T23:59:59.990Z');
  });

  it('rolls over a month-end including leap day', () => {
    const jan31 = new Date(Date.UTC(2024, 0, 31));
    expect(addDays(jan31, 1).toISOString()).toBe('2024-02-01T00:00:00.000Z');
    const feb28 = new Date(Date.UTC(2024, 1, 28));
    expect(addDays(feb28, 1).toISOString()).toBe('2024-02-29T00:00:00.000Z');
    const feb29 = new Date(Date.UTC(2024, 1, 29));
    expect(addDays(feb29, 1).toISOString()).toBe('2024-03-01T00:00:00.000Z');
  });

  it('rolls over year-end forwards and backwards', () => {
    const dec31 = new Date(Date.UTC(2023, 11, 31));
    expect(addDays(dec31, 1).toISOString()).toBe('2024-01-01T00:00:00.000Z');
    const jan1 = new Date(Date.UTC(2024, 0, 1));
    expect(addDays(jan1, -1).toISOString()).toBe('2023-12-31T00:00:00.000Z');
  });

  it('handles multi-day offsets across a non-leap February', () => {
    const feb28 = new Date(Date.UTC(2023, 1, 28));
    expect(addDays(feb28, 2).toISOString()).toBe('2023-03-02T00:00:00.000Z');
    expect(addDays(feb28, -28).toISOString()).toBe('2023-01-31T00:00:00.000Z');
  });

  it('matches the exact 86_400_000 ms-per-day arithmetic on the returned Date', () => {
    const base = new Date(Date.UTC(2024, 0, 1));
    expect(addDays(base, 30).getTime()).toBe(Date.UTC(2024, 0, 31));
    expect(addDays(base, 365).getTime()).toBe(Date.UTC(2024, 11, 31));
    expect(addDays(base, 1).getTime() - base.getTime()).toBe(86_400_000);
  });
});
