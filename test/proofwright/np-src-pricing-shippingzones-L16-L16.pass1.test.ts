import { describe, expect, it } from 'vitest';
import { zoneRateCents } from '../../src/pricing/shippingZones';

describe('zoneRateCents (src/pricing/shippingZones.ts line 16)', () => {
  it('returns the base rate at the exact weight threshold of 10 kg (no overweight surcharge)', () => {
    expect(zoneRateCents('local', 10)).toBe(399);
    expect(zoneRateCents('national', 10)).toBe(699);
    expect(zoneRateCents('international', 10)).toBe(1499);
  });

  it('returns the base rate one kg below the threshold (9 kg)', () => {
    expect(zoneRateCents('local', 9)).toBe(399);
    expect(zoneRateCents('national', 9)).toBe(699);
    expect(zoneRateCents('international', 9)).toBe(1499);
  });

  it('adds Math.round((weightKg - 10) * 120) one kg above the threshold (11 kg)', () => {
    expect(zoneRateCents('local', 11)).toBe(519);
    expect(zoneRateCents('national', 11)).toBe(819);
    expect(zoneRateCents('international', 11)).toBe(1619);
  });

  it('rounds the overweight component with Math.round for fractional kg above 10', () => {
    // (10.005 - 10) * 120 = 0.6 -> round 1
    expect(zoneRateCents('local', 10.005)).toBe(400);
    // (10.004 - 10) * 120 = 0.48 -> round 0
    expect(zoneRateCents('local', 10.004)).toBe(399);
    // (12.5 - 10) * 120 = 300
    expect(zoneRateCents('national', 12.5)).toBe(999);
    // (25 - 10) * 120 = 1800
    expect(zoneRateCents('international', 25)).toBe(3299);
  });

  it('returns 0 for non-positive weight even above the base-zone logic', () => {
    expect(zoneRateCents('local', 0)).toBe(0);
    expect(zoneRateCents('local', -5)).toBe(0);
    expect(zoneRateCents('international', 0)).toBe(0);
  });

  it('returns 0 for unknown zones at every weight tier', () => {
    expect(zoneRateCents('unknown', 5)).toBe(0);
    expect(zoneRateCents('unknown', 10)).toBe(0);
    expect(zoneRateCents('unknown', 11)).toBe(0);
    expect(zoneRateCents('', 15)).toBe(0);
  });
});
