import { describe, expect, it } from 'vitest';
import { normalizeAngle } from '../../src/units/angle';

describe('normalizeAngle (src/units/angle.ts lines 19-20)', () => {
  it('returns 0 for zero and exact multiples of 360', () => {
    expect(normalizeAngle(0)).toBe(0);
    expect(normalizeAngle(360)).toBe(0);
    expect(normalizeAngle(720)).toBe(0);
    expect(normalizeAngle(-360)).toBe(0);
  });

  it('wraps positive degrees into [0, 360)', () => {
    expect(normalizeAngle(90)).toBe(90);
    expect(normalizeAngle(359.5)).toBe(359.5);
    expect(normalizeAngle(450)).toBe(90);
    expect(normalizeAngle(359.9999999999999)).toBe(359.9999999999999);
  });

  it('wraps negative degrees into [0, 360)', () => {
    expect(normalizeAngle(-90)).toBe(270);
    expect(normalizeAngle(-450)).toBe(270);
    expect(normalizeAngle(-0.5)).toBe(359.5);
  });

  it('maps a tiny negative angle to 360 minus the magnitude without the 360 branch', () => {
    expect(normalizeAngle(-1e-13)).toBe(359.9999999999999);
    expect(normalizeAngle(-1e-14)).toBe(0);
  });

  it('returns NaN for non-finite inputs', () => {
    expect(Number.isNaN(normalizeAngle(Number.NaN))).toBe(true);
    expect(Number.isNaN(normalizeAngle(Number.POSITIVE_INFINITY))).toBe(true);
    expect(Number.isNaN(normalizeAngle(Number.NEGATIVE_INFINITY))).toBe(true);
  });
});
