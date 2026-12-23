import { describe, expect, it } from 'vitest';
import { volumeSurchargeCents } from '../../src/pricing/volumeTiers';

describe('volumeSurchargeCents (src/pricing/volumeTiers.ts line 24)', () => {
  it('returns 0 at one step below the threshold (quantity 9)', () => {
    expect(volumeSurchargeCents(9)).toBe(0);
  });

  it('returns 0 at and below the boundary within the non-negative tier (quantity 0 and 1)', () => {
    expect(volumeSurchargeCents(0)).toBe(0);
    expect(volumeSurchargeCents(1)).toBe(0);
  });

  it('charges 25 cents per unit exactly at the boundary (quantity 10)', () => {
    expect(volumeSurchargeCents(10)).toBe(250);
  });

  it('charges 25 cents per unit at one step above the boundary (quantity 11)', () => {
    expect(volumeSurchargeCents(11)).toBe(275);
  });

  it('charges 25 cents per unit for larger quantities (quantity 50 and 100)', () => {
    expect(volumeSurchargeCents(50)).toBe(1250);
    expect(volumeSurchargeCents(100)).toBe(2500);
  });

  it('returns 0 for negative quantities via the earlier guard', () => {
    expect(volumeSurchargeCents(-1)).toBe(0);
    expect(volumeSurchargeCents(-10)).toBe(0);
  });
});
