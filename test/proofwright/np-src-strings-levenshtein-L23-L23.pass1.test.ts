import { describe, expect, it } from 'vitest';
import { editBand, isCloseMatch } from '../../src/strings/levenshtein';

describe('isCloseMatch', () => {
  it('returns true at and below the default distance threshold', () => {
    expect(isCloseMatch('kitten', 'sitting')).toBe(false);
    expect(isCloseMatch('abcd', 'abce')).toBe(true);
    expect(isCloseMatch('abc', 'abc')).toBe(true);
    expect(isCloseMatch('abc', 'axc')).toBe(true);
    expect(isCloseMatch('', '')).toBe(true);
  });

  it('honours an explicit maxDistance boundary', () => {
    expect(isCloseMatch('kitten', 'sitting', 3)).toBe(true);
    expect(isCloseMatch('kitten', 'sitting', 4)).toBe(true);
  });
});

describe('editBand empty-length guard', () => {
  it('returns empty when length is zero regardless of distance', () => {
    expect(editBand(0, 0)).toBe('empty');
    expect(editBand(3, 0)).toBe('empty');
  });

  it('does not take the empty branch for positive lengths', () => {
    expect(editBand(0, 5)).toBe('close');
  });
});

describe('editBand ratio thresholds', () => {
  it('returns close at and below 0.1', () => {
    expect(editBand(1, 10)).toBe('close');
    expect(editBand(2, 10)).toBe('near');
  });

  it('returns near at and below 0.4', () => {
    expect(editBand(4, 10)).toBe('near');
    expect(editBand(5, 10)).toBe('far');
  });
});
