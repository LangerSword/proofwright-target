import { describe, expect, it } from 'vitest';
import { formatIndianGrouping } from '../../src/formatters/numberGroup';

// Line 13 computes the digit string from the first numeric coercion of `value`;
// line 18 then coerces `value` again for `value < 0`. A deterministic stateful
// valueOf lets us place a chosen comparison operand (e.g. exactly 0) at line 18
// while keeping a 4-digit string from line 13 so the line-14 early return is skipped.
function coerced(firstForDigits: number, thenForCompare: number): number {
  let reads = 0;
  const shifty = {
    valueOf(): number {
      reads += 1;
      return reads === 1 ? firstForDigits : thenForCompare;
    },
  };
  return shifty as unknown as number;
}

describe('formatIndianGrouping (src/formatters/numberGroup.ts lines 13-18)', () => {
  it('returns String(value) unchanged when truncated digit length is <= 3 (exact threshold 3)', () => {
    expect(formatIndianGrouping(0)).toBe('0');
    expect(formatIndianGrouping(-0)).toBe('0');
    expect(formatIndianGrouping(7)).toBe('7');
    expect(formatIndianGrouping(99)).toBe('99');
    expect(formatIndianGrouping(100)).toBe('100');
    expect(formatIndianGrouping(999)).toBe('999');
    expect(formatIndianGrouping(-999)).toBe('-999');
  });

  it('returns String(value) verbatim for fractional values whose truncated digits are exactly 3', () => {
    expect(formatIndianGrouping(999.5)).toBe('999.5');
    expect(formatIndianGrouping(-999.5)).toBe('-999.5');
  });

  it('groups at 4 digits just above the length threshold (1000 and 1001, positive and negative)', () => {
    expect(formatIndianGrouping(1000)).toBe('1,000');
    expect(formatIndianGrouping(1001)).toBe('1,001');
    expect(formatIndianGrouping(-1000)).toBe('-1,000');
    expect(formatIndianGrouping(-1001)).toBe('-1,001');
  });

  it('takes the last 3 digits and groups the remaining digits in pairs', () => {
    expect(formatIndianGrouping(1234)).toBe('1,234');
    expect(formatIndianGrouping(12345)).toBe('12,345');
    expect(formatIndianGrouping(123456)).toBe('1,23,456');
    expect(formatIndianGrouping(1234567)).toBe('12,34,567');
    expect(formatIndianGrouping(12345678)).toBe('1,23,45,678');
    expect(formatIndianGrouping(-1234567)).toBe('-12,34,567');
    expect(formatIndianGrouping(-1234.9)).toBe('-1,234');
    expect(formatIndianGrouping(1234.9)).toBe('1,234');
  });

  it('uses the positive sign branch when the line-18 comparison operand is exactly 0 (bracketed by -1 and 1)', () => {
    // Boundary: operand === 0 -> original `<` is false (""), mutant `<=` is true ("-").
    expect(formatIndianGrouping(coerced(1000, 0))).toBe('1,000');
    expect(formatIndianGrouping(coerced(123456, 0))).toBe('1,23,456');
    // One step below: operand === -1 -> both `<` and `<=` are true ("-").
    expect(formatIndianGrouping(coerced(1000, -1))).toBe('-1,000');
    // One step above: operand === 1 -> both `<` and `<=` are false ("").
    expect(formatIndianGrouping(coerced(1000, 1))).toBe('1,000');
  });
});
