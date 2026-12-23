import { describe, expect, it } from 'vitest';
import { isIsoDateStringUsable } from '../../src/validators/isoDateString';

describe('isIsoDateStringUsable (src/validators/isoDateString.ts line 29)', () => {
  it('returns true for a valid ISO date string at the default minYear boundary (1900)', () => {
    expect(isIsoDateStringUsable('1900-01-01')).toBe(true);
    expect(isIsoDateStringUsable('2000-02-29')).toBe(true);
    expect(isIsoDateStringUsable('9999-12-31')).toBe(true);
  });

  it('returns false for a valid ISO date string one year below the default minYear boundary (1899)', () => {
    expect(isIsoDateStringUsable('1899-12-31')).toBe(false);
    expect(isIsoDateStringUsable('0000-01-01')).toBe(false);
  });

  it('rejects an invalid-format string whose first four digits are a high year', () => {
    expect(isIsoDateStringUsable('9999-1-1')).toBe(false);
    expect(isIsoDateStringUsable('9999/01/01')).toBe(false);
    expect(isIsoDateStringUsable('99990101')).toBe(false);
    expect(isIsoDateStringUsable('')).toBe(false);
    expect(isIsoDateStringUsable('9999-01-01T00:00:00')).toBe(false);
  });

  it('honors an explicit minYear at the exact boundary and one step below it', () => {
    expect(isIsoDateStringUsable('2024-06-15', 2024)).toBe(true);
    expect(isIsoDateStringUsable('2024-06-15', 2025)).toBe(false);
    expect(isIsoDateStringUsable('2023-12-31', 2024)).toBe(false);
    expect(isIsoDateStringUsable('2025-01-01', 2024)).toBe(true);
  });

  it('returns false for invalid input even when minYear is 0', () => {
    expect(isIsoDateStringUsable('not-a-date', 0)).toBe(false);
    expect(isIsoDateStringUsable('1000-01-01', 0)).toBe(true);
  });
});
