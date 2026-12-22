import { describe, expect, it } from 'vitest';
import { gcdMany } from '../../src/math/gcdLcm';

describe('gcdMany (src/math/gcdLcm.ts lines 22-25)', () => {
  it('returns 0 for an empty array (length === 0 boundary)', () => {
    expect(gcdMany([])).toBe(0);
  });

  it('returns the single element for a one-element array without reducing', () => {
    expect(gcdMany([1])).toBe(1);
    expect(gcdMany([7])).toBe(7);
    expect(gcdMany([0])).toBe(0);
  });

  it('returns a single negative element unchanged (no gcd reduction)', () => {
    expect(gcdMany([-7])).toBe(-7);
    expect(gcdMany([-5])).toBe(-5);
  });

  it('returns a single fractional element unchanged (no gcd reduction)', () => {
    expect(gcdMany([4.9])).toBe(4.9);
  });

  it('computes gcd across two elements', () => {
    expect(gcdMany([12, 18])).toBe(6);
    expect(gcdMany([12, 13])).toBe(1);
    expect(gcdMany([12, 12])).toBe(12);
  });

  it('computes gcd across more than two elements, including intermediate coprime', () => {
    expect(gcdMany([12, 18, 24])).toBe(6);
    expect(gcdMany([12, 18, 30])).toBe(6);
    expect(gcdMany([8, 12, 16])).toBe(4);
    expect(gcdMany([6, 10, 15])).toBe(1);
    expect(gcdMany([21, 14, 7])).toBe(7);
  });

  it('returns 0 when all elements are zero or any zero-with-zero reduction yields zero', () => {
    expect(gcdMany([0, 0])).toBe(0);
    expect(gcdMany([0, 0, 0])).toBe(0);
    expect(gcdMany([0, 6])).toBe(6);
    expect(gcdMany([6, 0])).toBe(6);
    expect(gcdMany([6, 0, 9])).toBe(3);
  });

  it('uses absolute values when reducing multiple elements', () => {
    expect(gcdMany([-12, 18])).toBe(6);
    expect(gcdMany([12, -8])).toBe(4);
    expect(gcdMany([-12, -18])).toBe(6);
    expect(gcdMany([-12, 18, -30])).toBe(6);
  });

  it('truncates fractional elements when reducing multiple elements', () => {
    expect(gcdMany([12.9, 18.9])).toBe(6);
    expect(gcdMany([7.2, 14.8, 21.1])).toBe(7);
  });

  it('handles one-element arrays at the no-loop boundary and multi-element arrays through the loop', () => {
    expect(gcdMany([42])).toBe(42);
    expect(gcdMany([42, 42])).toBe(42);
  });
});
