import { describe, expect, it } from 'vitest';
import { isWorkday } from '../../src/dates/weekdayIndex';

describe('isWorkday bounds (lines 12-13)', () => {
  it('rejects Sunday just below lower boundary', () => {
    expect(isWorkday(new Date(Date.UTC(2026, 0, 4)))).toBe(false);
  });

  it('accepts Monday exactly on lower boundary', () => {
    expect(isWorkday(new Date(Date.UTC(2026, 0, 5)))).toBe(true);
  });

  it('accepts Tuesday inside range', () => {
    expect(isWorkday(new Date(Date.UTC(2026, 0, 6)))).toBe(true);
  });

  it('accepts Friday exactly on upper boundary', () => {
    expect(isWorkday(new Date(Date.UTC(2026, 0, 9)))).toBe(true);
  });

  it('rejects Saturday just above upper boundary', () => {
    expect(isWorkday(new Date(Date.UTC(2026, 0, 10)))).toBe(false);
  });
});
