import { describe, expect, it } from 'vitest';
import { monthShort } from '../../src/dates/monthNames';

describe('monthShort bounds guard (line 11)', () => {
  it('returns the exact short names at both in-range boundaries', () => {
    expect(monthShort(1)).toBe('Jan');
    expect(monthShort(12)).toBe('Dec');
  });

  it('returns the exact fallback for the off-by-one neighbors', () => {
    expect(monthShort(0)).toBe('');
    expect(monthShort(13)).toBe('');
  });

  it('pins the OR semantics of the bounds guard', () => {
    expect(monthShort(0)).toBe('');
    expect(monthShort(-1)).toBe('');
    expect(monthShort(13)).toBe('');
    expect(monthShort(14)).toBe('');
  });
});
