import { describe, expect, it } from 'vitest';
import { circleContains } from '../../src/math/circleMath';

describe('circleContains (line 12)', () => {
  it('returns true when radius is positive and distance equals radius', () => {
    expect(circleContains(5, 5)).toBe(true);
    expect(circleContains(0, 0)).toBe(true);
  });

  it('returns true when radius is positive and distance is below radius', () => {
    expect(circleContains(5, 4)).toBe(true);
    expect(circleContains(5, 0)).toBe(true);
  });

  it('returns false when distance is one step above radius', () => {
    expect(circleContains(5, 6)).toBe(false);
    expect(circleContains(0, 1)).toBe(false);
  });

  it('returns false when radius is negative regardless of distance', () => {
    // radius < 0 flips the radius >= 0 operand alone, even with a tiny distance
    expect(circleContains(-1, 0)).toBe(false);
    expect(circleContains(-1, -1)).toBe(false);
    expect(circleContains(-0.01, 0.01)).toBe(false);
  });

  it('distinguishes the radius zero boundary', () => {
    // radius === 0 must satisfy radius >= 0 (a > flip would fail only this side)
    expect(circleContains(0, 0)).toBe(true);
    // and distance <= radius must still hold strictly above zero
    expect(circleContains(0, -1)).toBe(true);
    expect(circleContains(0, 0.01)).toBe(false);
  });
});
