import { describe, expect, it } from 'vitest';
import { humidityBand } from '../../src/validators/humidity';

describe('humidityBand (src/validators/humidity.ts lines 16-19)', () => {
  it('returns dry below 30 (boundary 30 is comfortable)', () => {
    expect(humidityBand(29)).toBe('dry');
    expect(humidityBand(29.999)).toBe('dry');
    expect(humidityBand(0)).toBe('dry');
    expect(humidityBand(-1)).toBe('dry');
  });

  it('returns comfortable at and above 30 up to and including 60', () => {
    expect(humidityBand(30)).toBe('comfortable');
    expect(humidityBand(30.001)).toBe('comfortable');
    expect(humidityBand(45)).toBe('comfortable');
    expect(humidityBand(60)).toBe('comfortable');
  });

  it('returns humid just above 60 up to and including 80', () => {
    expect(humidityBand(60.001)).toBe('humid');
    expect(humidityBand(61)).toBe('humid');
    expect(humidityBand(80)).toBe('humid');
  });

  it('returns wet just above 80 and beyond', () => {
    expect(humidityBand(80.001)).toBe('wet');
    expect(humidityBand(81)).toBe('wet');
    expect(humidityBand(100)).toBe('wet');
  });

  it('falls through to wet for NaN and Infinity', () => {
    expect(humidityBand(NaN)).toBe('wet');
    expect(humidityBand(Infinity)).toBe('wet');
    expect(humidityBand(-Infinity)).toBe('dry');
  });
});
