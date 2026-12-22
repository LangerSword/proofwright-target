import { describe, expect, it } from 'vitest';
import {
  editBand,
  levenshteinDistance,
  similarityRatio,
  isCloseMatch,
} from '../../src/strings/levenshtein';

describe('editBand (src/strings/levenshtein.ts lines 27-31)', () => {
  it('line 27: returns empty when length === 0 regardless of distance', () => {
    expect(editBand(0, 0)).toBe('empty');
    expect(editBand(5, 0)).toBe('empty');
  });

  it('line 28-29: ratio === 0 is below 0.1 so returns close', () => {
    expect(editBand(0, 10)).toBe('close');
  });

  it('line 29: ratio exactly 0.1 boundary returns close', () => {
    expect(editBand(1, 10)).toBe('close');
  });

  it('line 29-30: ratio just above 0.1 falls through to near', () => {
    expect(editBand(2, 10)).toBe('near');
  });

  it('line 30: ratio exactly 0.4 boundary returns near', () => {
    expect(editBand(3, 10)).toBe('near');
    expect(editBand(4, 10)).toBe('near');
  });

  it('line 30-31: ratio just above 0.4 returns far', () => {
    expect(editBand(5, 10)).toBe('far');
    expect(editBand(10, 10)).toBe('far');
  });

  it('line 28: computes ratio from distance/length for non-ten lengths', () => {
    expect(editBand(1, 20)).toBe('close');
    expect(editBand(2, 20)).toBe('close');
    expect(editBand(3, 20)).toBe('near');
    expect(editBand(8, 20)).toBe('near');
    expect(editBand(9, 20)).toBe('far');
  });
});

describe('levenshteinDistance (src/strings/levenshtein.ts lines 1-14)', () => {
  it('returns 0 for empty/empty', () => {
    expect(levenshteinDistance('', '')).toBe(0);
  });

  it('returns length of the non-empty string when one side is empty (both directions)', () => {
    expect(levenshteinDistance('', 'abc')).toBe(3);
    expect(levenshteinDistance('abc', '')).toBe(3);
  });

  it('returns 0 for identical strings (every diagonal cost is 0)', () => {
    expect(levenshteinDistance('abc', 'abc')).toBe(0);
  });

  it('returns 1 for a single substitution', () => {
    expect(levenshteinDistance('a', 'b')).toBe(1);
    expect(levenshteinDistance('abc', 'axc')).toBe(1);
  });

  it('returns 1 for single insertion and single deletion', () => {
    expect(levenshteinDistance('a', 'ab')).toBe(1);
    expect(levenshteinDistance('ab', 'a')).toBe(1);
  });

  it('returns 3 for kitten/sitting', () => {
    expect(levenshteinDistance('kitten', 'sitting')).toBe(3);
  });

  it('returns 2 for ab/ba (no transposition shortcut)', () => {
    expect(levenshteinDistance('ab', 'ba')).toBe(2);
  });
});

describe('similarityRatio and isCloseMatch', () => {
  it('similarityRatio returns exact rounded values and 1 for empty/empty', () => {
    expect(similarityRatio('', '')).toBe(1);
    expect(similarityRatio('abc', 'abc')).toBe(1);
    expect(similarityRatio('abc', 'axc')).toBe(0.67);
    expect(similarityRatio('a', 'ab')).toBe(0.5);
    expect(similarityRatio('abc', '')).toBe(0);
  });

  it('isCloseMatch uses the inclusive <= maxDistance boundary', () => {
    expect(isCloseMatch('abc', 'axc')).toBe(true);
    expect(isCloseMatch('abc', 'axd')).toBe(true);
    expect(isCloseMatch('abc', 'axd', 1)).toBe(false);
    expect(isCloseMatch('abc', 'axc', 1)).toBe(true);
  });
});
