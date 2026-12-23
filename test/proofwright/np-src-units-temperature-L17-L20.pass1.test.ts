import { describe, expect, it } from 'vitest';
import { temperatureBand } from '../../src/units/temperature';

describe('temperatureBand', () => {
  it('returns freezing for negative temperatures', () => {
    expect(temperatureBand(-1)).toBe('freezing');
    expect(temperatureBand(-40)).toBe('freezing');
    expect(temperatureBand(-0.01)).toBe('freezing');
  });

  it('returns cold for temperatures from 0 through 15 inclusive', () => {
    expect(temperatureBand(0)).toBe('cold');
    expect(temperatureBand(7)).toBe('cold');
    expect(temperatureBand(15)).toBe('cold');
  });

  it('returns mild for temperatures above 15 through 30 inclusive', () => {
    expect(temperatureBand(15.01)).toBe('mild');
    expect(temperatureBand(20)).toBe('mild');
    expect(temperatureBand(30)).toBe('mild');
  });

  it('returns hot for temperatures above 30', () => {
    expect(temperatureBand(30.01)).toBe('hot');
    expect(temperatureBand(31)).toBe('hot');
    expect(temperatureBand(100)).toBe('hot');
  });
});
