import { describe, expect, it } from 'vitest';
import { lcmMany } from '../../src/math/gcdLcm';

describe('lcmMany (src/math/gcdLcm.ts lines 29-35)', () => {
  it('returns 0 for an empty array (length === 0 guard taken)', () => {
    expect(lcmMany([])).toBe(0);
  });

  it('returns the sole element unchanged for a single-element array (loop body not entered)', () => {
    expect(lcmMany([7])).toBe(7);
    expect(lcmMany([1])).toBe(1);
    expect(lcmMany([0])).toBe(0);
  });

  it('reduces two elements through lcm and hits the loop body', () => {
    expect(lcmMany([4, 6])).toBe(12);
    expect(lcmMany([3, 5])).toBe(15);
    expect(lcmMany([2, 4])).toBe(4);
  });

  it('reduces three or more elements step by step', () => {
    expect(lcmMany([2, 3, 4])).toBe(12);
    expect(lcmMany([4, 6, 8])).toBe(24);
    expect(lcmMany([1, 1, 1])).toBe(1);
    expect(lcmMany([5, 10, 15, 20])).toBe(60);
  });

  it('stays 0 once a 0 element is encountered in the reduction', () => {
    expect(lcmMany([0, 5])).toBe(0);
    expect(lcmMany([5, 0])).toBe(0);
    expect(lcmMany([0, 0, 0])).toBe(0);
    expect(lcmMany([6, 0, 4])).toBe(0);
  });

  it('handles negative inputs via abs in lcm on each reduction step', () => {
    expect(lcmMany([-4, 6])).toBe(12);
    expect(lcmMany([-4, -6])).toBe(12);
    expect(lcmMany([-6, 4, 10])).toBe(60);
    expect(lcmMany([-1, -2, -3])).toBe(6);
  });

  it('keeps the first element as the initial accumulator before the first lcm call', () => {
    // lcm(a, b) === |a*b| / gcd(a, b); with [7, 14] loop enters once and returns 14.
    expect(lcmMany([7, 14])).toBe(14);
    // First element is not mutated: result starts as values[0].
    expect(lcmMany([9, 3])).toBe(9);
  });
});
