import { describe, expect, it } from 'vitest';
import { isInstallmentPlanValid } from '../../src/pricing/installments';

describe('isInstallmentPlanValid (src/pricing/installments.ts line 27)', () => {
  it('returns true at every exact boundary (5000 cents, 2 months, 24 months)', () => {
    expect(isInstallmentPlanValid(5000, 2)).toBe(true);
    expect(isInstallmentPlanValid(5000, 24)).toBe(true);
    expect(isInstallmentPlanValid(5000, 12)).toBe(true);
    expect(isInstallmentPlanValid(10000, 2)).toBe(true);
    expect(isInstallmentPlanValid(10000, 24)).toBe(true);
  });

  it('returns true strictly above the lower boundaries and strictly below the upper one', () => {
    expect(isInstallmentPlanValid(5001, 2)).toBe(true);
    expect(isInstallmentPlanValid(5000, 3)).toBe(true);
    expect(isInstallmentPlanValid(5000, 23)).toBe(true);
  });

  it('returns false when only the first operand (totalCents >= 5000) is false', () => {
    expect(isInstallmentPlanValid(4999, 2)).toBe(false);
    expect(isInstallmentPlanValid(4999, 12)).toBe(false);
    expect(isInstallmentPlanValid(0, 24)).toBe(false);
  });

  it('returns false when only the second operand (months >= 2) is false', () => {
    expect(isInstallmentPlanValid(5000, 1)).toBe(false);
    expect(isInstallmentPlanValid(10000, 0)).toBe(false);
  });

  it('returns false when only the third operand (months <= 24) is false', () => {
    expect(isInstallmentPlanValid(5000, 25)).toBe(false);
    expect(isInstallmentPlanValid(10000, 25)).toBe(false);
  });

  it('returns false when multiple operands are false', () => {
    expect(isInstallmentPlanValid(4999, 1)).toBe(false);
    expect(isInstallmentPlanValid(4999, 25)).toBe(false);
  });
});
