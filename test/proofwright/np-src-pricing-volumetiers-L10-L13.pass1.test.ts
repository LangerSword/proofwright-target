import { describe, expect, it } from 'vitest';
import { volumeTier } from '../../src/pricing/volumeTiers';

describe('volumeTier (src/pricing/volumeTiers.ts lines 10-13)', () => {
  it('returns pallet at and above 100 (boundary 100, 101, far above)', () => {
    expect(volumeTier(100)).toBe('pallet');
    expect(volumeTier(101)).toBe('pallet');
    expect(volumeTier(1000)).toBe('pallet');
    expect(volumeTier(999999)).toBe('pallet');
  });

  it('returns case just below 100 down to 50 (threshold-1, threshold, threshold+1)', () => {
    expect(volumeTier(99)).toBe('case');
    expect(volumeTier(98)).toBe('case');
    expect(volumeTier(50)).toBe('case');
    expect(volumeTier(51)).toBe('case');
  });

  it('returns box just below 50 down to 10 (threshold-1, threshold, threshold+1)', () => {
    expect(volumeTier(49)).toBe('box');
    expect(volumeTier(48)).toBe('box');
    expect(volumeTier(10)).toBe('box');
    expect(volumeTier(11)).toBe('box');
  });

  it('returns single just below 10 (9, 8, 0, and negative values)', () => {
    expect(volumeTier(9)).toBe('single');
    expect(volumeTier(8)).toBe('single');
    expect(volumeTier(1)).toBe('single');
    expect(volumeTier(0)).toBe('single');
    expect(volumeTier(-1)).toBe('single');
    expect(volumeTier(-100)).toBe('single');
  });

  it('isolates each threshold independently around every boundary', () => {
    // Around 100: only the pallet branch can flip.
    expect(volumeTier(99)).toBe('case');
    expect(volumeTier(100)).toBe('pallet');
    expect(volumeTier(101)).toBe('pallet');

    // Around 50: only the case branch can flip.
    expect(volumeTier(49)).toBe('box');
    expect(volumeTier(50)).toBe('case');
    expect(volumeTier(51)).toBe('case');

    // Around 10: only the box branch can flip.
    expect(volumeTier(9)).toBe('single');
    expect(volumeTier(10)).toBe('box');
    expect(volumeTier(11)).toBe('box');
  });

  it('handles non-integer quantities by comparing numerically against each threshold', () => {
    expect(volumeTier(99.5)).toBe('case');
    expect(volumeTier(100.5)).toBe('pallet');
    expect(volumeTier(49.5)).toBe('box');
    expect(volumeTier(50.5)).toBe('case');
    expect(volumeTier(9.5)).toBe('single');
    expect(volumeTier(10.5)).toBe('box');
  });
});
