import { describe, expect, it } from 'vitest';
import { floorToMultiple } from '../../src/math/roundingMath';

describe('floorToMultiple (src/math/roundingMath.ts lines 12-13)', () => {
  it('throws RangeError with exact message when step is 0 (threshold)', () => {
    expect(() => floorToMultiple(10, 0)).toThrow(new RangeError('step must be positive'));
  });

  it('throws RangeError with exact message when step is negative (one step below)', () => {
    expect(() => floorToMultiple(10, -1)).toThrow(new RangeError('step must be positive'));
    expect(() => floorToMultiple(0, -5)).toThrow(new RangeError('step must be positive'));
  });

  it('floors positive values to the nearest lower multiple', () => {
    expect(floorToMultiple(13, 5)).toBe(10);
    expect(floorToMultiple(12, 5)).toBe(10);
    expect(floorToMultiple(10, 5)).toBe(10);
    expect(floorToMultiple(9, 5)).toBe(5);
    expect(floorToMultiple(0.4, 1)).toBe(0);
  });

  it('floors negative values toward negative infinity', () => {
    expect(floorToMultiple(-1, 5)).toBe(-5);
    expect(floorToMultiple(-5, 5)).toBe(-5);
    expect(floorToMultiple(-6, 5)).toBe(-10);
    expect(floorToMultiple(-0.1, 1)).toBe(-1);
  });

  it('returns exact value when value is already a multiple and step is positive', () => {
    expect(floorToMultiple(15, 3)).toBe(15);
    expect(floorToMultiple(2.5, 0.5)).toBe(2.5);
  });
});
