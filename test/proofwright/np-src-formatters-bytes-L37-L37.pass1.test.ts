import { describe, expect, it } from 'vitest';
import { isLargePayload } from '../../src/formatters/bytes';

describe('isLargePayload (src/formatters/bytes.ts line 37, threshold N = 10485760)', () => {
  it('returns false at exactly N (bytes === 10 * 1024 * 1024)', () => {
    expect(isLargePayload(10485760)).toBe(false);
  });

  it('returns false just below N (N - 1)', () => {
    expect(isLargePayload(10485759)).toBe(false);
  });

  it('returns true just above N (N + 1)', () => {
    expect(isLargePayload(10485761)).toBe(true);
  });
});
