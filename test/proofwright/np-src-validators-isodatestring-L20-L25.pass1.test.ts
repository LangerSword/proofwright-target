import { describe, expect, it } from 'vitest';
import { isoDateCompact } from '../../src/validators/isoDateString';

describe('isoDateCompact (src/validators/isoDateString.ts lines 20-25)', () => {
  it('returns null when isValidIsoDateString is false (line 20 true branch)', () => {
    expect(isoDateCompact('')).toBeNull();
    expect(isoDateCompact('not-a-date')).toBeNull();
    expect(isoDateCompact('2024-1-01')).toBeNull();
    expect(isoDateCompact('2024-01-01T00:00:00')).toBeNull();
    expect(isoDateCompact('2024/01/01')).toBeNull();
    expect(isoDateCompact(' 2024-01-01 ')).toBeNull();
    expect(isoDateCompact('2024-01-01-')).toBeNull();
    expect(isoDateCompact('abcd-01-01')).toBeNull();
    expect(isoDateCompact('2024-001-01')).toBeNull();
  });

  it('returns the compact YYYYMMDD string for a valid ISO date', () => {
    expect(isoDateCompact('2024-05-06')).toBe('20240506');
    expect(isoDateCompact('1999-12-31')).toBe('19991231');
    expect(isoDateCompact('2024-01-01')).toBe('20240101');
    expect(isoDateCompact('2024-09-01')).toBe('20240901');
  });

  it('passes the month<1 branch alone (month 00) and returns empty string', () => {
    expect(isoDateCompact('2024-00-15')).toBe('');
    expect(isoDateCompact('2024-00-01')).toBe('');
  });

  it('passes the month>12 branch alone (month 13+) and returns empty string', () => {
    expect(isoDateCompact('2024-13-15')).toBe('');
    expect(isoDateCompact('2024-99-01')).toBe('');
  });

  it('passes the day<1 branch alone (day 00) and returns empty string', () => {
    expect(isoDateCompact('2024-05-00')).toBe('');
    expect(isoDateCompact('2024-12-00')).toBe('');
  });

  it('passes the day>31 branch alone (day 32+) and returns empty string', () => {
    expect(isoDateCompact('2024-05-32')).toBe('');
    expect(isoDateCompact('2024-12-99')).toBe('');
  });

  it('combines failing conditions (both month<1 and day<1, and month>12 and day>31)', () => {
    expect(isoDateCompact('2024-00-00')).toBe('');
    expect(isoDateCompact('2024-13-32')).toBe('');
  });

  it('accepts exact month lower boundary 1 and day lower boundary 1', () => {
    expect(isoDateCompact('2024-01-05')).toBe('20240105');
    expect(isoDateCompact('2024-05-01')).toBe('20240501');
  });

  it('accepts exact month upper boundary 12 and day upper boundary 31', () => {
    expect(isoDateCompact('2024-12-05')).toBe('20241205');
    expect(isoDateCompact('2024-05-31')).toBe('20240531');
  });

  it('accepts both upper boundaries together (month 12, day 31)', () => {
    expect(isoDateCompact('2024-12-31')).toBe('20241231');
  });

  it('keeps zero-padded month and day in compact result', () => {
    expect(isoDateCompact('2001-02-03')).toBe('20010203');
    expect(isoDateCompact('0000-01-01')).toBe('00101');
  });
});
