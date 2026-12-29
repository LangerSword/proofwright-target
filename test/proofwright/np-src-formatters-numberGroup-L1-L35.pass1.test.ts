import { describe, expect, it } from 'vitest';
import {
  formatIndianGrouping,
  groupDigitsEvery,
  groupThousands,
  isGroupedNumber,
} from '../../src/formatters/numberGroup';

describe('number grouping (src/formatters/numberGroup.ts lines 1-35)', () => {
  it('groupThousands adds commas every three digits and keeps the sign', () => {
    expect(groupThousands(1234567)).toBe('1,234,567');
    expect(groupThousands(-1234567)).toBe('-1,234,567');
    expect(groupThousands(123)).toBe('123');
    expect(groupThousands(0)).toBe('0');
  });

  it('formatIndianGrouping uses the lakh/crore split', () => {
    expect(formatIndianGrouping(1234567)).toBe('12,34,567');
    expect(formatIndianGrouping(-1234567)).toBe('-12,34,567');
    expect(formatIndianGrouping(12345)).toBe('12,345');
    expect(formatIndianGrouping(123)).toBe('123');
  });

  it('groupDigitsEvery chunks from the right and returns null for size <= 0', () => {
    expect(groupDigitsEvery(1234567, 3)).toBe('1 234 567');
    expect(groupDigitsEvery(1234567, 4)).toBe('123 4567');
    expect(groupDigitsEvery(123, 0)).toBeNull();
    expect(groupDigitsEvery(123, -1)).toBeNull();
  });

  it('isGroupedNumber requires comma-separated three-digit groups', () => {
    expect(isGroupedNumber('123,456')).toBe(true); // every group must be 3 digits, including the first
    expect(isGroupedNumber('1,234,567')).toBe(false); // the leading '1' group is not 3 digits
    expect(isGroupedNumber('1234567')).toBe(false);
  });
});
