import { describe, expect, it } from 'vitest';
import { clampPercent } from '../../src/math/clampMath';

describe('clampPercent (src/math/clampMath.ts lines 17-20)', () => {
  // Line 17: if (!Number.isFinite(value)) return 0;
  it('returns 0 for NaN via the non-finite guard on line 17', () => {
    expect(clampPercent(NaN)).toBe(0);
  });

  it('returns 0 for +Infinity via the non-finite guard on line 17', () => {
    expect(clampPercent(Infinity)).toBe(0);
  });

  it('returns 0 for -Infinity via the non-finite guard on line 17', () => {
    expect(clampPercent(-Infinity)).toBe(0);
  });

  it('passes finite values through the line 17 guard', () => {
    expect(clampPercent(50)).toBe(50);
  });

  // Line 18: if (value < 0) return 0;
  it('returns 0 one step below zero (-1) via line 18', () => {
    expect(clampPercent(-1)).toBe(0);
  });

  it('returns 0 for a finite fractional negative value via line 18', () => {
    expect(clampPercent(-0.01)).toBe(0);
  });

  it('returns 0 for a large finite negative value via line 18', () => {
    expect(clampPercent(-1000)).toBe(0);
  });

  it('clamps negative extremes (Number.MIN_SAFE_INTEGER, Number.MIN_VALUE negative) to 0', () => {
    expect(clampPercent(Number.MIN_SAFE_INTEGER)).toBe(0);
    expect(clampPercent(-Number.MIN_VALUE)).toBe(0);
  });

  it('at exactly 0 does not take line 18 and returns 0 via line 20', () => {
    const result = clampPercent(0);
    expect(result).toBe(0);
    expect(Object.is(result, 0)).toBe(true);
  });

  // Signed-zero separator for the line 18 mutant (< -> <=):
  // original: -0 < 0 is false, falls through to line 20 and returns value (-0);
  // mutant:   -0 <= 0 is true, returns literal 0 (+0).
  // Vitest toBe uses Object.is, so this fails on the mutant.
  it('returns -0 unchanged for -0 (line 18 false, line 20 returns value)', () => {
    const result = clampPercent(-0);
    expect(result).toBe(-0);
    expect(Object.is(result, -0)).toBe(true);
    expect(Object.is(result, 0)).toBe(false);
  });

  it('one step above zero (1) skips line 18 and returns 1 via line 20', () => {
    expect(clampPercent(1)).toBe(1);
  });

  // Line 19: if (value > 100) return 100;
  it('one step below 100 (99) skips line 19 and returns 99 via line 20', () => {
    expect(clampPercent(99)).toBe(99);
  });

  it('returns a fractional value below 100 (99.5) via line 20', () => {
    expect(clampPercent(99.5)).toBe(99.5);
  });

  // Exact boundary for the line 19 comparison (value === 100).
  it('at exactly 100 does not take line 19 and returns 100', () => {
    expect(clampPercent(100)).toBe(100);
    expect(Object.is(clampPercent(100), 100)).toBe(true);
  });

  it('one step above 100 (101) returns 100 via line 19', () => {
    expect(clampPercent(101)).toBe(100);
  });

  it('returns 100 for a fractional value above 100 (100.5) via line 19', () => {
    expect(clampPercent(100.5)).toBe(100);
  });

  it('returns 100 for a large finite value above 100 (1e6) via line 19', () => {
    expect(clampPercent(1e6)).toBe(100);
  });

  it('returns 100 for Number.MAX_VALUE via line 19', () => {
    expect(clampPercent(Number.MAX_VALUE)).toBe(100);
  });

  it('returns a mid-range in-unit value (0.25) unchanged via line 20', () => {
    expect(clampPercent(0.25)).toBe(0.25);
  });

  it('returns finite values strictly between 0 and 100 unchanged via line 20', () => {
    expect(clampPercent(0.0001)).toBe(0.0001);
    expect(clampPercent(42.75)).toBe(42.75);
    expect(clampPercent(99.999999)).toBe(99.999999);
  });
});
