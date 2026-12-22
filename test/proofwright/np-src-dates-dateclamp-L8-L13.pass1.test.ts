import { describe, expect, it } from 'vitest';
import { minDate } from '../../src/dates/dateClamp';

describe('minDate (src/dates/dateClamp.ts lines 8-13) np-src-dates-dateclamp-L8-L13', () => {
  it('returns null for an empty array (line 8 true branch)', () => {
    expect(minDate([])).toBeNull();
  });

  it('returns the single element for a one-element array (line 8 false, line 9 init, loop-only first iteration)', () => {
    const only = new Date('2026-01-01T00:00:00.000Z');
    const result = minDate([only]);
    expect(result).toBe(only);
    expect(result?.getTime()).toBe(1767225600000);
  });

  it('returns the first Date object reference when all timestamps are equal (strict < is false on equality)', () => {
    const first = new Date('2026-06-15T12:00:00.000Z');
    const second = new Date('2026-06-15T12:00:00.000Z');
    const third = new Date('2026-06-15T12:00:00.000Z');
    expect(first.getTime()).toBe(1781524800000);
    expect(second.getTime()).toBe(1781524800000);
    expect(third.getTime()).toBe(1781524800000);

    const result = minDate([first, second, third]);
    expect(result).toBe(first);
    expect(result?.getTime()).toBe(1781524800000);
  });

  it('pins the B-1/B/B+1 boundary around the current minimum (line 11 strict < comparison)', () => {
    const min = new Date('2026-03-10T08:30:00.000Z');
    const boundaryMs = 1773131400000;
    expect(min.getTime()).toBe(boundaryMs);

    // B - 1 ms: strictly less than current min, must replace it.
    const below = new Date(boundaryMs - 1);
    const fromBelow = minDate([min, below]);
    expect(fromBelow).toBe(below);
    expect(fromBelow?.getTime()).toBe(1773131399999);

    // B: equal to current min, must NOT replace it (strict <, reference stays the first object).
    const equal = new Date(boundaryMs);
    const fromEqual = minDate([min, equal]);
    expect(fromEqual).toBe(min);
    expect(fromEqual?.getTime()).toBe(1773131400000);

    // B + 1 ms: strictly greater than current min, must NOT replace it.
    const above = new Date(boundaryMs + 1);
    const fromAbove = minDate([min, above]);
    expect(fromAbove).toBe(min);
    expect(fromAbove?.getTime()).toBe(1773131400000);
  });

  it('finds a minimum located at the last index', () => {
    const a = new Date('2026-01-01T00:00:00.000Z');
    const b = new Date('2025-12-31T23:59:59.999Z');
    const c = new Date('2025-01-01T00:00:00.000Z');
    expect(a.getTime()).toBe(1767225600000);
    expect(b.getTime()).toBe(1767225599999);
    expect(c.getTime()).toBe(1735689600000);

    const result = minDate([a, b, c]);
    expect(result).toBe(c);
    expect(result?.getTime()).toBe(1735689600000);
  });

  it('keeps the first minimum and ignores later larger and equal values', () => {
    const firstMin = new Date('2020-02-29T00:00:00.000Z');
    const equalMin = new Date('2020-02-29T00:00:00.000Z');
    const larger = new Date('2021-02-28T00:00:00.000Z');
    expect(firstMin.getTime()).toBe(1582934400000);
    expect(equalMin.getTime()).toBe(1582934400000);
    expect(larger.getTime()).toBe(1614470400000);

    const result = minDate([firstMin, equalMin, larger]);
    expect(result).toBe(firstMin);
    expect(result?.getTime()).toBe(1582934400000);
  });

  it('handles epoch zero and negative epoch timestamps deterministically', () => {
    const epoch = new Date(0);
    const beforeEpoch = new Date('1969-12-31T23:59:59.999Z');
    const afterEpoch = new Date('1970-01-01T00:00:00.001Z');
    expect(beforeEpoch.getTime()).toBe(-1);
    expect(afterEpoch.getTime()).toBe(1);

    const result = minDate([epoch, beforeEpoch, afterEpoch]);
    expect(result).toBe(beforeEpoch);
    expect(result?.getTime()).toBe(-1);
  });

  it('does not mutate the input array or its Date values', () => {
    const a = new Date('2026-05-01T00:00:00.000Z');
    const b = new Date('2026-04-01T00:00:00.000Z');
    const input = [a, b];
    const result = minDate(input);
    expect(input).toEqual([a, b]);
    expect(input[0].getTime()).toBe(1777593600000);
    expect(input[1].getTime()).toBe(1775001600000);
    expect(result).toBe(b);
    expect(result?.getTime()).toBe(1775001600000);
  });
});
