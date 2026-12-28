import { describe, expect, it } from 'vitest';
import { formatDimension, parseDimension, parseDimensionArea } from '../../src/parsers/dimension';

describe('dimension parsing (src/parsers/dimension.ts lines 1-23)', () => {
  it('parseDimension accepts decimals, x/X, and whitespace, else null', () => {
    expect(parseDimension('1920x1080')).toEqual({ width: 1920, height: 1080 });
    expect(parseDimension(' 1024 X 768 ')).toEqual({ width: 1024, height: 768 });
    expect(parseDimension('1.5x2.5')).toEqual({ width: 1.5, height: 2.5 });
    expect(parseDimension('1920×1080')).toBeNull(); // unicode multiplication sign not accepted
    expect(parseDimension('1920')).toBeNull();
    expect(parseDimension('-1x2')).toBeNull();
  });

  it('formatDimension and parseDimensionArea round-trip and default invalid to 0', () => {
    expect(formatDimension({ width: 1920, height: 1080 })).toBe('1920x1080');
    expect(parseDimensionArea('1920x1080')).toBe(2073600);
    expect(parseDimensionArea('1.5x2.5')).toBe(3.75);
    expect(parseDimensionArea('nonsense')).toBe(0);
  });
});
