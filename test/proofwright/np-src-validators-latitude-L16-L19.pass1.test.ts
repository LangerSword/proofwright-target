import { describe, expect, it } from 'vitest';
import { latitudeBand } from '../../src/validators/latitude';

describe('latitudeBand (src/validators/latitude.ts lines 16-19)', () => {
  it('returns polar-south below -60 and southern at exactly -60', () => {
    expect(latitudeBand(-90)).toBe('polar-south');
    expect(latitudeBand(-60.01)).toBe('polar-south');
    expect(latitudeBand(-61)).toBe('polar-south');
    expect(latitudeBand(-60)).toBe('southern');
  });

  it('returns southern at and below 0, northern just above 0', () => {
    expect(latitudeBand(-59.99)).toBe('southern');
    expect(latitudeBand(-1)).toBe('southern');
    expect(latitudeBand(0)).toBe('southern');
    expect(latitudeBand(0.01)).toBe('northern');
    expect(latitudeBand(1)).toBe('northern');
  });

  it('returns northern at and below 60, polar-north just above 60', () => {
    expect(latitudeBand(59.99)).toBe('northern');
    expect(latitudeBand(60)).toBe('northern');
    expect(latitudeBand(60.01)).toBe('polar-north');
    expect(latitudeBand(61)).toBe('polar-north');
    expect(latitudeBand(90)).toBe('polar-north');
  });

  it('handles non-finite inputs without throwing', () => {
    expect(latitudeBand(Number.NEGATIVE_INFINITY)).toBe('polar-south');
    expect(latitudeBand(Number.POSITIVE_INFINITY)).toBe('polar-north');
    expect(latitudeBand(Number.NaN)).toBe('polar-north');
  });
});
