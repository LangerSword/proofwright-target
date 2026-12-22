import { describe, expect, it } from 'vitest';
import { parsePort } from '../../src/validators/port';

describe('parsePort (src/validators/port.ts lines 6-11)', () => {
  it('trims surrounding whitespace and returns the parsed port', () => {
    expect(parsePort('80')).toBe(80);
    expect(parsePort(' 80 ')).toBe(80);
    expect(parsePort(' 80')).toBe(80);
    expect(parsePort('80 ')).toBe(80);
    expect(parsePort('\t80\n')).toBe(80);
  });

  it('returns null for empty and whitespace-only input (line 7)', () => {
    expect(parsePort('')).toBe(null);
    expect(parsePort(' ')).toBe(null);
    expect(parsePort('   ')).toBe(null);
    expect(parsePort('\t\n')).toBe(null);
  });

  it('returns null for non-digit input (line 8)', () => {
    expect(parsePort('abc')).toBe(null);
    expect(parsePort('12a')).toBe(null);
    expect(parsePort('a12')).toBe(null);
    expect(parsePort('-1')).toBe(null);
    expect(parsePort('+1')).toBe(null);
    expect(parsePort('12.5')).toBe(null);
    expect(parsePort('1e3')).toBe(null);
    expect(parsePort('12 34')).toBe(null);
  });

  it('returns the exact lower and upper boundaries (lines 10-11)', () => {
    expect(parsePort('1')).toBe(1);
    expect(parsePort('65535')).toBe(65535);
  });

  it('returns null one step outside each boundary (line 10)', () => {
    expect(parsePort('0')).toBe(null);
    expect(parsePort('65536')).toBe(null);
  });

  it('returns null for zero written with leading zeros, isolating the lower-bound operand (line 10)', () => {
    expect(parsePort('000')).toBe(null);
    expect(parsePort('0000')).toBe(null);
  });

  it('accepts leading zeros for valid ports and rejects overflowing digit strings', () => {
    expect(parsePort('0080')).toBe(80);
    expect(parsePort('00000000000000000000001')).toBe(1);
    expect(parsePort('9'.repeat(400))).toBe(null);
    expect(parsePort('99999999999999999999')).toBe(null);
  });

  it('accepts interior values and rejects values just outside the accepted range', () => {
    expect(parsePort('2')).toBe(2);
    expect(parsePort('1024')).toBe(1024);
    expect(parsePort('5000')).toBe(5000);
    expect(parsePort('65534')).toBe(65534);
  });
});
