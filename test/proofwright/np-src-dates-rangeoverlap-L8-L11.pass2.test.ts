import { describe, expect, it } from 'vitest';
import { overlapDays } from '../../src/dates/rangeOverlap';

const day = (iso: string): Date => new Date(iso);

describe('overlapDays (src/dates/rangeOverlap.ts lines 8-11)', () => {
  it('returns 0 when the two ranges touch at an exactly equal instant (end === start)', () => {
    const instant = day('2024-01-01T00:00:00.000Z');
    const zeroWidth = { start: instant, end: instant };

    expect(overlapDays(zeroWidth, zeroWidth)).toBe(0);
    expect(
      overlapDays(
        { start: day('2023-12-31T00:00:00.000Z'), end: day('2024-01-01T00:00:00.000Z') },
        { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-02T00:00:00.000Z') },
      ),
    ).toBe(0);
    expect(
      overlapDays(
        { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-02T00:00:00.000Z') },
        { start: day('2023-12-31T00:00:00.000Z'), end: day('2024-01-01T00:00:00.000Z') },
      ),
    ).toBe(0);
  });

  it('pins the boundary one millisecond before and after equality', () => {
    const a = { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-10T00:00:00.000Z') };

    // b starts 1 ms before a ends: end - start === 1, rounded to 0 days.
    expect(
      overlapDays(a, {
        start: day('2024-01-09T23:59:59.999Z'),
        end: day('2024-01-12T00:00:00.000Z'),
      }),
    ).toBe(0);

    // b starts 1 ms after a ends: end < start, guard returns 0.
    expect(
      overlapDays(a, {
        start: day('2024-01-10T00:00:00.001Z'),
        end: day('2024-01-12T00:00:00.000Z'),
      }),
    ).toBe(0);

    // Exactly one full day of overlap in each operand order.
    const b = { start: day('2024-01-09T00:00:00.000Z'), end: day('2024-01-12T00:00:00.000Z') };
    expect(overlapDays(a, b)).toBe(1);
    expect(overlapDays(b, a)).toBe(1);
  });

  it('falls through the guard and returns NaN when either range has an invalid Date (both operands NaN)', () => {
    const invalid = new Date('not-a-date');
    const valid = { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-10T00:00:00.000Z') };

    expect(overlapDays({ start: invalid, end: invalid }, valid)).toBeNaN();
    expect(overlapDays(valid, { start: invalid, end: invalid })).toBeNaN();
    expect(overlapDays({ start: invalid, end: invalid }, { start: invalid, end: invalid })).toBeNaN();
  });

  it('takes the end <= start guard at exact equality, returning +0 rather than -0', () => {
    class NegZeroEndDate extends Date {
      override getTime(): number {
        return -0;
      }
    }

    const a = { start: new Date(0), end: new NegZeroEndDate(0) };
    const b = { start: new Date(0), end: new Date(0) };

    // start = Math.max(+0, +0) = +0, end = Math.min(-0, +0) = -0.
    // With <= the guard is taken and returns the literal +0; with < it falls
    // through to Math.round(-0 / 86_400_000), which returns -0.
    expect(overlapDays(a, b)).toBe(0);
    expect(Object.is(overlapDays(a, b), -0)).toBe(false);
  });

  it('computes start as max of starts and end as min of ends', () => {
    const a = { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-10T00:00:00.000Z') };
    const b = { start: day('2024-01-04T00:00:00.000Z'), end: day('2024-01-07T00:00:00.000Z') };

    expect(overlapDays(a, b)).toBe(3);
    expect(overlapDays(b, a)).toBe(3);
  });

  it('returns 0 when ranges do not overlap and when overlap is a single instant inside a range', () => {
    const a = { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-10T00:00:00.000Z') };
    const before = { start: day('2023-12-01T00:00:00.000Z'), end: day('2023-12-15T00:00:00.000Z') };
    const after = { start: day('2024-02-01T00:00:00.000Z'), end: day('2024-02-10T00:00:00.000Z') };
    const point = { start: day('2024-01-05T00:00:00.000Z'), end: day('2024-01-05T00:00:00.000Z') };

    expect(overlapDays(a, before)).toBe(0);
    expect(overlapDays(a, after)).toBe(0);
    expect(overlapDays(a, point)).toBe(0);
  });

  it('rounds fractional day overlap to the nearest whole day', () => {
    const a = { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-03T12:00:00.000Z') };
    const b = { start: day('2024-01-01T00:00:00.000Z'), end: day('2024-01-03T12:00:00.000Z') };

    expect(overlapDays(a, b)).toBe(3);
    expect(overlapDays({ start: a.start, end: day('2024-01-03T11:59:59.999Z') }, b)).toBe(2);
  });
});
