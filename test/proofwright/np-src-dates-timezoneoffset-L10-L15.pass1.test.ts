import { describe, expect, it } from 'vitest';
import { parseUtcOffset } from '../../src/dates/timezoneOffset';

describe('parseUtcOffset (src/dates/timezoneOffset.ts lines 10-15)', () => {
  it('parses positive offsets as positive minute totals', () => {
    expect(parseUtcOffset('+00:00')).toBe(0);
    expect(parseUtcOffset('+02:30')).toBe(150);
    expect(parseUtcOffset('+05:30')).toBe(330);
    expect(parseUtcOffset('+14:00')).toBe(840);
  });

  it('parses negative offsets as negated minute totals', () => {
    expect(parseUtcOffset('-00:01')).toBe(-1);
    expect(parseUtcOffset('-01:59')).toBe(-119);
    expect(parseUtcOffset('-05:30')).toBe(-330);
    expect(parseUtcOffset('-14:00')).toBe(-840);
  });

  it('trims surrounding whitespace before matching', () => {
    expect(parseUtcOffset('  +05:30  ')).toBe(330);
    expect(parseUtcOffset('\t-03:15\n')).toBe(-195);
  });

  it('computes hours * 60 + minutes exactly', () => {
    expect(parseUtcOffset('+00:59')).toBe(59);
    expect(parseUtcOffset('+01:00')).toBe(60);
    expect(parseUtcOffset('+01:59')).toBe(119);
    expect(parseUtcOffset('-00:59')).toBe(-59);
    expect(parseUtcOffset('-01:00')).toBe(-60);
  });

  it('enforces the hours > 14 boundary (14 accepted, 15 rejected)', () => {
    expect(parseUtcOffset('+13:59')).toBe(839);
    expect(parseUtcOffset('+14:00')).toBe(840);
    expect(parseUtcOffset('+14:59')).toBe(899);
    expect(parseUtcOffset('+15:00')).toBeNull();
    expect(parseUtcOffset('-15:00')).toBeNull();
    expect(parseUtcOffset('+99:00')).toBeNull();
  });

  it('enforces the minutes > 59 boundary (59 accepted, 60 rejected)', () => {
    expect(parseUtcOffset('+00:59')).toBe(59);
    expect(parseUtcOffset('-00:59')).toBe(-59);
    expect(parseUtcOffset('+00:60')).toBeNull();
    expect(parseUtcOffset('-00:60')).toBeNull();
    expect(parseUtcOffset('+14:60')).toBeNull();
    expect(parseUtcOffset('+00:99')).toBeNull();
  });

  it('returns null when both hours > 14 and minutes > 59', () => {
    expect(parseUtcOffset('+15:60')).toBeNull();
    expect(parseUtcOffset('-99:99')).toBeNull();
  });

  it('returns null when the input does not match the anchored pattern', () => {
    expect(parseUtcOffset('')).toBeNull();
    expect(parseUtcOffset('   ')).toBeNull();
    expect(parseUtcOffset('05:30')).toBeNull();
    expect(parseUtcOffset('5:30')).toBeNull();
    expect(parseUtcOffset('+5:30')).toBeNull();
    expect(parseUtcOffset('-5:30')).toBeNull();
    expect(parseUtcOffset('+05:3')).toBeNull();
    expect(parseUtcOffset('+05:300')).toBeNull();
    expect(parseUtcOffset('+0530')).toBeNull();
    expect(parseUtcOffset('+05-30')).toBeNull();
    expect(parseUtcOffset('+05:30Z')).toBeNull();
    expect(parseUtcOffset('UTC+05:30')).toBeNull();
    expect(parseUtcOffset('+05: 30')).toBeNull();
    expect(parseUtcOffset('*05:30')).toBeNull();
  });
});
