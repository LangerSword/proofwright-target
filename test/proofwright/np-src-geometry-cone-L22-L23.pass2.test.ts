import { describe, expect, it } from 'vitest';
import { coneRadiusFromSlant } from '../../src/geometry/cone';

describe('coneRadiusFromSlant boundary checks (lines 22-23)', () => {
  it('rejects zero slant (col 12 left operand equality)', () => {
    // slant = 0: slant <= 0 is true, so the guard returns null; under `<`
    // the remaining checks are all false for NaN height and the formula yields NaN.
    expect(coneRadiusFromSlant(0, Number.NaN)).toBeNull();
    expect(coneRadiusFromSlant(0, 0)).toBeNull();
    expect(coneRadiusFromSlant(0, 1)).toBeNull();
    expect(coneRadiusFromSlant(-1, 2)).toBeNull();
  });

  it('rejects non-positive height around the height <= 0 boundary (col 27)', () => {
    expect(coneRadiusFromSlant(4, -1)).toBeNull();
    expect(coneRadiusFromSlant(4, 0)).toBeNull();
    expect(coneRadiusFromSlant(4, 1)).toBe(3.873);
    expect(coneRadiusFromSlant(4, 2)).toBe(3.464);
  });

  it('rejects height at or above slant around the height >= slant boundary (col 42)', () => {
    expect(coneRadiusFromSlant(5, 4)).toBe(3);
    expect(coneRadiusFromSlant(5, 5)).toBeNull();
    expect(coneRadiusFromSlant(5, 6)).toBeNull();
  });

  it('computes the expected radius for interior inputs', () => {
    expect(coneRadiusFromSlant(5, 3)).toBe(4);
    expect(coneRadiusFromSlant(3, 2)).toBe(2.236);
  });
});
