import { describe, expect, it } from 'vitest';
import { rateBand } from '../../src/units/dataRate';

describe('rateBand (src/units/dataRate.ts line 19)', () => {
  it("returns 'slow' when mbps < 1 (true branch of line 19)", () => {
    expect(rateBand(0.999)).toBe('slow');
    expect(rateBand(0)).toBe('slow');
    expect(rateBand(-1)).toBe('slow');
    expect(rateBand(Number.NEGATIVE_INFINITY)).toBe('slow');
  });

  it("takes the false branch of mbps < 1 at the exact boundary 1 and returns 'standard'", () => {
    expect(rateBand(1)).toBe('standard');
    expect(rateBand(1.0001)).toBe('standard');
    expect(rateBand(10)).toBe('standard');
  });

  it("returns 'fast' above 10 up to and including 100", () => {
    expect(rateBand(10.0001)).toBe('fast');
    expect(rateBand(100)).toBe('fast');
  });

  it("returns 'blazing' above 100", () => {
    expect(rateBand(100.0001)).toBe('blazing');
    expect(rateBand(1000)).toBe('blazing');
  });
});
