import { describe, expect, it } from 'vitest';
import { formatBytesIEC } from '../../src/formatters/bytes';

describe('formatBytesIEC (src/formatters/bytes.ts lines 15-19)', () => {
  describe('line 15: bytes < 0 guard', () => {
    it('returns "0 B" below zero (-0.01 and -1)', () => {
      expect(formatBytesIEC(-0.01)).toBe('0 B');
      expect(formatBytesIEC(-1)).toBe('0 B');
      expect(formatBytesIEC(-2048)).toBe('0 B');
    });

    it('returns "0 B" at the exact zero boundary', () => {
      expect(formatBytesIEC(0)).toBe('0 B');
      expect(formatBytesIEC(-0)).toBe('0 B');
    });

    it('returns the byte count just above zero (1)', () => {
      expect(formatBytesIEC(1)).toBe('1 B');
    });
  });

  describe('line 16: bytes < 1024 guard', () => {
    it('returns "<n> B" just below 1024 (1023 and 0.5)', () => {
      expect(formatBytesIEC(0.5)).toBe('0.5 B');
      expect(formatBytesIEC(1023)).toBe('1023 B');
    });

    it('returns "1.00 KiB" at the exact 1024 boundary', () => {
      expect(formatBytesIEC(1024)).toBe('1.00 KiB');
    });

    it('returns KiB formatting just above 1024 (1025 and 1536)', () => {
      expect(formatBytesIEC(1025)).toBe('1.00 KiB');
      expect(formatBytesIEC(1536)).toBe('1.50 KiB');
    });
  });

  describe('lines 17-19: exponent calculation and formatting', () => {
    it('formats binary megabytes and gigabytes with two decimals', () => {
      expect(formatBytesIEC(1024 ** 2)).toBe('1.00 MiB');
      expect(formatBytesIEC(1024 ** 2 * 1.5)).toBe('1.50 MiB');
      expect(formatBytesIEC(1024 ** 3)).toBe('1.00 GiB');
      expect(formatBytesIEC(1024 ** 3 * 2.25)).toBe('2.25 GiB');
    });

    it('formats tebibytes and caps the exponent at 4', () => {
      expect(formatBytesIEC(1024 ** 4)).toBe('1.00 TiB');
      expect(formatBytesIEC(1024 ** 5)).toBe('1024.00 TiB');
      expect(formatBytesIEC(2 * 1024 ** 5)).toBe('2048.00 TiB');
    });
  });
});
