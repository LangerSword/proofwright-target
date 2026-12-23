import { describe, expect, it } from 'vitest';
import { rateBand } from '../../src/units/dataRate';

describe('rateBand (src/units/dataRate.ts lines 21-22)', () => {
  it('returns fast at and below the 100 Mbps boundary (line 21)', () => {
    expect(rateBand(10.0001)).toBe('fast');
    expect(rateBand(50)).toBe('fast');
    expect(rateBand(99.9999)).toBe('fast');
    expect(rateBand(100)).toBe('fast');
  });

  it('returns blazing strictly above the 100 Mbps boundary (line 22)', () => {
    expect(rateBand(100.0001)).toBe('blazing');
    expect(rateBand(101)).toBe('blazing');
    expect(rateBand(1000)).toBe('blazing');
  });

  it('keeps the lower boundaries intact (slow / standard)', () => {
    expect(rateBand(0)).toBe('slow');
    expect(rateBand(0.9999)).toBe('slow');
    expect(rateBand(1)).toBe('standard');
    expect(rateBand(9.9999)).toBe('standard');
    expect(rateBand(10)).toBe('standard');
  });

  it('treats Infinity as blazing and does not throw', () => {
    expect(rateBand(Infinity)).toBe('blazing');
  });

  it('treats NaN as blazing since all comparisons are false', () => {
    expect(rateBand(Number.NaN)).toBe('blazing');
  });
});
