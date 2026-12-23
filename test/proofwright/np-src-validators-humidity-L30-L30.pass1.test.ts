import { describe, expect, it } from 'vitest';
import { isHumidityBoundary } from '../../src/validators/humidity';

describe('isHumidityBoundary (src/validators/humidity.ts line 30)', () => {
  it('returns true at the exact lower boundary 0', () => {
    expect(isHumidityBoundary(0)).toBe(true);
  });

  it('returns true at the exact upper boundary 100', () => {
    expect(isHumidityBoundary(100)).toBe(true);
  });

  it('returns false at boundary-adjacent values 1 and 99', () => {
    expect(isHumidityBoundary(1)).toBe(false);
    expect(isHumidityBoundary(99)).toBe(false);
  });

  it('returns false for interior values where neither operand holds', () => {
    expect(isHumidityBoundary(30)).toBe(false);
    expect(isHumidityBoundary(50)).toBe(false);
    expect(isHumidityBoundary(60)).toBe(false);
  });

  it('returns false for negative and above-range values', () => {
    expect(isHumidityBoundary(-1)).toBe(false);
    expect(isHumidityBoundary(-100)).toBe(false);
    expect(isHumidityBoundary(101)).toBe(false);
  });

  it('returns false for non-finite values', () => {
    expect(isHumidityBoundary(NaN)).toBe(false);
    expect(isHumidityBoundary(Infinity)).toBe(false);
    expect(isHumidityBoundary(-Infinity)).toBe(false);
  });
});
