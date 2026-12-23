import { describe, expect, it } from 'vitest';
import {
  isOrdinalSuffixValid,
  ordinalSuffix,
} from '../../src/formatters/ordinal';

describe('isOrdinalSuffixValid (src/formatters/ordinal.ts line 30)', () => {
  it('returns true when suffix matches ordinalSuffix(value) and value >= 0', () => {
    expect(isOrdinalSuffixValid('st', 1)).toBe(true);
    expect(isOrdinalSuffixValid('nd', 2)).toBe(true);
    expect(isOrdinalSuffixValid('rd', 3)).toBe(true);
    expect(isOrdinalSuffixValid('th', 4)).toBe(true);
    expect(isOrdinalSuffixValid('th', 11)).toBe(true);
    expect(isOrdinalSuffixValid('th', 12)).toBe(true);
    expect(isOrdinalSuffixValid('th', 13)).toBe(true);
    expect(isOrdinalSuffixValid('st', 21)).toBe(true);
    expect(isOrdinalSuffixValid('nd', 22)).toBe(true);
    expect(isOrdinalSuffixValid('rd', 23)).toBe(true);
    expect(isOrdinalSuffixValid('st', 101)).toBe(true);
    expect(isOrdinalSuffixValid('nd', 102)).toBe(true);
    expect(isOrdinalSuffixValid('rd', 103)).toBe(true);
    expect(isOrdinalSuffixValid('th', 111)).toBe(true);
    expect(isOrdinalSuffixValid('th', 112)).toBe(true);
    expect(isOrdinalSuffixValid('th', 113)).toBe(true);
  });

  it('returns false when suffix does not match ordinalSuffix(value) for non-negative values', () => {
    expect(isOrdinalSuffixValid('th', 1)).toBe(false);
    expect(isOrdinalSuffixValid('st', 2)).toBe(false);
    expect(isOrdinalSuffixValid('nd', 3)).toBe(false);
    expect(isOrdinalSuffixValid('rd', 4)).toBe(false);
    expect(isOrdinalSuffixValid('st', 11)).toBe(false);
    expect(isOrdinalSuffixValid('nd', 12)).toBe(false);
    expect(isOrdinalSuffixValid('rd', 13)).toBe(false);
    expect(isOrdinalSuffixValid('th', 21)).toBe(false);
    expect(isOrdinalSuffixValid('st', 22)).toBe(false);
    expect(isOrdinalSuffixValid('nd', 23)).toBe(false);
    expect(isOrdinalSuffixValid('th', 101)).toBe(false);
    expect(isOrdinalSuffixValid('th', 102)).toBe(false);
    expect(isOrdinalSuffixValid('th', 103)).toBe(false);
    expect(isOrdinalSuffixValid('st', 111)).toBe(false);
    expect(isOrdinalSuffixValid('nd', 112)).toBe(false);
    expect(isOrdinalSuffixValid('rd', 113)).toBe(false);
  });

  it('treats zero as the non-negative boundary (value >= 0 is true at 0)', () => {
    expect(isOrdinalSuffixValid('th', 0)).toBe(true);
    expect(isOrdinalSuffixValid('st', 0)).toBe(false);
    expect(isOrdinalSuffixValid('nd', 0)).toBe(false);
    expect(isOrdinalSuffixValid('rd', 0)).toBe(false);
  });

  it('returns false for negative values even when the suffix matches abs(value)', () => {
    // ordinalSuffix uses Math.abs(Math.trunc(value)), so -1 maps to 'st'.
    expect(ordinalSuffix(-1)).toBe('st');
    expect(ordinalSuffix(-2)).toBe('nd');
    expect(ordinalSuffix(-3)).toBe('rd');
    expect(ordinalSuffix(-4)).toBe('th');
    expect(ordinalSuffix(-11)).toBe('th');
    expect(ordinalSuffix(-13)).toBe('th');

    expect(isOrdinalSuffixValid('st', -1)).toBe(false);
    expect(isOrdinalSuffixValid('nd', -2)).toBe(false);
    expect(isOrdinalSuffixValid('rd', -3)).toBe(false);
    expect(isOrdinalSuffixValid('th', -4)).toBe(false);
    expect(isOrdinalSuffixValid('th', -11)).toBe(false);
    expect(isOrdinalSuffixValid('th', -13)).toBe(false);
    expect(isOrdinalSuffixValid('th', -1)).toBe(false);
  });

  it('short-circuits both sides independently', () => {
    // Left side false, right side true (positive mismatched suffix): false.
    expect(isOrdinalSuffixValid('st', 2)).toBe(false);
    // Left side true, right side false (negative matching suffix): false.
    expect(isOrdinalSuffixValid('st', -1)).toBe(false);
    // Left side true, right side true (zero with matching suffix): true.
    expect(isOrdinalSuffixValid('th', 0)).toBe(true);
    // Left side false, right side true (zero with mismatched suffix): false.
    expect(isOrdinalSuffixValid('st', 0)).toBe(false);
  });

  it('checks the suffix mapping that line 30 compares against', () => {
    expect(ordinalSuffix(0)).toBe('th');
    expect(ordinalSuffix(1)).toBe('st');
    expect(ordinalSuffix(2)).toBe('nd');
    expect(ordinalSuffix(3)).toBe('rd');
    expect(ordinalSuffix(4)).toBe('th');
    expect(ordinalSuffix(11)).toBe('th');
    expect(ordinalSuffix(12)).toBe('th');
    expect(ordinalSuffix(13)).toBe('th');
    expect(ordinalSuffix(21)).toBe('st');
    expect(ordinalSuffix(22)).toBe('nd');
    expect(ordinalSuffix(23)).toBe('rd');
    expect(ordinalSuffix(101)).toBe('st');
    expect(ordinalSuffix(102)).toBe('nd');
    expect(ordinalSuffix(103)).toBe('rd');
    expect(ordinalSuffix(111)).toBe('th');
    expect(ordinalSuffix(112)).toBe('th');
    expect(ordinalSuffix(113)).toBe('th');
  });
});
