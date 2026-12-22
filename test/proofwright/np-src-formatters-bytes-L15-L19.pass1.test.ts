import { describe, expect, it } from 'vitest';
import { formatBytesIEC } from '../../src/formatters/bytes';

describe('formatBytesIEC (src/formatters/bytes.ts lines 15-19)', () => {
  it('returns 0 B for negative byte counts', () => {
    expect(formatBytesIEC(-1)).toBe('0 B');
    expect(formatBytesIEC(-1024)).toBe('0 B');
  });

  it('returns raw bytes with B suffix at and below 0-1023', () => {
    expect(formatBytesIEC(0)).toBe('0 B');
    expect(formatBytesIEC(1)).toBe('1 B');
    expect(formatBytesIEC(1023)).toBe('1023 B');
  });

  it('uses KiB at the exact 1024 boundary and just above', () => {
    expect(formatBytesIEC(1024)).toBe('1.00 KiB');
    expect(formatBytesIEC(1025)).toBe('1.00 KiB');
    expect(formatBytesIEC(1536)).toBe('1.50 KiB');
  });

  it('expands through MiB, GiB and TiB with two decimal places', () => {
    expect(formatBytesIEC(1024 ** 2)).toBe('1.00 MiB');
    expect(formatBytesIEC(1024 ** 2 + 1)).toBe('1.00 MiB');
    expect(formatBytesIEC(1024 ** 3)).toBe('1.00 GiB');
    expect(formatBytesIEC(1024 ** 4)).toBe('1.00 TiB');
  });

  it('clamps the exponent at the TiB unit beyond 1024**4', () => {
    expect(formatBytesIEC(1024 ** 4 * 2)).toBe('2.00 TiB');
    expect(formatBytesIEC(1024 ** 5)).toBe('1024.00 TiB');
  });

  it('rounds to two decimals at non-exact values', () => {
    expect(formatBytesIEC(1536)).toBe('1.50 KiB');
    expect(formatBytesIEC(10 * 1024)).toBe('10.00 KiB');
    expect(formatBytesIEC(1024 ** 2 * 1.234)).toBe('1.23 MiB');
  });
});
