import { describe, expect, it } from 'vitest';
import { floorToStep } from '../../src/pricing/round';

describe('floorToStep', () => {
  it('throws a RangeError with the exact message when step is zero', () => {
    expect(() => floorToStep(10, 0)).toThrow(RangeError);
    expect(() => floorToStep(10, 0)).toThrow('step must be positive');
  });

  it('throws when step is negative', () => {
    expect(() => floorToStep(10, -1)).toThrow('step must be positive');
    expect(() => floorToStep(-10, -0.5)).toThrow(RangeError);
  });

  it('floors positive values to a positive step', () => {
    expect(floorToStep(7.9, 1)).toBe(7);
    expect(floorToStep(12, 5)).toBe(10);
    expect(floorToStep(9.99, 0.5)).toBe(9.5);
  });

  it('returns the value unchanged when already on a step boundary', () => {
    expect(floorToStep(15, 5)).toBe(15);
    expect(floorToStep(2, 0.5)).toBe(2);
  });

  it('floors negative values toward negative infinity', () => {
    expect(floorToStep(-1.2, 1)).toBe(-2);
    expect(floorToStep(-3, 2)).toBe(-4);
  });
});
