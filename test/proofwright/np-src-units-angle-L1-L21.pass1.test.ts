import { describe, expect, it } from 'vitest';
import {
  degreesToRadians,
  formatAngle,
  normalizeAngle,
  radiansToDegrees,
} from '../../src/units/angle';

describe('angle helpers (src/units/angle.ts lines 1-21)', () => {
  it('degreesToRadians rounds to six decimals and radiansToDegrees to two', () => {
    expect(degreesToRadians(0)).toBe(0);
    expect(degreesToRadians(180)).toBeCloseTo(Math.PI, 6);
    expect(degreesToRadians(90)).toBeCloseTo(Math.PI / 2, 6);
    expect(degreesToRadians(30)).toBe(0.523599);
    expect(radiansToDegrees(0)).toBe(0);
    expect(radiansToDegrees(Math.PI)).toBe(180);
    expect(radiansToDegrees(Math.PI / 2)).toBe(90);
    expect(radiansToDegrees(1)).toBe(57.3);
  });

  it('formatAngle fixes two decimals and defaults to deg, throwing on non-finite', () => {
    expect(formatAngle(90)).toBe('90.00 deg');
    expect(formatAngle(90, 'rad')).toBe('90.00 rad');
    expect(formatAngle(-0.5)).toBe('-0.50 deg');
    expect(() => formatAngle(Number.NaN)).toThrow(RangeError);
    expect(() => formatAngle(Number.NaN)).toThrow('value must be finite');
    expect(() => formatAngle(Number.POSITIVE_INFINITY)).toThrow('value must be finite');
  });

  it('normalizeAngle maps any angle into [0, 360)', () => {
    expect(normalizeAngle(0)).toBe(0);
    expect(normalizeAngle(360)).toBe(0);
    expect(normalizeAngle(720)).toBe(0);
    expect(normalizeAngle(-360)).toBe(0);
    expect(normalizeAngle(-90)).toBe(270);
    expect(normalizeAngle(400)).toBe(40);
    expect(normalizeAngle(-0.1)).toBe(359.9);
  });
});
