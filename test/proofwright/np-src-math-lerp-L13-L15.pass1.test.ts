// Target: src/math/lerp.ts lines 13-15 (inside `remap`).
// Line 13: `if (inMin === inMax) return outMin;`
// Line 14: `const t = (value - inMin) / (inMax - inMin);`
// Line 15: `return outMin + t * (outMax - outMin);`
// Mutable sites: `===` -> `!==` on line 13; `return outMin` -> constant/other value;
// `-` -> `+` and `/` -> `*` on line 14; `+` -> `-`, `*` -> `/`, `-` -> `+` on line 15.
// Exact-value assertions below distinguish each arithmetic flip and both sides of the guard.

import { describe, expect, it } from 'vitest';
import { remap } from '../../src/math/lerp';

describe('remap (src/math/lerp.ts lines 13-15)', () => {
  it('returns exact outMin when inMin === inMax, ignoring value/outMax', () => {
    expect(remap(5, 2, 2, 10, 20)).toBe(10);
    expect(remap(-100, 2, 2, -3, 9)).toBe(-3);
    expect(remap(2, 2, 2, 0, 10)).toBe(0);
    expect(remap(7, 0, 0, 4, 100)).toBe(4);
  });

  it('takes the non-equal path when inMin !== inMax (kills === -> !== flip)', () => {
    expect(remap(0, 0, 10, 100, 200)).toBe(100);
    expect(remap(5, 0, 10, 100, 200)).toBe(150);
    expect(remap(10, 0, 10, 100, 200)).toBe(200);
  });

  it('interpolates on the happy path inside the input range', () => {
    expect(remap(5, 0, 10, 0, 100)).toBe(50);
    expect(remap(2.5, 0, 10, 0, 100)).toBe(25);
    expect(remap(0, 0, 10, 10, 20)).toBe(10);
    expect(remap(10, 0, 10, 10, 20)).toBe(20);
  });

  it('handles endpoints, midpoint and both out-bounds with non-zero offsets', () => {
    // Kills line 14 `value - inMin` -> `+` and `inMax - inMin` -> `+`,
    // and line 15 `outMin +` / `outMax - outMin` flips.
    expect(remap(5, 2, 10, 0, 100)).toBe(37.5);
    expect(remap(5, 0, 10, 10, 20)).toBe(15);
    expect(remap(2, 2, 10, 10, 20)).toBe(10);
    expect(remap(10, 2, 10, 10, 20)).toBe(20);
  });

  it('extrapolates outside the input range', () => {
    expect(remap(15, 0, 10, 10, 20)).toBe(25);
    expect(remap(-5, 0, 10, 10, 20)).toBe(5);
  });

  it('handles negative ranges and inverted input ranges', () => {
    expect(remap(-10, -10, 10, 0, 100)).toBe(0);
    expect(remap(0, -10, 10, 10, 30)).toBe(20);
    expect(remap(-5, -10, 10, -100, 100)).toBe(-50);
    expect(remap(5, 10, 0, 0, 100)).toBe(50);
    expect(remap(10, 10, 0, 0, 100)).toBe(0);
    expect(remap(0, 10, 0, 0, 100)).toBe(100);
  });

  it('handles an inverted output range', () => {
    expect(remap(5, 0, 10, 100, 0)).toBe(50);
    expect(remap(0, 0, 10, 100, 0)).toBe(100);
    expect(remap(10, 0, 10, 100, 0)).toBe(0);
  });
});
