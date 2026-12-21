import { describe, expect, it } from 'vitest';
import { formatPercent, parsePercent, formatBasisPoints } from '../src/formatters/percent';
import { formatOrdinal, parseOrdinal } from '../src/formatters/ordinal';
import { toRoman, fromRoman } from '../src/formatters/roman';
import { pluralize, formatCountLabel } from '../src/formatters/pluralize';
import { joinWithAnd, joinWithPipe } from '../src/formatters/listJoin';
import { initials, abbreviateName } from '../src/formatters/initialsName';
import { maskAccount, groupAccount } from '../src/formatters/accountMask';
import { groupThousands, groupDigitsEvery } from '../src/formatters/numberGroup';
import { baseName, extensionOf, stemOf } from '../src/formatters/filePathLabel';
import { formatRelativeDays, shiftDayLabel } from '../src/formatters/relativeTime';

describe('formatters extras', () => {
  it('formats and parses percentages', () => {
    expect(formatPercent(0.456)).toBe('45.6%');
    expect(formatPercent(1.2)).toBe('100.0%');
    expect(parsePercent('12.5%')).toBe(0.125);
    expect(formatBasisPoints(825)).toBe('8.3%');
    expect(formatBasisPoints(-1)).toBe('0.0%');
  });

  it('formats and parses ordinal numbers', () => {
    expect(formatOrdinal(1)).toBe('1st');
    expect(formatOrdinal(2)).toBe('2nd');
    expect(formatOrdinal(3)).toBe('3rd');
    expect(formatOrdinal(11)).toBe('11th');
    expect(formatOrdinal(21)).toBe('21st');
    expect(parseOrdinal('23rd')).toBe(23);
  });

  it('converts between integers and Roman numerals', () => {
    expect(toRoman(2024)).toBe('MMXXIV');
    expect(toRoman(9)).toBe('IX');
    expect(fromRoman('MCMXCIV')).toBe(1994);
    expect(fromRoman('ABC')).toBeNull();
  });

  it('pluralizes labels with counts', () => {
    expect(pluralize('cat', 2)).toBe('cats');
    expect(pluralize('box', 2)).toBe('boxes');
    expect(pluralize('city', 2)).toBe('cities');
    expect(pluralize('cat', 1)).toBe('cat');
    expect(formatCountLabel('cat', 3)).toBe('3 cats');
  });

  it('joins list items with separators', () => {
    expect(joinWithAnd(['a'])).toBe('a');
    expect(joinWithAnd(['a', 'b'])).toBe('a and b');
    expect(joinWithAnd(['a', 'b', 'c'])).toBe('a, b, and c');
    expect(joinWithPipe(['a', 'b', 'c', 'd'], 2)).toBe('a|b');
    expect(joinWithPipe(['a'], 3)).toBe('a');
  });

  it('builds initials and shortened names', () => {
    expect(initials('ada lovelace')).toBe('AL');
    expect(initials('  grace   hopper ')).toBe('GH');
    expect(abbreviateName('ada lovelace', 2)).toBe('ada lovelace');
    expect(abbreviateName('ada lovelace king', 2)).toBe('ada lovelace et al.');
  });

  it('masks and groups account numbers', () => {
    expect(maskAccount('12345678')).toBe('****5678');
    expect(groupAccount('12345678')).toBe('1234-5678');
    expect(groupAccount('123')).toBe('123');
  });

  it('groups digits for readability', () => {
    expect(groupThousands(1234567)).toBe('1,234,567');
    expect(groupThousands(-9876)).toBe('-9,876');
    expect(groupDigitsEvery(123456, 2)).toBe('12 34 56');
    expect(groupDigitsEvery(5, 2)).toBe('5');
  });

  it('extracts file path labels', () => {
    expect(baseName('a/b/c.txt')).toBe('c.txt');
    expect(baseName('c.txt')).toBe('c.txt');
    expect(extensionOf('a/b/c.TXT')).toBe('txt');
    expect(extensionOf('README')).toBe('');
    expect(extensionOf('.gitignore')).toBe('');
    expect(stemOf('a/b/c.txt')).toBe('c');
    expect(stemOf('Makefile')).toBe('Makefile');
  });

  it('formats relative day offsets', () => {
    expect(formatRelativeDays(0)).toBe('today');
    expect(formatRelativeDays(1)).toBe('tomorrow');
    expect(formatRelativeDays(3)).toBe('in 3 days');
    expect(formatRelativeDays(-2)).toBe('2 days ago');
    expect(shiftDayLabel(2)).toBe('Tue');
  });
});
