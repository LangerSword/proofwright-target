import { describe, expect, it } from 'vitest';
import { markupBand } from '../../src/pricing/markup';

describe('markupBand (src/pricing/markup.ts lines 20-23)', () => {
  it('returns loss below zero at the boundary -0.01 and adjacent 0 returns thin', () => {
    expect(markupBand(-0.01)).toBe('loss');
    expect(markupBand(0)).toBe('thin');
  });

  it('returns loss for strictly negative markups and thin for 0', () => {
    expect(markupBand(-100)).toBe('loss');
    expect(markupBand(-1)).toBe('loss');
    expect(markupBand(-0.001)).toBe('loss');
    expect(markupBand(0)).toBe('thin');
  });

  it('returns thin below 15 at boundary 14.99 and standard at 15', () => {
    expect(markupBand(14.99)).toBe('thin');
    expect(markupBand(15)).toBe('standard');
  });

  it('returns thin across the range from 0 up to just under 15', () => {
    expect(markupBand(0.01)).toBe('thin');
    expect(markupBand(7.5)).toBe('thin');
    expect(markupBand(14.999)).toBe('thin');
  });

  it('returns standard at and above 15 up to the inclusive boundary 50', () => {
    expect(markupBand(15)).toBe('standard');
    expect(markupBand(15.01)).toBe('standard');
    expect(markupBand(32.5)).toBe('standard');
    expect(markupBand(50)).toBe('standard');
  });

  it('returns premium just above 50 at 50.01 and beyond', () => {
    expect(markupBand(50.01)).toBe('premium');
    expect(markupBand(50.0001)).toBe('premium');
    expect(markupBand(100)).toBe('premium');
    expect(markupBand(1000)).toBe('premium');
  });

  it('distinguishes each adjacent boundary pair', () => {
    expect(markupBand(-0.01)).not.toBe(markupBand(0));
    expect(markupBand(14.99)).not.toBe(markupBand(15));
    expect(markupBand(50)).not.toBe(markupBand(50.01));
  });
});
