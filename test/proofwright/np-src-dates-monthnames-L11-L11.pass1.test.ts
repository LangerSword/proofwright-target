import { describe, expect, it } from 'vitest';
import { monthName } from '../../src/dates/monthNames';

describe('monthName guard (src/dates/monthNames.ts line 11)', () => {
  it('throws for month 0 (below lower boundary)', () => {
    expect(() => monthName(0)).toThrow(new RangeError('month out of range'));
  });

  it('returns January for month 1 (on lower boundary)', () => {
    expect(monthName(1)).toBe('January');
  });

  it('returns December for month 12 (on upper boundary)', () => {
    expect(monthName(12)).toBe('December');
  });

  it('throws for month 13 (above upper boundary)', () => {
    expect(() => monthName(13)).toThrow(new RangeError('month out of range'));
  });

  it('throws for negative month -1 (month < 1 clause alone)', () => {
    expect(() => monthName(-1)).toThrow(new RangeError('month out of range'));
  });

  it('throws for non-integer 1.5 (Number.isInteger clause alone)', () => {
    expect(() => monthName(1.5)).toThrow(new RangeError('month out of range'));
  });

  it('throws for non-integer values NaN and Infinity (Number.isInteger clause alone)', () => {
    expect(() => monthName(Number.NaN)).toThrow(new RangeError('month out of range'));
    expect(() => monthName(Number.POSITIVE_INFINITY)).toThrow(new RangeError('month out of range'));
  });

  it('returns exact names for interior months (indexed lookup)', () => {
    expect(monthName(2)).toBe('February');
    expect(monthName(6)).toBe('June');
    expect(monthName(11)).toBe('November');
  });
});
