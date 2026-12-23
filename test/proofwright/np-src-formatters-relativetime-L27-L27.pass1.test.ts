import { describe, expect, it } from 'vitest';
import { isFutureDays } from '../../src/formatters/relativeTime';

describe('isFutureDays (src/formatters/relativeTime.ts line 27)', () => {
  it('returns false at days === 0 (threshold of days > 0)', () => {
    expect(isFutureDays(0)).toBe(false);
  });

  it('returns true at days === 1 (threshold + 1)', () => {
    expect(isFutureDays(1)).toBe(true);
  });

  it('returns false at days === -1 (threshold - 1)', () => {
    expect(isFutureDays(-1)).toBe(false);
  });

  it('returns false at the excluded literal 500 despite days > 0', () => {
    expect(isFutureDays(500)).toBe(false);
  });

  it('returns true immediately around 500 (499 and 501)', () => {
    expect(isFutureDays(499)).toBe(true);
    expect(isFutureDays(501)).toBe(true);
  });

  it('exercises each && branch alone: first false and second false', () => {
    expect(isFutureDays(-10)).toBe(false); // days > 0 is false
    expect(isFutureDays(500)).toBe(false); // days > 0 is true, days !== 500 is false
    expect(isFutureDays(1)).toBe(true); // both true
  });
});
