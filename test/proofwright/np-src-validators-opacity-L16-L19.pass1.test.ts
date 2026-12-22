import { describe, expect, it } from 'vitest';
import { opacityBand } from '../../src/validators/opacity';

describe('opacityBand (src/validators/opacity.ts lines 16-19)', () => {
  it('returns transparent below 0.25 (negative, zero and adjacent 0.2499)', () => {
    expect(opacityBand(-1)).toBe('transparent');
    expect(opacityBand(0)).toBe('transparent');
    expect(opacityBand(0.2499)).toBe('transparent');
  });

  it('returns translucent at and above 0.25 up to and including 0.5', () => {
    expect(opacityBand(0.25)).toBe('translucent');
    expect(opacityBand(0.2501)).toBe('translucent');
    expect(opacityBand(0.5)).toBe('translucent');
  });

  it('returns mostly-opaque above 0.5 up to and including 0.75', () => {
    expect(opacityBand(0.5001)).toBe('mostly-opaque');
    expect(opacityBand(0.75)).toBe('mostly-opaque');
  });

  it('returns opaque above 0.75 (adjacent 0.7501 and values over 1)', () => {
    expect(opacityBand(0.7501)).toBe('opaque');
    expect(opacityBand(1)).toBe('opaque');
    expect(opacityBand(1.5)).toBe('opaque');
  });

  it('returns opaque for non-finite values since all range comparisons are false', () => {
    expect(opacityBand(Number.NaN)).toBe('opaque');
    expect(opacityBand(Number.POSITIVE_INFINITY)).toBe('opaque');
    expect(opacityBand(Number.NEGATIVE_INFINITY)).toBe('transparent');
  });
});
