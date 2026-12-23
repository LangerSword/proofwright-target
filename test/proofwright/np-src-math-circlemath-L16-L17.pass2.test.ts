import { describe, expect, it } from 'vitest';
import { circleSectorArea } from '../../src/math/circleMath';

// Guard (line 16): radius < 0 (C1) || degrees < 0 (C2) || degrees > 360 (C3)
// returns 0; otherwise line 17 returns
// Math.round(((Math.PI * radius * radius * degrees) / 360) * 100) / 100.

function expectedArea(radius: number, degrees: number): number {
  return Math.round(((Math.PI * radius * radius * degrees) / 360) * 100) / 100;
}

describe('circleSectorArea guard boundaries (src/math/circleMath.ts lines 16-17)', () => {
  it('kills mut-6197de01ba (C1 radius < 0 -> <=) at exact boundary radius === 0, other conjuncts false', () => {
    // radius === 0: C1 boundary. degrees = NaN keeps C2 (NaN < 0) and C3 (NaN > 360) false.
    // Original: guard false, line 17 computes NaN. Mutant: guard true, returns 0.
    expect(circleSectorArea(0, Number.NaN)).toBe(Number.NaN);
    expect(circleSectorArea(0, Number.NaN)).not.toBe(0);
    // Finite boundary sanity: radius 0 with valid degrees yields the computed zero area.
    expect(circleSectorArea(0, 90)).toBe(expectedArea(0, 90));
    expect(circleSectorArea(0, 90)).toBe(0);
  });

  it('kills mut-ffc07c983f (C2 degrees < 0 -> <=) at exact boundary degrees === 0, other conjuncts false', () => {
    // degrees === 0: C2 boundary. radius = NaN keeps C1 (NaN < 0) false; C3 (0 > 360) false.
    // Original: guard false, line 17 computes NaN. Mutant: guard true, returns 0.
    expect(circleSectorArea(Number.NaN, 0)).toBe(Number.NaN);
    expect(circleSectorArea(Number.NaN, 0)).not.toBe(0);
    // Finite boundary sanity: degrees 0 with valid radius yields zero area in both.
    expect(circleSectorArea(10, 0)).toBe(0);
  });

  it('control: all three comparisons strictly satisfied reaches line 17 body', () => {
    expect(circleSectorArea(10, 90)).toBe(expectedArea(10, 90));
    expect(circleSectorArea(10, 180)).toBe(expectedArea(10, 180));
    expect(circleSectorArea(10, 360)).toBe(expectedArea(10, 360));
    expect(circleSectorArea(10, 180)).not.toBe(0);
  });

  it('just-outside C3 boundary: degrees = 361 returns guard value 0', () => {
    expect(circleSectorArea(10, 361)).toBe(0);
    expect(circleSectorArea(10, 361)).not.toBe(expectedArea(10, 361));
  });

  it('just-outside C1 and C2 boundaries return guard value 0', () => {
    expect(circleSectorArea(-1, 90)).toBe(0);
    expect(circleSectorArea(10, -1)).toBe(0);
  });
});
