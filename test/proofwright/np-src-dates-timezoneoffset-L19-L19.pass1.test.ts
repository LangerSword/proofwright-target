import { describe, expect, it } from 'vitest';
import { isWholeHourOffset, parseUtcOffset } from '../../src/dates/timezoneOffset';

describe('isWholeHourOffset boundary at line 19', () => {
  it('returns true when the magnitude is a whole hour and false for adjacent minutes', () => {
    expect(isWholeHourOffset(60)).toBe(true);
    expect(isWholeHourOffset(59)).toBe(false);
    expect(isWholeHourOffset(61)).toBe(false);
    expect(isWholeHourOffset(-120)).toBe(true);
    expect(isWholeHourOffset(-119)).toBe(false);
    expect(isWholeHourOffset(-121)).toBe(false);
  });

  it('treats zero as a whole-hour offset', () => {
    expect(isWholeHourOffset(0)).toBe(true);
  });

  it('handles a negative zero input at the boundary', () => {
    expect(isWholeHourOffset(-0)).toBe(true);
  });
});
