import { describe, expect, it } from 'vitest';
import { isLeapYear } from '../../src/dates/leap';

describe('isLeapYear (src/dates/leap.ts lines 6-8)', () => {
  it('returns false for a non-multiple of 4', () => {
    expect(isLeapYear(1)).toBe(false);
    expect(isLeapYear(3)).toBe(false);
    expect(isLeapYear(2023)).toBe(false);
    expect(isLeapYear(-1)).toBe(false);
  });

  it('returns true at the exact 4 boundary and its neighbors', () => {
    expect(isLeapYear(3)).toBe(false);
    expect(isLeapYear(4)).toBe(true);
    expect(isLeapYear(5)).toBe(false);
    expect(isLeapYear(8)).toBe(true);
  });

  it('returns false at the exact 100 boundary and true around it', () => {
    expect(isLeapYear(96)).toBe(true);
    expect(isLeapYear(99)).toBe(false);
    expect(isLeapYear(100)).toBe(false);
    expect(isLeapYear(101)).toBe(false);
    expect(isLeapYear(104)).toBe(true);
  });

  it('returns true at the exact 400 boundary for century years', () => {
    expect(isLeapYear(200)).toBe(false);
    expect(isLeapYear(300)).toBe(false);
    expect(isLeapYear(399)).toBe(false);
    expect(isLeapYear(400)).toBe(true);
    expect(isLeapYear(401)).toBe(false);
    expect(isLeapYear(800)).toBe(true);
  });

  it('handles zero and negative years at multiples of 4, 100 and 400', () => {
    expect(isLeapYear(0)).toBe(true);
    expect(isLeapYear(-4)).toBe(true);
    expect(isLeapYear(-100)).toBe(false);
    expect(isLeapYear(-400)).toBe(true);
  });

  it('matches Gregorian rules for representative years', () => {
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2100)).toBe(false);
    expect(isLeapYear(2400)).toBe(true);
  });
});
