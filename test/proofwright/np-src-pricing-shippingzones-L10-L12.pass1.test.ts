import { describe, expect, it } from 'vitest';
import { zoneSurchargeCents } from '../../src/pricing/shippingZones';

describe('zoneSurchargeCents (src/pricing/shippingZones.ts lines 10-12)', () => {
  it("returns 2500 for international with express=true", () => {
    expect(zoneSurchargeCents('international', true)).toBe(2500);
  });

  it("returns 1500 for international with express=false", () => {
    expect(zoneSurchargeCents('international', false)).toBe(1500);
  });

  it("returns 1500 for international when express is omitted (default false)", () => {
    expect(zoneSurchargeCents('international')).toBe(1500);
  });

  it('returns 999 for non-international zones with express=true', () => {
    expect(zoneSurchargeCents('local', true)).toBe(999);
    expect(zoneSurchargeCents('national', true)).toBe(999);
    expect(zoneSurchargeCents('unknown', true)).toBe(999);
    expect(zoneSurchargeCents('', true)).toBe(999);
  });

  it('returns 0 for non-international zones with express=false', () => {
    expect(zoneSurchargeCents('local', false)).toBe(0);
    expect(zoneSurchargeCents('national', false)).toBe(0);
    expect(zoneSurchargeCents('unknown', false)).toBe(0);
    expect(zoneSurchargeCents('', false)).toBe(0);
  });

  it('returns 0 for non-international zones when express is omitted (default false)', () => {
    expect(zoneSurchargeCents('local')).toBe(0);
    expect(zoneSurchargeCents('national')).toBe(0);
    expect(zoneSurchargeCents('unknown')).toBe(0);
  });
});
