import { describe, expect, it } from 'vitest';
import { isBulkOrder } from "../../src/pricing/volumeTiers";

describe('isBulkOrder (src/pricing/volumeTiers.ts line 17)', () => {
  it('boundary: quantity 49 is not bulk', () => {
    expect(isBulkOrder(49)).toBe(false);
  });

  it('boundary: quantity 50 is bulk when not express (equality point)', () => {
    expect(isBulkOrder(50)).toBe(true);
  });

  it('boundary: quantity 51 is bulk when not express', () => {
    expect(isBulkOrder(51)).toBe(true);
  });

  it('returns false for quantities well below 50', () => {
    expect(isBulkOrder(0)).toBe(false);
    expect(isBulkOrder(-5)).toBe(false);
    expect(isBulkOrder(10)).toBe(false);
  });

  it('returns true for quantities well above 50', () => {
    expect(isBulkOrder(100)).toBe(true);
  });

  it('left side alone true, right side false: 50 with express omitted', () => {
    expect(isBulkOrder(50)).toBe(true);
  });

  it('left side alone false, right side true: below threshold with express=false', () => {
    expect(isBulkOrder(49, false)).toBe(false);
  });

  it('right side alone false: express disables bulk even at/above 50', () => {
    expect(isBulkOrder(49, true)).toBe(false);
    expect(isBulkOrder(50, true)).toBe(false);
    expect(isBulkOrder(51, true)).toBe(false);
    expect(isBulkOrder(100, true)).toBe(false);
  });

  it('explicit express=false matches omitted at the boundary', () => {
    expect(isBulkOrder(50, false)).toBe(true);
    expect(isBulkOrder(51, false)).toBe(true);
  });
});
