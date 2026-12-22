import { describe, expect, it } from 'vitest';
import { membershipTierLabel } from '../../src/pricing/membershipRate';

describe('membershipTierLabel (src/pricing/membershipRate.ts lines 11-14)', () => {
  it('returns platinum at and above 90 (boundary, just above, large value)', () => {
    expect(membershipTierLabel(90)).toBe('platinum');
    expect(membershipTierLabel(91)).toBe('platinum');
    expect(membershipTierLabel(1000)).toBe('platinum');
  });

  it('returns gold at the 70-89 band (boundary 70, just below 90, top of band)', () => {
    expect(membershipTierLabel(70)).toBe('gold');
    expect(membershipTierLabel(71)).toBe('gold');
    expect(membershipTierLabel(89)).toBe('gold');
    expect(membershipTierLabel(89.999)).toBe('gold');
  });

  it('returns silver at the 40-69 band (boundary 40, just below 70, top of band)', () => {
    expect(membershipTierLabel(40)).toBe('silver');
    expect(membershipTierLabel(41)).toBe('silver');
    expect(membershipTierLabel(69)).toBe('silver');
    expect(membershipTierLabel(69.999)).toBe('silver');
  });

  it('returns bronze strictly below 40 (just below boundary and zero)', () => {
    expect(membershipTierLabel(39)).toBe('bronze');
    expect(membershipTierLabel(39.999)).toBe('bronze');
    expect(membershipTierLabel(0)).toBe('bronze');
  });

  it('returns bronze for negative scores', () => {
    expect(membershipTierLabel(-1)).toBe('bronze');
    expect(membershipTierLabel(-100)).toBe('bronze');
  });
});
