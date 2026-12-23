import { describe, expect, it } from 'vitest';
import { portRangeLabel } from '../../src/validators/port';

describe('portRangeLabel (src/validators/port.ts lines 15-17)', () => {
  it('returns below-range below the lower boundary (port < 1)', () => {
    expect(portRangeLabel(0)).toBe('below-range');
    expect(portRangeLabel(-1)).toBe('below-range');
    expect(portRangeLabel(0.999)).toBe('below-range');
  });

  it('returns valid at and just above the lower boundary', () => {
    expect(portRangeLabel(1)).toBe('valid');
    expect(portRangeLabel(2)).toBe('valid');
    expect(portRangeLabel(1.5)).toBe('valid');
  });

  it('returns valid at and just below the upper boundary', () => {
    expect(portRangeLabel(65534)).toBe('valid');
    expect(portRangeLabel(65535)).toBe('valid');
  });

  it('returns above-range above the upper boundary (port > 65535)', () => {
    expect(portRangeLabel(65536)).toBe('above-range');
    expect(portRangeLabel(70000)).toBe('above-range');
    expect(portRangeLabel(65535.5)).toBe('above-range');
  });
});
