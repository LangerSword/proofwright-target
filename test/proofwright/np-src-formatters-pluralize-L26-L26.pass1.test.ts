import { describe, expect, it } from 'vitest';
import { isIrregularPlural } from '../../src/formatters/pluralize';

describe('isIrregularPlural (src/formatters/pluralize.ts line 26)', () => {
  it('returns true when word differs and plural ends with "en" only', () => {
    expect(isIrregularPlural('ox', 'oxen')).toBe(true);
    expect(isIrregularPlural('child', 'children')).toBe(true);
  });

  it('returns true when word differs and plural ends with "ren"', () => {
    expect(isIrregularPlural('sister', 'sistersren')).toBe(true);
  });

  it('returns true when plural ends with "en" but not "ren" (left branch only)', () => {
    // Only the left disjunct endsWith('en') is true; endsWith('ren') is false.
    expect(isIrregularPlural('cow', 'cowsen')).toBe(true);
    expect(isIrregularPlural('fox', 'foxen')).toBe(true);
  });

  it('returns false when word equals plural even if suffix matches', () => {
    expect(isIrregularPlural('oxen', 'oxen')).toBe(false);
    expect(isIrregularPlural('children', 'children')).toBe(false);
    expect(isIrregularPlural('ox', 'ox')).toBe(false);
  });

  it('returns false when plural ends with neither "en" nor "ren"', () => {
    expect(isIrregularPlural('cat', 'cats')).toBe(false);
    expect(isIrregularPlural('mouse', 'mice')).toBe(false);
    expect(isIrregularPlural('child', 'childs')).toBe(false);
  });
});
