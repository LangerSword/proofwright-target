import { describe, expect, it } from 'vitest';
import { speedBand } from '../../src/units/speed';

describe('speedBand (src/units/speed.ts lines 19-22)', () => {
  it('returns slow below 5', () => {
    expect(speedBand(-1)).toBe('slow');
    expect(speedBand(0)).toBe('slow');
    expect(speedBand(4.999)).toBe('slow');
  });

  it('returns city at and above 5, up to and including 30', () => {
    expect(speedBand(5)).toBe('city');
    expect(speedBand(5.001)).toBe('city');
    expect(speedBand(30)).toBe('city');
  });

  it('returns highway just above 30 through and including 100', () => {
    expect(speedBand(30.001)).toBe('highway');
    expect(speedBand(31)).toBe('highway');
    expect(speedBand(100)).toBe('highway');
  });

  it('returns track just above 100', () => {
    expect(speedBand(100.001)).toBe('track');
    expect(speedBand(200)).toBe('track');
  });
});
