import { describe, expect, it } from 'vitest';
import {
  formatOrdinal,
  isOrdinalSuffixValid,
  ordinalGroup,
  ordinalSuffix,
  parseOrdinal,
} from '../../src/formatters/ordinal';

describe('ordinals (src/formatters/ordinal.ts lines 1-31)', () => {
  it('ordinalSuffix handles teens and the usual specials', () => {
    expect(ordinalSuffix(1)).toBe('st');
    expect(ordinalSuffix(2)).toBe('nd');
    expect(ordinalSuffix(3)).toBe('rd');
    expect(ordinalSuffix(4)).toBe('th');
    expect(ordinalSuffix(11)).toBe('th');
    expect(ordinalSuffix(12)).toBe('th');
    expect(ordinalSuffix(13)).toBe('th');
    expect(ordinalSuffix(21)).toBe('st');
    expect(ordinalSuffix(-3)).toBe('rd'); // uses the absolute value
  });

  it('formatOrdinal and ordinalGroup cover ranges', () => {
    expect(formatOrdinal(1)).toBe('1st');
    expect(formatOrdinal(11)).toBe('11th');
    expect(formatOrdinal(101)).toBe('101st');
    expect(ordinalGroup(-1)).toBe('negative');
    expect(ordinalGroup(10)).toBe('first-ten');
    expect(ordinalGroup(100)).toBe('first-hundred');
    expect(ordinalGroup(101)).toBe('large');
  });

  it('parseOrdinal accepts a valid suffix and rejects junk', () => {
    expect(parseOrdinal(' 21st ')).toBe(21);
    expect(parseOrdinal('11th')).toBe(11);
    expect(parseOrdinal('one')).toBeNull();
    expect(parseOrdinal('1st ')).toBe(1);
  });

  it('isOrdinalSuffixValid requires the matching suffix and a non-negative value', () => {
    expect(isOrdinalSuffixValid('st', 1)).toBe(true);
    expect(isOrdinalSuffixValid('nd', 1)).toBe(false);
    expect(isOrdinalSuffixValid('th', -1)).toBe(false);
  });
});
