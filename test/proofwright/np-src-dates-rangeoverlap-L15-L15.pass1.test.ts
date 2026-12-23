import { describe, expect, it } from 'vitest';
import { rangeContains } from '../../src/dates/rangeOverlap';

describe('rangeOverlap rangeContains boundary comparisons', () => {
  const range = {
    start: new Date('2026-01-10T00:00:00.000Z'),
    end: new Date('2026-01-20T00:00:00.000Z'),
  };

  it('returns true exactly on the start and end boundaries', () => {
    expect(rangeContains(range, new Date('2026-01-10T00:00:00.000Z'))).toBe(true);
    expect(rangeContains(range, new Date('2026-01-20T00:00:00.000Z'))).toBe(true);
  });

  it('returns true one millisecond inside each boundary and the interior', () => {
    expect(rangeContains(range, new Date('2026-01-10T00:00:00.001Z'))).toBe(true);
    expect(rangeContains(range, new Date('2026-01-19T23:59:59.999Z'))).toBe(true);
    expect(rangeContains(range, new Date('2026-01-15T12:00:00.000Z'))).toBe(true);
  });

  it('returns false one millisecond past each boundary', () => {
    expect(rangeContains(range, new Date('2026-01-09T23:59:59.999Z'))).toBe(false);
    expect(rangeContains(range, new Date('2026-01-20T00:00:00.001Z'))).toBe(false);
  });
});
