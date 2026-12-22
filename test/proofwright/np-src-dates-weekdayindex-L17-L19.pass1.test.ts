import { describe, expect, it } from 'vitest';
import { weekdayDistance } from '../../src/dates/weekdayIndex';

const DAY_MS = 86_400_000;

describe('weekdayDistance (src/dates/weekdayIndex.ts lines 17-19)', () => {
  const base = new Date('2026-01-05T00:00:00Z');
  const at = (offsetMs: number) => new Date(base.getTime() + offsetMs);

  it('returns 0 for identical instants and exact multiples of 7 days', () => {
    expect(weekdayDistance(base, base)).toBe(0);
    expect(weekdayDistance(base, at(7 * DAY_MS))).toBe(0);
    expect(weekdayDistance(base, at(-7 * DAY_MS))).toBe(0);
  });

  it('uses the non-negative mod branch for forward offsets 0..3', () => {
    expect(weekdayDistance(base, at(1 * DAY_MS))).toBe(1);
    expect(weekdayDistance(base, at(2 * DAY_MS))).toBe(2);
    // exact boundary mod === 3 takes the `mod <= 3` true arm
    expect(weekdayDistance(base, at(3 * DAY_MS))).toBe(3);
  });

  it('uses the mod - 7 branch for forward offsets 4..6 (boundary at 4)', () => {
    // one step past the mod <= 3 boundary
    expect(weekdayDistance(base, at(4 * DAY_MS))).toBe(-3);
    expect(weekdayDistance(base, at(5 * DAY_MS))).toBe(-2);
    expect(weekdayDistance(base, at(6 * DAY_MS))).toBe(-1);
  });

  it('normalises negative diff intermediates through ((diff % 7) + 7) % 7', () => {
    // diff = -1 -> (-1 % 7) = -1 -> (-1 + 7) % 7 = 6 -> 6 > 3 -> 6 - 7 = -1
    expect(weekdayDistance(base, at(-1 * DAY_MS))).toBe(-1);
    // diff = -2 -> mod = 5 -> 5 - 7 = -2
    expect(weekdayDistance(base, at(-2 * DAY_MS))).toBe(-2);
    // diff = -3 -> mod = 4 -> 4 - 7 = -3 (one past boundary)
    expect(weekdayDistance(base, at(-3 * DAY_MS))).toBe(-3);
    // diff = -4 -> mod = 3 -> mod <= 3 true arm returns 3
    expect(weekdayDistance(base, at(-4 * DAY_MS))).toBe(3);
    // diff = -5 -> mod = 2 -> 2
    expect(weekdayDistance(base, at(-5 * DAY_MS))).toBe(2);
    // diff = -6 -> mod = 1 -> 1
    expect(weekdayDistance(base, at(-6 * DAY_MS))).toBe(1);
  });

  it('rounds fractional days with Math.round before computing mod', () => {
    // 0.49... rounds to 0
    expect(weekdayDistance(base, at(Math.floor(0.49 * DAY_MS)))).toBe(0);
    // exact 0.5 rounds to 1
    expect(weekdayDistance(base, at(0.5 * DAY_MS))).toBe(1);
    // just above 0.5 rounds to 1
    expect(weekdayDistance(base, at(0.5 * DAY_MS + 1))).toBe(1);
    // 1.5 rounds to 2 (Math.round half up)
    expect(weekdayDistance(base, at(1.5 * DAY_MS))).toBe(2);
    // 2.5 rounds to 3 (boundary)
    expect(weekdayDistance(base, at(2.5 * DAY_MS))).toBe(3);
    // 3.5 rounds to 4 -> mod 4 -> -3 (crosses the mod <= 3 boundary via rounding)
    expect(weekdayDistance(base, at(3.5 * DAY_MS))).toBe(-3);
  });

  it('rounds negative fractional days toward +infinity (Math.round semantics)', () => {
    // -0.49... rounds to -0; mod = ((-0 % 7) + 7) % 7 = 0
    expect(weekdayDistance(base, at(-Math.floor(0.49 * DAY_MS)))).toBe(0);
    // -0.5 rounds to -0 in JS; mod still normalises to 0
    expect(weekdayDistance(base, at(-0.5 * DAY_MS))).toBe(0);
    // -0.5 - 1ms rounds to -1 -> mod 6 -> -1
    expect(weekdayDistance(base, at(-0.5 * DAY_MS - 1))).toBe(-1);
    // -1.5 rounds to -1 (Math.round(-1.5) === -1) -> mod 6 -> -1
    expect(weekdayDistance(base, at(-1.5 * DAY_MS))).toBe(-1);
  });

  it('is antisymmetric only up to the +/-3 wrap (4 days forward === -3, 4 days back === 3)', () => {
    expect(weekdayDistance(base, at(4 * DAY_MS))).toBe(-3);
    expect(weekdayDistance(at(4 * DAY_MS), base)).toBe(3);
  });
});
