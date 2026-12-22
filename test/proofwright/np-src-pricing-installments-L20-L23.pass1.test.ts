import { describe, expect, it } from 'vitest';
import { installmentPlanLabel } from '../../src/pricing/installments';

describe('installmentPlanLabel (src/pricing/installments.ts lines 20-23)', () => {
  it('returns none for zero and negative month counts', () => {
    expect(installmentPlanLabel(0)).toBe('none');
    expect(installmentPlanLabel(-1)).toBe('none');
    expect(installmentPlanLabel(-12)).toBe('none');
  });

  it('returns short for 1 through 3 months around the first boundary', () => {
    expect(installmentPlanLabel(1)).toBe('short');
    expect(installmentPlanLabel(2)).toBe('short');
    expect(installmentPlanLabel(3)).toBe('short');
  });

  it('returns standard for 4 through 12 months around the second boundary', () => {
    expect(installmentPlanLabel(4)).toBe('standard');
    expect(installmentPlanLabel(11)).toBe('standard');
    expect(installmentPlanLabel(12)).toBe('standard');
  });

  it('returns extended for 13 months and above', () => {
    expect(installmentPlanLabel(13)).toBe('extended');
    expect(installmentPlanLabel(24)).toBe('extended');
    expect(installmentPlanLabel(100)).toBe('extended');
  });
});
