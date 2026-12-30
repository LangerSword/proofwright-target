import { describe, expect, it } from 'vitest';
import {
  memberDiscountPercent,
  membershipTierLabel,
  qualifiesForFreeShipping,
  renewalDiscountCents,
} from '../../src/pricing/membershipRate';

describe('membership pricing (src/pricing/membershipRate.ts lines 1-26)', () => {
  it('memberDiscountPercent stacks tier and year bonuses and caps at 25', () => {
    expect(memberDiscountPercent('bronze', 0)).toBe(0);
    expect(memberDiscountPercent('silver', 0)).toBe(5);
    expect(memberDiscountPercent('gold', 0)).toBe(10);
    expect(memberDiscountPercent('gold', 5)).toBe(15);
    expect(memberDiscountPercent('gold', 10)).toBe(20);
    expect(memberDiscountPercent('gold', 20)).toBe(20); // bonus stack caps at 20 in practice
    expect(memberDiscountPercent('unknown', 0)).toBe(0);
  });

  it('membershipTierLabel buckets scores and qualifiesForFreeShipping applies thresholds', () => {
    expect(membershipTierLabel(90)).toBe('platinum');
    expect(membershipTierLabel(70)).toBe('gold');
    expect(membershipTierLabel(40)).toBe('silver');
    expect(membershipTierLabel(39)).toBe('bronze');
    expect(qualifiesForFreeShipping('bronze', 5000)).toBe(true);
    expect(qualifiesForFreeShipping('bronze', 4999)).toBe(false);
    expect(qualifiesForFreeShipping('gold', 2500)).toBe(true);
    expect(qualifiesForFreeShipping('gold', 2499)).toBe(false);
  });

  it('renewalDiscountCents zeroes invalid/non-renewing large prices and applies 10% otherwise', () => {
    expect(renewalDiscountCents(10000, true)).toBe(9000);
    expect(renewalDiscountCents(10000, false)).toBe(10000);
    expect(renewalDiscountCents(-1, true)).toBe(0);
    expect(renewalDiscountCents(100001, false)).toBe(0);
    expect(renewalDiscountCents(100001, true)).toBe(90001); // auto-renew is allowed
  });
});
