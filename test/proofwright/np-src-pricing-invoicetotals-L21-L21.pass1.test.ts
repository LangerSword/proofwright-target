import { describe, expect, it } from 'vitest';
import { isInvoicePayable } from '../../src/pricing/invoiceTotals';

describe('isInvoicePayable (src/pricing/invoiceTotals.ts line 21)', () => {
  it('returns true when subtotal is positive, discount <= 100, and taxBps >= 0', () => {
    expect(isInvoicePayable({ subtotalCents: 1000, taxBps: 825, discountPercent: 10 })).toBe(true);
  });

  it('returns false when subtotalCents is zero', () => {
    expect(isInvoicePayable({ subtotalCents: 0, taxBps: 825, discountPercent: 0 })).toBe(false);
  });

  it('returns false when subtotalCents is negative', () => {
    expect(isInvoicePayable({ subtotalCents: -1, taxBps: 825, discountPercent: 0 })).toBe(false);
  });

  it('accepts the exact boundary subtotalCents of 1 when other conditions hold', () => {
    expect(isInvoicePayable({ subtotalCents: 1, taxBps: 0, discountPercent: 100 })).toBe(true);
  });

  it('returns false when discountPercent exceeds 100', () => {
    expect(isInvoicePayable({ subtotalCents: 1000, taxBps: 825, discountPercent: 100.01 })).toBe(false);
  });

  it('accepts the exact boundary discountPercent of 100', () => {
    expect(isInvoicePayable({ subtotalCents: 1000, taxBps: 825, discountPercent: 100 })).toBe(true);
  });

  it('returns false when taxBps is negative', () => {
    expect(isInvoicePayable({ subtotalCents: 1000, taxBps: -1, discountPercent: 10 })).toBe(false);
  });

  it('accepts the exact boundary taxBps of 0', () => {
    expect(isInvoicePayable({ subtotalCents: 1000, taxBps: 0, discountPercent: 10 })).toBe(true);
  });

  it('evaluates every failing condition independently while others pass', () => {
    expect(isInvoicePayable({ subtotalCents: 0, taxBps: -1, discountPercent: 200 })).toBe(false);
    expect(isInvoicePayable({ subtotalCents: 1000, taxBps: 825, discountPercent: 0 })).toBe(true);
    expect(isInvoicePayable({ subtotalCents: 500, taxBps: 10000, discountPercent: 90 })).toBe(true);
  });
});
