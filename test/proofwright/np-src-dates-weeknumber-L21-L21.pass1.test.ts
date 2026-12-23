import { describe, expect, it } from 'vitest';
import { isWeekendDay } from '../../src/dates/weekNumber';

/**
 * Target: src/dates/weekNumber.ts line 21
 * Exported symbol: isWeekendDay(dayIndex: number): boolean
 * Line 21 verbatim: `  return dayIndex === 0 || dayIndex === 6;`
 *
 * Line 21 has two equality comparisons (thresholds 0 and 6) joined by `||`.
 * Boundary cases cover K-1, K, K+1 for both thresholds, plus branch cases:
 * left-true/right-false (0), left-false/right-true (6), and both-false (1..5).
 * Because a single number cannot equal 0 and 6 simultaneously, the
 * "both true" combination is structurally impossible; the branch flip
 * `||` -> `&&` is killed by the left-alone (0) and right-alone (6) cases.
 */
describe('isWeekendDay (src/dates/weekNumber.ts line 21)', () => {
  it('returns true at the left equality boundary dayIndex === 0', () => {
    expect(isWeekendDay(0)).toBe(true);
  });

  it('returns false immediately below 0 (boundary 0 - 1 = -1)', () => {
    expect(isWeekendDay(-1)).toBe(false);
  });

  it('returns false immediately above 0 (boundary 0 + 1 = 1)', () => {
    expect(isWeekendDay(1)).toBe(false);
  });

  it('returns true at the right equality boundary dayIndex === 6', () => {
    expect(isWeekendDay(6)).toBe(true);
  });

  it('returns false immediately below 6 (boundary 6 - 1 = 5)', () => {
    expect(isWeekendDay(5)).toBe(false);
  });

  it('returns false immediately above 6 (boundary 6 + 1 = 7)', () => {
    expect(isWeekendDay(7)).toBe(false);
  });

  it('returns false for all weekday indices 1..5', () => {
    expect(isWeekendDay(1)).toBe(false);
    expect(isWeekendDay(2)).toBe(false);
    expect(isWeekendDay(3)).toBe(false);
    expect(isWeekendDay(4)).toBe(false);
    expect(isWeekendDay(5)).toBe(false);
  });

  it('rejects non-integer values just off each equality boundary', () => {
    expect(isWeekendDay(0.5)).toBe(false);
    expect(isWeekendDay(-0.5)).toBe(false);
    expect(isWeekendDay(5.5)).toBe(false);
    expect(isWeekendDay(6.5)).toBe(false);
  });

  it('handles negative zero as equal to 0 (=== comparison)', () => {
    expect(isWeekendDay(-0)).toBe(true);
  });

  it('returns false for large positive and negative out-of-range values', () => {
    expect(isWeekendDay(8)).toBe(false);
    expect(isWeekendDay(-6)).toBe(false);
  });
});
