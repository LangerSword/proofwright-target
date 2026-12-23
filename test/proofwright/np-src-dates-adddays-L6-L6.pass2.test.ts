import { describe, expect, it } from 'vitest';
import { isBefore } from '../../src/dates/addDays';

describe('np-src-dates-adddays-L6-L6 isBefore boundary', () => {
  it('returns false when both operands are exactly equal', () => {
    const a = new Date(Date.UTC(2026, 0, 1, 12, 0, 0));
    const b = new Date(Date.UTC(2026, 0, 1, 12, 0, 0));
    expect(a.getTime()).toBe(b.getTime());
    expect(isBefore(a, b)).toBe(false);
  });

  it('returns true when the first operand is strictly earlier', () => {
    const a = new Date(Date.UTC(2026, 0, 1, 11, 59, 59));
    const b = new Date(Date.UTC(2026, 0, 1, 12, 0, 0));
    expect(isBefore(a, b)).toBe(true);
  });

  it('returns false when the first operand is later', () => {
    const a = new Date(Date.UTC(2026, 0, 1, 12, 0, 0));
    const b = new Date(Date.UTC(2026, 0, 1, 11, 59, 59));
    expect(isBefore(a, b)).toBe(false);
  });
});
