import { describe, expect, it } from 'vitest';
import { bundleTier } from '../../src/pricing/bundlePrice';

describe('bundleTier (src/pricing/bundlePrice.ts lines 16-19)', () => {
  it('returns carton at the exact 10 boundary and one above (line 16: quantity >= 10)', () => {
    expect(bundleTier(10)).toBe('carton');
    expect(bundleTier(11)).toBe('carton');
  });

  it('falls through to multipack one below the 10 boundary (line 16 false branch)', () => {
    expect(bundleTier(9)).toBe('multipack');
  });

  it('returns multipack at the exact 5 boundary and one above (line 17: quantity >= 5)', () => {
    expect(bundleTier(5)).toBe('multipack');
    expect(bundleTier(6)).toBe('multipack');
  });

  it('falls through to pair one below the 5 boundary (line 17 false branch)', () => {
    expect(bundleTier(4)).toBe('pair');
  });

  it('returns pair at the exact 2 boundary and one above (line 18: quantity >= 2)', () => {
    expect(bundleTier(2)).toBe('pair');
    expect(bundleTier(3)).toBe('pair');
  });

  it('falls through to single one below the 2 boundary and at zero (line 18 false branch, line 19 return)', () => {
    expect(bundleTier(1)).toBe('single');
    expect(bundleTier(0)).toBe('single');
  });
});
