import { describe, expect, it } from 'vitest';
import { unitPriceCents, volumeSurchargeCents } from '../src/pricing/volumeTiers';
import { lateFeeCents, lateFeeWaiverCents } from '../src/pricing/lateFee';
import { markupPriceCents, grossMarginPercent, discountedMarkupPriceCents } from '../src/pricing/markup';
import { bundlePriceCents, bundleSavingsCents } from '../src/pricing/bundlePrice';
import { zoneRateCents, shipByDate } from '../src/pricing/shippingZones';
import { stackCouponsCents, fixedCouponCents } from '../src/pricing/couponStack';
import { invoiceTotalCents, invoiceDiscountCents, invoiceReminderDays } from '../src/pricing/invoiceTotals';
import { memberDiscountPercent, renewalDiscountCents } from '../src/pricing/membershipRate';
import { refundAmountCents, restockingFeeCents } from '../src/pricing/refundPolicy';
import { installmentCents, installmentFeeCents } from '../src/pricing/installments';

describe('pricing extras', () => {
  it('computes volume unit prices and surcharges', () => {
    expect(unitPriceCents(1000, 0)).toBe(1000);
    expect(unitPriceCents(1000, 120)).toBe(700);
    expect(unitPriceCents(1000, 55)).toBe(850);
    expect(unitPriceCents(1000, 12)).toBe(950);
    expect(volumeSurchargeCents(12)).toBe(300);
  });

  it('computes capped late fees and waivers', () => {
    expect(lateFeeCents(10000, 0)).toBe(0);
    expect(lateFeeCents(10000, 10)).toBe(2000);
    expect(lateFeeCents(1000, 2)).toBe(100);
    expect(lateFeeWaiverCents(5000, 5)).toBe(0);
  });

  it('computes markups, margins, and promo markups', () => {
    expect(markupPriceCents(1000, 25)).toBe(1250);
    expect(grossMarginPercent(2000, 1500)).toBe(25);
    expect(discountedMarkupPriceCents(1000, 25, 20)).toBe(1000);
    expect(discountedMarkupPriceCents(1000, 25, 0)).toBe(1250);
    expect(discountedMarkupPriceCents(1000, 25, 100)).toBe(0);
  });

  it('prices multi-unit bundles', () => {
    expect(bundlePriceCents(1000, 12)).toBe(10200);
    expect(bundlePriceCents(1000, 6)).toBe(5520);
    expect(bundlePriceCents(1000, 3)).toBe(3000);
    expect(bundlePriceCents(1000, 2, 2)).toBe(0);
    expect(bundleSavingsCents(1000, 12)).toBe(1800);
  });

  it('rates shipping zones and estimates ship dates', () => {
    expect(zoneRateCents('local', 2)).toBe(399);
    expect(zoneRateCents('national', 12)).toBe(939);
    expect(zoneRateCents('international', 1)).toBe(1499);
    expect(zoneRateCents('unknown', 1)).toBe(0);
    expect(zoneRateCents('local', 0)).toBe(0);
    expect(shipByDate('local', 2)).toBe(4);
  });

  it('stacks percentage and fixed coupons', () => {
    expect(stackCouponsCents(1000, [10, 20])).toBe(720);
    expect(stackCouponsCents(1000, [])).toBe(1000);
    expect(stackCouponsCents(1000, [150])).toBe(1000);
    expect(fixedCouponCents(1000, 200)).toBe(800);
    expect(fixedCouponCents(500, 800)).toBe(0);
  });

  it('totals invoices with discount and tax', () => {
    const sample = { subtotalCents: 10000, taxBps: 825, discountPercent: 10 };
    expect(invoiceTotalCents(sample)).toBe(9743);
    expect(invoiceDiscountCents(sample)).toBe(1000);
    expect(invoiceReminderDays(5)).toBe(1);
    expect(invoiceReminderDays(10)).toBe(3);
  });

  it('computes membership discounts and renewals', () => {
    expect(memberDiscountPercent('gold', 6)).toBe(15);
    expect(memberDiscountPercent('silver', 0)).toBe(5);
    expect(memberDiscountPercent('bronze', 10)).toBe(10);
    expect(memberDiscountPercent('gold', 12)).toBe(20);
    expect(renewalDiscountCents(1000, true)).toBe(900);
    expect(renewalDiscountCents(1000, false)).toBe(1000);
  });

  it('calculates refunds and restocking fees', () => {
    expect(refundAmountCents(10000, 3)).toBe(10000);
    expect(refundAmountCents(10000, 20)).toBe(5000);
    expect(refundAmountCents(10000, 45)).toBe(0);
    expect(restockingFeeCents(10000, 10)).toBe(1000);
  });

  it('splits totals into installment payments', () => {
    expect(installmentCents(10000, 3)).toEqual([3334, 3333, 3333]);
    expect(installmentCents(10000, 0)).toEqual([]);
    expect(installmentFeeCents(10000, 6, 500)).toBe(500);
    expect(installmentFeeCents(10000, 1, 500)).toBe(0);
  });
});
