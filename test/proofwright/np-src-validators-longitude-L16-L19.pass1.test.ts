import { describe, expect, it } from 'vitest';
import { longitudeBand } from '../../src/validators/longitude';

describe('longitudeBand (src/validators/longitude.ts lines 16-19)', () => {
  it('returns far-west strictly below -120 (boundary -120 exclusive)', () => {
    expect(longitudeBand(-180)).toBe('far-west');
    expect(longitudeBand(-120.0001)).toBe('far-west');
    expect(longitudeBand(-180.0001)).toBe('far-west');
    expect(longitudeBand(-121)).toBe('far-west');
    expect(longitudeBand(-Infinity)).toBe('far-west');
  });

  it('returns west at -120 and through 0 inclusive (both boundaries)', () => {
    expect(longitudeBand(-120)).toBe('west');
    expect(longitudeBand(-119.9999)).toBe('west');
    expect(longitudeBand(-60)).toBe('west');
    expect(longitudeBand(-0.0001)).toBe('west');
    expect(longitudeBand(0)).toBe('west');
  });

  it('returns east just above 0 through 120 inclusive (both boundaries)', () => {
    expect(longitudeBand(0.0001)).toBe('east');
    expect(longitudeBand(1)).toBe('east');
    expect(longitudeBand(60)).toBe('east');
    expect(longitudeBand(120)).toBe('east');
  });

  it('returns far-east strictly above 120 (boundary 120 exclusive)', () => {
    expect(longitudeBand(120.0001)).toBe('far-east');
    expect(longitudeBand(121)).toBe('far-east');
    expect(longitudeBand(180)).toBe('far-east');
    expect(longitudeBand(180.0001)).toBe('far-east');
    expect(longitudeBand(Infinity)).toBe('far-east');
  });

  it('returns far-east for NaN since all range comparisons are false', () => {
    expect(longitudeBand(NaN)).toBe('far-east');
  });
});
