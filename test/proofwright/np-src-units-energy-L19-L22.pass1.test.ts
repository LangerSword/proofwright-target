import { describe, expect, it } from 'vitest';
import { energyBand } from '../../src/units/energy';

describe('energyBand (src/units/energy.ts lines 19-22)', () => {
  it('returns snack when value < 100, including negative values and just below 100', () => {
    expect(energyBand(-1)).toBe('snack');
    expect(energyBand(0)).toBe('snack');
    expect(energyBand(99)).toBe('snack');
    expect(energyBand(99.999)).toBe('snack');
  });

  it('returns meal at exact boundary 100 (line 19 false, line 20 true)', () => {
    expect(energyBand(100)).toBe('meal');
    expect(energyBand(100.001)).toBe('meal');
    expect(energyBand(500)).toBe('meal');
    expect(energyBand(1000)).toBe('meal');
  });

  it('returns workout just above 1000 (line 20 false, line 21 true)', () => {
    expect(energyBand(1000.001)).toBe('workout');
    expect(energyBand(1001)).toBe('workout');
    expect(energyBand(2500)).toBe('workout');
    expect(energyBand(4000)).toBe('workout');
  });

  it('returns feast just above 4000 (line 21 false, line 22 fallback)', () => {
    expect(energyBand(4000.001)).toBe('feast');
    expect(energyBand(4001)).toBe('feast');
    expect(energyBand(100000)).toBe('feast');
  });
});
