import { describe, expect, it } from 'vitest';
import { formatCents, formatCompactCurrency } from '../src/formatters/currency';
import { formatBytes, parseByteSize } from '../src/formatters/bytes';
import { formatDuration, formatDurationLong, parseClock } from '../src/formatters/duration';
import { normalizePhoneDigits } from '../src/formatters/phone';
import { truncate, ellipsizeMiddle, padBoth } from '../src/formatters/truncate';

describe('formatters', () => {
  it('formats cents as dollars', () => {
    expect(formatCents(123456)).toBe('$1234.56');
    expect(formatCents(0)).toBe('$0.00');
    expect(formatCents(-5)).toBe('-$0.05');
  });

  it('formats byte counts', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1024)).toBe('1.0 KB');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(1048576)).toBe('1.0 MB');
  });

  it('formats durations', () => {
    expect(formatDuration(59)).toBe('59s');
    expect(formatDuration(90)).toBe('1m 30s');
    expect(formatDuration(3661)).toBe('1h 1m 1s');
  });

  it('normalizes phone digits', () => {
    expect(normalizePhoneDigits('+1 (415) 555-0100')).toBe('4155550100');
    expect(normalizePhoneDigits('(415) 555-0100')).toBe('4155550100');
  });

  it('truncates text to a maximum length', () => {
    expect(truncate('hello', 5)).toBe('hello');
    expect(truncate('hello world', 8)).toBe('hello w…');
    expect(truncate('hello world', 1)).toBe('…');
  });

  it('formats long durations in words', () => {
    expect(formatDurationLong(3661)).toBe('1 hour, 1 minute, 1 second');
    expect(formatDurationLong(60)).toBe('1 minute');
    expect(formatDurationLong(0)).toBe('0 seconds');
    expect(formatDurationLong(7322)).toBe('2 hours, 2 minutes, 2 seconds');
  });

  it('parses clock strings', () => {
    expect(parseClock('01:02:03')).toBe(3723);
    expect(parseClock('12:30')).toBe(45000);
    expect(parseClock('12:60')).toBeNull();
    expect(parseClock('nope')).toBeNull();
  });

  it('ellipsizes the middle of long strings', () => {
    expect(ellipsizeMiddle('abcdefghij', 7)).toBe('ab...ij');
    expect(ellipsizeMiddle('abc', 5)).toBe('abc');
    expect(ellipsizeMiddle('abcdef', 2)).toBe('..');
  });

  it('formats compact currency amounts', () => {
    expect(formatCompactCurrency(123456789, 'USD')).toBe('$1.2M');
    expect(formatCompactCurrency(150000, 'EUR')).toBe('EUR 1.5K');
    expect(formatCompactCurrency(999, 'USD')).toBe('$9.99');
  });

  it('parses byte sizes', () => {
    expect(parseByteSize('1.5 KB')).toBe(1536);
    expect(parseByteSize('2 MiB')).toBe(2097152);
    expect(parseByteSize('10 B')).toBe(10);
    expect(parseByteSize('nope')).toBeNull();
  });

  it('pads text on both sides', () => {
    expect(padBoth('x', 5)).toBe('  x  ');
    expect(padBoth('abc', 2)).toBe('abc');
    expect(padBoth('x', 5, '-')).toBe('--x--');
  });
});
