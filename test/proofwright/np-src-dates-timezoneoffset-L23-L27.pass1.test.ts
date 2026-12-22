import { describe, expect, it } from 'vitest';
import { offsetBand } from '../../src/dates/timezoneOffset';

describe('offsetBand', () => {
  it('classifies far-west strictly below -600', () => {
    expect(offsetBand(-601)).toBe('far-west');
    expect(offsetBand(-1440)).toBe('far-west');
  });

  it('classifies west from -600 up to -1', () => {
    expect(offsetBand(-600)).toBe('west');
    expect(offsetBand(-599)).toBe('west');
    expect(offsetBand(-1)).toBe('west');
  });

  it('classifies exactly 0 as utc', () => {
    expect(offsetBand(0)).toBe('utc');
  });

  it('classifies east from 1 through 600 inclusive', () => {
    expect(offsetBand(1)).toBe('east');
    expect(offsetBand(599)).toBe('east');
    expect(offsetBand(600)).toBe('east');
  });

  it('classifies far-east strictly above 600', () => {
    expect(offsetBand(601)).toBe('far-east');
    expect(offsetBand(840)).toBe('far-east');
  });
});
