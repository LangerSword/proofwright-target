import { describe, expect, it } from 'vitest';
import { joinWithAnd, joinWithOr, joinWithPipe } from '../../src/formatters/listJoin';

describe('listJoin (src/formatters/listJoin.ts line 2)', () => {
  describe('joinWithAnd', () => {
    it('returns an empty string for an empty list (line 2)', () => {
      expect(joinWithAnd([])).toBe('');
    });

    it('returns the sole item unchanged for a single-item list', () => {
      expect(joinWithAnd(['only'])).toBe('only');
      expect(joinWithAnd([''])).toBe('');
    });

    it('joins exactly two items with " and "', () => {
      expect(joinWithAnd(['a', 'b'])).toBe('a and b');
    });

    it('joins three or more items with an Oxford comma', () => {
      expect(joinWithAnd(['a', 'b', 'c'])).toBe('a, b, and c');
      expect(joinWithAnd(['a', 'b', 'c', 'd'])).toBe('a, b, c, and d');
    });
  });

  describe('joinWithOr', () => {
    it('returns an empty string for an empty list', () => {
      expect(joinWithOr([])).toBe('');
    });

    it('returns the sole item unchanged for a single-item list', () => {
      expect(joinWithOr(['only'])).toBe('only');
    });

    it('joins two or more items with ", " and " or "', () => {
      expect(joinWithOr(['a', 'b'])).toBe('a or b');
      expect(joinWithOr(['a', 'b', 'c'])).toBe('a, b or c');
      expect(joinWithOr(['a', 'b', 'c', 'd'])).toBe('a, b, c or d');
    });
  });

  describe('joinWithPipe', () => {
    it('returns an empty string for an empty list regardless of limit', () => {
      expect(joinWithPipe([])).toBe('');
      expect(joinWithPipe([], 0)).toBe('');
      expect(joinWithPipe([], -1)).toBe('');
    });

    it('includes all items when limit is zero or negative', () => {
      expect(joinWithPipe(['a', 'b', 'c', 'd'], 0)).toBe('a|b|c|d');
      expect(joinWithPipe(['a', 'b', 'c', 'd'], -2)).toBe('a|b|c|d');
    });

    it('defaults limit to 3 and slices to that many items', () => {
      expect(joinWithPipe(['a', 'b', 'c', 'd'])).toBe('a|b|c');
      expect(joinWithPipe(['a', 'b', 'c'])).toBe('a|b|c');
      expect(joinWithPipe(['a', 'b'])).toBe('a|b');
    });

    it('respects an explicit positive limit', () => {
      expect(joinWithPipe(['a', 'b', 'c', 'd'], 2)).toBe('a|b');
      expect(joinWithPipe(['a', 'b', 'c', 'd'], 1)).toBe('a');
      expect(joinWithPipe(['a', 'b', 'c', 'd'], 10)).toBe('a|b|c|d');
    });
  });
});
