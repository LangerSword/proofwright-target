import { describe, expect, it } from 'vitest';
import { pluralKind } from '../../src/formatters/pluralize';

describe('pluralKind (src/formatters/pluralize.ts lines 19-22)', () => {
  it('returns invalid for any negative count, including -1 adjacent to 0', () => {
    expect(pluralKind('cat', -1)).toBe('invalid');
    expect(pluralKind('cat', -2)).toBe('invalid');
    expect(pluralKind('cat', -0.01)).toBe('invalid');
  });

  it('returns zero at count 0, with -1 and 1 as adjacent boundaries', () => {
    expect(pluralKind('cat', 0)).toBe('zero');
    expect(pluralKind('cat', -1)).toBe('invalid');
    expect(pluralKind('cat', 1)).toBe('singular');
  });

  it('treats negative zero as zero via strict equality count === 0', () => {
    expect(pluralKind('cat', -0)).toBe('zero');
  });

  it('returns singular at count 1, with 0 and 2 as adjacent boundaries', () => {
    expect(pluralKind('cat', 1)).toBe('singular');
    expect(pluralKind('cat', 0)).toBe('zero');
    expect(pluralKind('cat', 2)).toBe('plural');
  });

  it('returns plural for counts other than 0 and 1 when pluralize ends with s', () => {
    expect(pluralKind('cat', 2)).toBe('plural');
    expect(pluralKind('box', 2)).toBe('plural');
    expect(pluralKind('church', 2)).toBe('plural');
    expect(pluralKind('city', 2)).toBe('plural');
    expect(pluralKind('', 2)).toBe('plural');
    expect(pluralKind('y', 2)).toBe('plural');
  });

  it('treats fractional counts as neither zero nor singular', () => {
    expect(pluralKind('cat', 0.5)).toBe('plural');
    expect(pluralKind('cat', 1.5)).toBe('plural');
  });
});
