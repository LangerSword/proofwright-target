import { describe, expect, it } from 'vitest';
import { fuelBand } from '../../src/units/fuel';

describe('fuelBand (src/units/fuel.ts lines 21-24)', () => {
  it('returns efficient below 4 (just below boundary 3.999, and 0)', () => {
    expect(fuelBand(0)).toBe('efficient');
    expect(fuelBand(3.999)).toBe('efficient');
  });

  it('returns average at exact boundary 4 and below 7 (boundary 7, just above 6.999)', () => {
    expect(fuelBand(4)).toBe('average');
    expect(fuelBand(4.001)).toBe('average');
    expect(fuelBand(6.999)).toBe('average');
    expect(fuelBand(7)).toBe('average');
  });

  it('returns thirsty just above 7 and at exact boundary 12', () => {
    expect(fuelBand(7.001)).toBe('thirsty');
    expect(fuelBand(9)).toBe('thirsty');
    expect(fuelBand(11.999)).toBe('thirsty');
    expect(fuelBand(12)).toBe('thirsty');
  });

  it('returns guzzler just above 12', () => {
    expect(fuelBand(12.001)).toBe('guzzler');
    expect(fuelBand(50)).toBe('guzzler');
  });
});
