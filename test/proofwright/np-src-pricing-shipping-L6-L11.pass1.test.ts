import { describe, expect, it } from 'vitest';
import { shippingCents } from '../../src/pricing/shipping';

describe('shippingCents (src/pricing/shipping.ts lines 6-11)', () => {
  it('throws RangeError with exact message when orderCents is negative', () => {
    expect(() => shippingCents(-1)).toThrow(new RangeError('orderCents must be >= 0'));
    expect(() => shippingCents(-0.01)).toThrow(new RangeError('orderCents must be >= 0'));
  });

  it('accepts zero as the non-negative boundary and uses the 599 base', () => {
    expect(shippingCents(0)).toBe(599);
  });

  it('charges 599 base below 2000 (boundary 1999)', () => {
    expect(shippingCents(1)).toBe(599);
    expect(shippingCents(1999)).toBe(599);
  });

  it('charges 299 base at and above 2000 (exact boundary 2000, up to 4999)', () => {
    expect(shippingCents(2000)).toBe(299);
    expect(shippingCents(2001)).toBe(299);
    expect(shippingCents(4999)).toBe(299);
  });

  it('charges 0 base at and above 5000 (exact boundary 5000)', () => {
    expect(shippingCents(5000)).toBe(0);
    expect(shippingCents(5001)).toBe(0);
    expect(shippingCents(10000)).toBe(0);
  });

  it('defaults express to false and adds nothing', () => {
    expect(shippingCents(1000)).toBe(599);
    expect(shippingCents(2500)).toBe(299);
    expect(shippingCents(6000)).toBe(0);
  });

  it('treats explicit express=false the same as omitted', () => {
    expect(shippingCents(1000, false)).toBe(599);
    expect(shippingCents(2000, false)).toBe(299);
    expect(shippingCents(5000, false)).toBe(0);
  });

  it('adds exactly 999 when express is true at every base tier', () => {
    expect(shippingCents(0, true)).toBe(1598);
    expect(shippingCents(1999, true)).toBe(1598);
    expect(shippingCents(2000, true)).toBe(1298);
    expect(shippingCents(4999, true)).toBe(1298);
    expect(shippingCents(5000, true)).toBe(999);
    expect(shippingCents(10000, true)).toBe(999);
  });

  it('still rejects negative orderCents when express is true', () => {
    expect(() => shippingCents(-1, true)).toThrow(new RangeError('orderCents must be >= 0'));
  });
});
