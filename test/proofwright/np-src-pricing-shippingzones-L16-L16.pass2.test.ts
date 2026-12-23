import { describe, expect, it } from 'vitest';
import { isRemoteZone } from '../../src/pricing/shippingZones';

describe('isRemoteZone (src/pricing/shippingZones.ts line 16)', () => {
  it('T1: returns true when zone is international and weightKg is above 20', () => {
    // L = (zone === 'international') true, R = (weightKg > 20) true
    expect(isRemoteZone('international', 21)).toBe(true);
  });

  it('pins the boundary above the threshold with L true', () => {
    expect(isRemoteZone('international', 20.5)).toBe(true);
    expect(isRemoteZone('international', 100)).toBe(true);
  });

  it('T2: returns false when zone is international and weightKg is exactly on the threshold 20', () => {
    // L true, R false (weightKg on the nose, not > 20)
    expect(isRemoteZone('international', 20)).toBe(false);
  });

  it('T3: returns false when zone is international and weightKg is one below the threshold', () => {
    // L true, R false (threshold - 1)
    expect(isRemoteZone('international', 19)).toBe(false);
  });

  it('T4: returns false when zone differs from international and weightKg is above 20', () => {
    // L false, R true
    expect(isRemoteZone('local', 21)).toBe(false);
    expect(isRemoteZone('national', 21)).toBe(false);
    expect(isRemoteZone('', 21)).toBe(false);
  });

  it('returns false when both operands are false', () => {
    expect(isRemoteZone('local', 20)).toBe(false);
    expect(isRemoteZone('national', 19)).toBe(false);
  });
});
